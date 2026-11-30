-- ============================================================================
-- MIGRATION: HỆ THỐNG RỒNG THẦN TRÁI ĐẤT & RỒNG THẦN NAMEK (PORUNGA)
-- Tuân thủ Security Checklist & Transaction Locking (SELECT ... FOR UPDATE)
-- ============================================================================

-- 1. BẢNG TRẠNG THÁI RỒNG TOÀN SERVER (1 DÒNG CỐ ĐỊNH MỖI LOẠI: 'earth', 'namek')
CREATE TABLE IF NOT EXISTS public.dragon_global_state (
    dragon_type TEXT PRIMARY KEY CHECK (dragon_type IN ('earth', 'namek')),
    status TEXT NOT NULL DEFAULT 'IDLE' CHECK (status IN ('IDLE', 'SUMMONING', 'WAITING_WISH', 'COOLDOWN')),
    summoner_name TEXT,
    map_id INT,
    zone_id INT DEFAULT 1,
    started_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    next_available_at TIMESTAMPTZ DEFAULT NOW(),
    last_wish_id TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.dragon_global_state (dragon_type, status, next_available_at)
VALUES
    ('earth', 'IDLE', NOW()),
    ('namek', 'IDLE', NOW())
ON CONFLICT (dragon_type) DO NOTHING;

-- 2. BẢNG 7 VIÊN NGỌC RỒNG NAMEK TOÀN SERVER
CREATE TABLE IF NOT EXISTS public.namek_dragon_balls (
    ball_star INT PRIMARY KEY CHECK (ball_star BETWEEN 1 AND 7),
    map_id INT NOT NULL,
    pos_x INT NOT NULL DEFAULT 420,
    pos_y INT NOT NULL DEFAULT 168,
    holder_name TEXT,
    picked_at TIMESTAMPTZ,
    respawn_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.namek_dragon_balls (ball_star, map_id, pos_x, pos_y, holder_name)
VALUES
    (1, 20, 560, 144, NULL),
    (2, 22, 640, 336, NULL),
    (3, 38, 480, 144, NULL),
    (4, 39, 510, 336, NULL),
    (5, 8,  620, 312, NULL),
    (6, 25, 520, 168, NULL),
    (7, 27, 460, 144, NULL)
ON CONFLICT (ball_star) DO NOTHING;

-- 3. BẬT RLS: Client CHỈ ĐƯỢC ĐỌC TRỰC TIẾP; Mọi ghi trạng thái phải qua RPC Transaction Atomic
ALTER TABLE public.dragon_global_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.namek_dragon_balls ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.dragon_global_state FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.dragon_global_state TO anon, authenticated;

REVOKE ALL ON public.namek_dragon_balls FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.namek_dragon_balls TO anon, authenticated;

DROP POLICY IF EXISTS "Public Read Dragon State" ON public.dragon_global_state;
CREATE POLICY "Public Read Dragon State" ON public.dragon_global_state FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public Read Namek Balls" ON public.namek_dragon_balls;
CREATE POLICY "Public Read Namek Balls" ON public.namek_dragon_balls FOR SELECT USING (true);

-- Index phục vụ tra cứu nhanh các map đang có Ngọc Namek
CREATE INDEX IF NOT EXISTS idx_namek_balls_map_id ON public.namek_dragon_balls (map_id);
CREATE INDEX IF NOT EXISTS idx_namek_balls_holder ON public.namek_dragon_balls (holder_name);

-- 4. HÀM RPC ĐỌC SNAPSHOT + TỰ ĐỘNG HỒI TRẠNG THÁI QUÁ HẠN (LAZY TIMEOUT RECOVERY)
CREATE OR REPLACE FUNCTION public.get_dragon_state(p_dragon_type TEXT DEFAULT 'earth')
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = p_dragon_type
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Loại Rồng Thần không hợp lệ.');
    END IF;

    IF v_row.status IN ('SUMMONING', 'WAITING_WISH') AND v_row.expires_at IS NOT NULL AND v_now > v_row.expires_at THEN
        UPDATE public.dragon_global_state
        SET status = 'COOLDOWN',
            next_available_at = v_now + INTERVAL '30 minutes',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = p_dragon_type
        RETURNING * INTO v_row;
    ELSIF v_row.status = 'COOLDOWN' AND v_row.next_available_at IS NOT NULL AND v_now >= v_row.next_available_at THEN
        UPDATE public.dragon_global_state
        SET status = 'IDLE',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = p_dragon_type
        RETURNING * INTO v_row;
    END IF;

    RETURN jsonb_build_object(
        'ok', true,
        'server_now', v_now,
        'state', jsonb_build_object(
            'dragon_type', v_row.dragon_type,
            'status', v_row.status,
            'summoner_name', v_row.summoner_name,
            'map_id', v_row.map_id,
            'zone_id', v_row.zone_id,
            'started_at', v_row.started_at,
            'expires_at', v_row.expires_at,
            'next_available_at', v_row.next_available_at,
            'last_wish_id', v_row.last_wish_id
        )
    );
END;
$$;

-- 5. HÀM RPC TRIỆU HỒI RỒNG THẦN TRÁI ĐẤT (ATOMIC TRANSACTION + KHÓA HÀNG)
CREATE OR REPLACE FUNCTION public.summon_earth_dragon(
    p_summoner_name TEXT,
    p_map_id INT,
    p_zone_id INT DEFAULT 1
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
    v_rem INT;
BEGIN
    IF p_summoner_name IS NULL OR LENGTH(TRIM(p_summoner_name)) = 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PLAYER', 'error', 'Thiếu tên nhân vật triệu hồi!');
    END IF;

    -- Kiểm tra Whitelist Map hợp lệ chuẩn server Trái Đất
    IF p_map_id NOT IN (1, 2, 8, 20, 21, 25, 26) THEN
        RETURN jsonb_build_object(
            'ok', false,
            'code', 'INVALID_MAP',
            'error', 'Bản đồ này không thể gọi Rồng Thần! Hãy tới Làng Aru/Mori/Kakarot, Vách Núi hoặc Đảo Kame.'
        );
    END IF;

    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = 'earth'
    FOR UPDATE;

    -- Tự động thu hồi phiên treo quá 5 phút
    IF v_row.status IN ('SUMMONING', 'WAITING_WISH') AND v_row.expires_at IS NOT NULL AND v_now > v_row.expires_at THEN
        UPDATE public.dragon_global_state
        SET status = 'COOLDOWN',
            next_available_at = v_now + INTERVAL '30 minutes',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = 'earth'
        RETURNING * INTO v_row;
    END IF;

    IF v_row.status IN ('SUMMONING', 'WAITING_WISH') THEN
        v_rem := GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_row.expires_at - v_now)))::INT);
        RETURN jsonb_build_object(
            'ok', false,
            'code', 'BUSY_ACTIVE',
            'remaining_sec', v_rem,
            'error', FORMAT('Chiến binh %s đang gọi Rồng Thần! Vui lòng đợi (%ss).', COALESCE(v_row.summoner_name, 'khác'), v_rem)
        );
    END IF;

    IF v_row.status = 'COOLDOWN' AND v_row.next_available_at IS NOT NULL AND v_now < v_row.next_available_at THEN
        v_rem := GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_row.next_available_at - v_now)))::INT);
        RETURN jsonb_build_object(
            'ok', false,
            'code', 'GLOBAL_COOLDOWN',
            'remaining_sec', v_rem,
            'error', FORMAT('Rồng Thần đang nghỉ ngơi! Còn %s phút %s giây mới có thể gọi lại.', v_rem / 60, LPAD((v_rem % 60)::TEXT, 2, '0'))
        );
    END IF;

    UPDATE public.dragon_global_state
    SET status = 'WAITING_WISH',
        summoner_name = TRIM(p_summoner_name),
        map_id = p_map_id,
        zone_id = GREATEST(1, COALESCE(p_zone_id, 1)),
        started_at = v_now,
        expires_at = v_now + INTERVAL '5 minutes',
        updated_at = v_now
    WHERE dragon_type = 'earth'
    RETURNING * INTO v_row;

    RETURN jsonb_build_object(
        'ok', true,
        'server_now', v_now,
        'state', jsonb_build_object(
            'dragon_type', v_row.dragon_type,
            'status', v_row.status,
            'summoner_name', v_row.summoner_name,
            'map_id', v_row.map_id,
            'zone_id', v_row.zone_id,
            'started_at', v_row.started_at,
            'expires_at', v_row.expires_at,
            'next_available_at', v_row.next_available_at
        )
    );
END;
$$;

-- 6. HÀM RPC THỰC THI ĐIỀU ƯỚC & CHUYỂN COOLDOWN 30 PHÚT
CREATE OR REPLACE FUNCTION public.wish_earth_dragon(
    p_summoner_name TEXT,
    p_wish_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = 'earth'
    FOR UPDATE;

    IF v_row.status <> 'WAITING_WISH' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_ACTIVE', 'error', 'Rồng Thần đã biến mất!');
    END IF;

    IF v_row.expires_at IS NOT NULL AND v_now > v_row.expires_at THEN
        UPDATE public.dragon_global_state
        SET status = 'COOLDOWN',
            next_available_at = v_now + INTERVAL '30 minutes',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = 'earth';
        RETURN jsonb_build_object('ok', false, 'code', 'EXPIRED', 'error', 'Đã quá thời gian 5 phút ước nguyện! Rồng Thần đã tan biến.');
    END IF;

    IF TRIM(COALESCE(p_summoner_name, '')) <> v_row.summoner_name THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_OWNER', 'error', 'Chỉ người triệu hồi mới có thể chọn điều ước!');
    END IF;

    UPDATE public.dragon_global_state
    SET status = 'COOLDOWN',
        next_available_at = v_now + INTERVAL '30 minutes',
        last_wish_id = p_wish_id,
        summoner_name = NULL,
        map_id = NULL,
        updated_at = v_now
    WHERE dragon_type = 'earth'
    RETURNING * INTO v_row;

    RETURN jsonb_build_object(
        'ok', true,
        'server_now', v_now,
        'next_available_at', v_row.next_available_at
    );
END;
$$;

-- 7. HÀM RPC THU HỒI KHI HẾT 5 PHÚT KHÔNG ƯỚC (KHÔNG HOÀN NGỌC)
CREATE OR REPLACE FUNCTION public.expire_earth_dragon(p_dragon_type TEXT DEFAULT 'earth')
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = p_dragon_type
    FOR UPDATE;

    IF FOUND AND v_row.status IN ('SUMMONING', 'WAITING_WISH') AND (v_row.expires_at IS NULL OR v_now >= v_row.expires_at) THEN
        UPDATE public.dragon_global_state
        SET status = 'COOLDOWN',
            next_available_at = v_now + INTERVAL '30 minutes',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = p_dragon_type
        RETURNING * INTO v_row;
    END IF;

    RETURN jsonb_build_object('ok', true, 'status', v_row.status, 'next_available_at', v_row.next_available_at);
END;
$$;

-- 8. HÀM RPC NHẶT / RƠI / TRIỆU HỒI NGỌC RỒNG NAMEK
CREATE OR REPLACE FUNCTION public.pickup_namek_ball(
    p_ball_star INT,
    p_player_name TEXT,
    p_map_id INT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ball public.namek_dragon_balls%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    SELECT * INTO v_ball
    FROM public.namek_dragon_balls
    WHERE ball_star = p_ball_star
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Không tìm thấy viên Ngọc Rồng Namek.');
    END IF;

    IF v_ball.holder_name IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'error', FORMAT('Viên %s★ Namek đang được %s giữ!', p_ball_star, v_ball.holder_name));
    END IF;

    IF v_ball.map_id <> p_map_id THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Bạn chưa đứng tại bản đồ có viên ngọc này!');
    END IF;

    UPDATE public.namek_dragon_balls
    SET holder_name = TRIM(p_player_name),
        picked_at = v_now,
        updated_at = v_now
    WHERE ball_star = p_ball_star;

    RETURN jsonb_build_object('ok', true, 'ball_star', p_ball_star, 'holder_name', TRIM(p_player_name));
END;
$$;

CREATE OR REPLACE FUNCTION public.drop_namek_balls(
    p_player_name TEXT,
    p_map_id INT,
    p_pos_x INT,
    p_pos_y INT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now TIMESTAMPTZ := NOW();
    v_count INT := 0;
BEGIN
    UPDATE public.namek_dragon_balls
    SET holder_name = NULL,
        map_id = p_map_id,
        pos_x = GREATEST(80, p_pos_x + (ball_star - 4) * 18),
        pos_y = p_pos_y,
        picked_at = NULL,
        updated_at = v_now
    WHERE holder_name = TRIM(p_player_name);

    GET DIAGNOSTICS v_count = ROW_COUNT;
    RETURN jsonb_build_object('ok', true, 'dropped', v_count);
END;
$$;

CREATE OR REPLACE FUNCTION public.summon_namek_dragon(
    p_summoner_name TEXT,
    p_map_id INT,
    p_zone_id INT DEFAULT 1
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_held_count INT;
    v_now TIMESTAMPTZ := NOW();
    v_rem INT;
    v_maps INT[] := ARRAY[1, 2, 4, 5, 6, 7, 8, 9, 10, 20, 21, 22, 25, 26, 27, 38, 39, 40, 41];
    v_idx INT;
BEGIN
    IF p_map_id <> 20 THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Rồng Thần Namek (Porunga) chỉ có thể triệu hồi tại Làng Mori!');
    END IF;

    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = 'namek'
    FOR UPDATE;

    IF v_row.status = 'COOLDOWN' AND v_row.next_available_at IS NOT NULL AND v_now < v_row.next_available_at THEN
        v_rem := GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_row.next_available_at - v_now)))::INT);
        RETURN jsonb_build_object(
            'ok', false,
            'error', FORMAT('Rồng Namek đang hồi sức! Còn %s phút %s giây.', v_rem / 60, LPAD((v_rem % 60)::TEXT, 2, '0'))
        );
    END IF;

    SELECT COUNT(*) INTO v_held_count
    FROM public.namek_dragon_balls
    WHERE holder_name = TRIM(p_summoner_name);

    IF v_held_count < 7 THEN
        RETURN jsonb_build_object('ok', false, 'error', FORMAT('Cần mang đủ 7 viên Ngọc Rồng Namek tại Làng Mori (hiện giữ %s/7 viên)!', v_held_count));
    END IF;

    -- Thu hồi & rải ngẫu nhiên 7 viên Ngọc Namek lại các map toàn server + mở phiên chờ ước 5 phút
    FOR v_idx IN 1..7 LOOP
        UPDATE public.namek_dragon_balls
        SET holder_name = NULL,
            map_id = v_maps[1 + FLOOR(RANDOM() * ARRAY_LENGTH(v_maps, 1))::INT],
            pos_x = 180 + FLOOR(RANDOM() * 580)::INT,
            pos_y = 144,
            picked_at = NULL,
            respawn_at = v_now + INTERVAL '30 minutes',
            updated_at = v_now
        WHERE ball_star = v_idx;
    END LOOP;

    UPDATE public.dragon_global_state
    SET status = 'WAITING_WISH',
        summoner_name = TRIM(p_summoner_name),
        map_id = p_map_id,
        zone_id = GREATEST(1, COALESCE(p_zone_id, 1)),
        started_at = v_now,
        expires_at = v_now + INTERVAL '5 minutes',
        updated_at = v_now
    WHERE dragon_type = 'namek';

    RETURN jsonb_build_object('ok', true, 'server_now', v_now);
END;
$$;

CREATE OR REPLACE FUNCTION public.wish_namek_dragon(
    p_summoner_name TEXT,
    p_wish_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row public.dragon_global_state%ROWTYPE;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    SELECT * INTO v_row
    FROM public.dragon_global_state
    WHERE dragon_type = 'namek'
    FOR UPDATE;

    IF v_row.status <> 'WAITING_WISH' THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Rồng Thần Namek đã biến mất!');
    END IF;

    IF v_row.expires_at IS NOT NULL AND v_now > v_row.expires_at THEN
        UPDATE public.dragon_global_state
        SET status = 'COOLDOWN',
            next_available_at = v_now + INTERVAL '30 minutes',
            summoner_name = NULL,
            map_id = NULL,
            updated_at = v_now
        WHERE dragon_type = 'namek';
        RETURN jsonb_build_object('ok', false, 'error', 'Đã quá thời gian ước nguyện 5 phút!');
    END IF;

    IF TRIM(COALESCE(p_summoner_name, '')) <> v_row.summoner_name THEN
        RETURN jsonb_build_object('ok', false, 'error', 'Chỉ người triệu hồi mới có thể chọn điều ước Porunga!');
    END IF;

    UPDATE public.dragon_global_state
    SET status = 'COOLDOWN',
        next_available_at = v_now + INTERVAL '30 minutes',
        last_wish_id = p_wish_id,
        summoner_name = NULL,
        map_id = NULL,
        updated_at = v_now
    WHERE dragon_type = 'namek';

    RETURN jsonb_build_object('ok', true, 'server_now', v_now);
END;
$$;

-- 9. CẤP QUYỀN THỰC THI RPC CHO ANON & AUTHENTICATED
REVOKE ALL ON FUNCTION public.get_dragon_state(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_dragon_state(TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.summon_earth_dragon(TEXT, INT, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.summon_earth_dragon(TEXT, INT, INT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.wish_earth_dragon(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.wish_earth_dragon(TEXT, TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.expire_earth_dragon(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.expire_earth_dragon(TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.pickup_namek_ball(INT, TEXT, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pickup_namek_ball(INT, TEXT, INT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.drop_namek_balls(TEXT, INT, INT, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.drop_namek_balls(TEXT, INT, INT, INT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.summon_namek_dragon(TEXT, INT, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.summon_namek_dragon(TEXT, INT, INT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.wish_namek_dragon(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.wish_namek_dragon(TEXT, TEXT) TO anon, authenticated;

-- 10. KÍCH HOẠT REALTIME CHO BẢNG RỒNG THẦN & NGỌC NAMEK (IDEMPOTENT)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
        CREATE PUBLICATION supabase_realtime FOR TABLE public.dragon_global_state, public.namek_dragon_balls;
    ELSE
        BEGIN
            ALTER PUBLICATION supabase_realtime ADD TABLE public.dragon_global_state;
        EXCEPTION WHEN duplicate_object THEN NULL;
        END;
        BEGIN
            ALTER PUBLICATION supabase_realtime ADD TABLE public.namek_dragon_balls;
        EXCEPTION WHEN duplicate_object THEN NULL;
        END;
    END IF;
END $$;
