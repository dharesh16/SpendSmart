package com.spendsmart.backend.config;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilTest {

    private static final String SECRET = "testSecretKeyThatIsAtLeast32CharactersLongXX";

    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil();
        ReflectionTestUtils.setField(jwtUtil, "secret", SECRET);
        ReflectionTestUtils.setField(jwtUtil, "expiration", 60_000L);
    }

    @Test
    void generatedTokenIsValidAndCarriesTheEmail() {
        String token = jwtUtil.generateToken("asha@example.com");

        assertTrue(jwtUtil.validateToken(token));
        assertEquals("asha@example.com", jwtUtil.extractEmail(token));
    }

    @Test
    void garbageTokenIsRejected() {
        assertFalse(jwtUtil.validateToken("not-a-jwt"));
        assertFalse(jwtUtil.validateToken(""));
    }

    @Test
    void tokenSignedWithAnotherSecretIsRejected() {
        JwtUtil other = new JwtUtil();
        ReflectionTestUtils.setField(other, "secret", "aCompletelyDifferentSecretKeyThatIsLongEnough!!");
        ReflectionTestUtils.setField(other, "expiration", 60_000L);

        assertFalse(jwtUtil.validateToken(other.generateToken("asha@example.com")));
    }

    @Test
    void expiredTokenIsRejected() {
        ReflectionTestUtils.setField(jwtUtil, "expiration", -1_000L);
        String expired = jwtUtil.generateToken("asha@example.com");

        assertFalse(jwtUtil.validateToken(expired));
    }
}
