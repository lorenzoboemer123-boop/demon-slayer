// Game constants
const GAME = {
    CANVAS_WIDTH: 1280,
    CANVAS_HEIGHT: 720,
    FPS: 60,
    DELTA_TIME: 1 / 60
};

const PLAYER = {
    TANJIRO: {
        MAX_HP: 100,
        MOVE_SPEED: 200,
        JUMP_FORCE: 400,
        GRAVITY: 600,
        GROUND_Y: 550,
        
        LIGHT_ATTACK: {
            DAMAGE: 15,
            COMPOSURE_DAMAGE: 20,
            SPEED: 0.15,
            COOLDOWN: 0.3,
            RANGE: 80
        },
        HEAVY_ATTACK: {
            DAMAGE: 25,
            COMPOSURE_DAMAGE: 50,
            SPEED: 0.4,
            COOLDOWN: 0.8,
            RANGE: 100
        },
        DODGE: {
            DURATION: 0.3,
            DISTANCE: 120,
            COOLDOWN: 0.5,
            IFRAMES: 0.25
        },
        BLOCK: {
            DAMAGE_REDUCTION: 0.5,
            COOLDOWN: 0.1
        }
    }
};

const ENEMY = {
    GIYUU: {
        MAX_HP: 150,
        MOVE_SPEED: 150,
        COMPOSURE_MAX: 100,
        COMPOSURE_BREAK_THRESHOLD: 0,
        ATTACK_COOLDOWN: 1.2,
        ATTACK_SPEED: 0.3,
        ATTACK_DAMAGE: 20,
        
        AI: {
            DECISION_INTERVAL: 1.0,
            ATTACK_CHANCE: 0.6,
            MOVE_CHANCE: 0.3,
            BLOCK_CHANCE: 0.4
        }
    }
};

const RANKS = {
    S: { minTime: 0, maxTime: 30, maxDamage: 20, coins: 500 },
    A: { minTime: 30, maxTime: 60, maxDamage: 40, coins: 300 },
    B: { minTime: 60, maxTime: 120, maxDamage: 60, coins: 150 },
    C: { minTime: 120, maxTime: 180, maxDamage: 80, coins: 80 },
    D: { minTime: 180, maxTime: 300, maxDamage: 120, coins: 30 },
    F: { minTime: 300, maxTime: Infinity, maxDamage: Infinity, coins: 0 }
};

const DIFFICULTIES = {
    EASY: {
        name: 'Easy',
        allowRetries: true,
        retryCoinsMultiplier: 0.4,
        enemyAggression: 0.7
    },
    MEDIUM: {
        name: 'Medium',
        allowRetries: true,
        retryCoinsMultiplier: 1.0,
        enemyAggression: 1.0
    },
    HARD: {
        name: 'Hard',
        allowRetries: true,
        retryCoinsMultiplier: 1.2,
        enemyAggression: 1.3
    },
    HARDCORE: {
        name: 'Hardcore',
        allowRetries: false,
        retryCoinsMultiplier: 1.5,
        enemyAggression: 1.5
    }
};
