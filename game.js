// ======================================================
// G0528 - MIA'S MAGICAL FOREST ADVENTURE
// Complete Game JavaScript
// ======================================================


// ======================================================
// 1. HTML ELEMENTS AND CANVAS
// ======================================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const message = document.getElementById("gameMessage");

const levelDisplay = document.getElementById("level");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const startPopup = document.getElementById("startPopup");
const victoryPopup = document.getElementById("victoryPopup");

const startAdventureButton =
    document.getElementById("startAdventureButton");

const startButton =
    document.getElementById("startButton");

const restartButton =
    document.getElementById("restartButton");

const playAgainButton =
    document.getElementById("playAgainButton");

const continueButton =
    document.getElementById("continueButton");


// ======================================================
// 2. LOAD IMAGES
// ======================================================

const miaImage = new Image();
miaImage.src = "images/mia.png";

const forestImage = new Image();
forestImage.src = "images/forest_background.png";

let imagesReady = false;

let miaLoaded = false;
let forestLoaded = false;

miaImage.onload = function () {
    miaLoaded = true;
    drawGame();
    console.log("Mia loaded successfully!");
};

miaImage.onerror = function () {
    console.error("Mia image not found: images/mia.png");
};

forestImage.onload = function () {
    forestLoaded = true;
    drawGame();
    console.log("Forest background loaded successfully!");
};

forestImage.onerror = function () {
    console.error("Forest background not found: images/forest_background.png");
};


// ======================================================
// 3. PLAYER SETTINGS
// ======================================================

const player = {

    x: 60,
    y: 350,

    width: 35,
    height: 50,

    speed: 4,

    velocityY: 0,

    jumpPower: -12,

    onGround: true,

    standingPlatform: null,

    facing: 1

};

const gravity = 0.55;


// ======================================================
// 4. GAME ENVIRONMENT
// ======================================================

// Starting ground and finishing ground

const grounds = [

    {
        x: 0,
        y: 400,
        width: 180,
        height: 50
    },

    {
        x: 620,
        y: 400,
        width: 180,
        height: 50
    }

];


// Mushroom obstacle

const obstacle = {

    x: 380,
    y: 350,

    width: 60,
    height: 50

};


// Finish destination

const finish = {

    x: 745,
    y: 340,

    width: 30,
    height: 60

};


// Level 2 objects: two collectible crystals and a moving thorn.

let crystals = [];
let crystalsCollected = 0;

const thornHazard = {
    x: 260,
    y: 205,
    width: 58,
    height: 24,
    speed: 2,
    direction: 1
};


// ======================================================
// 5. GAME VARIABLES
// ======================================================

let platforms = [];

let keys = {};

let gameStarted = false;
let gameOver = false;

let score = 0;
let timeLeft = 60;

let timerInterval = null;
let animationId = null;

let currentLevel = 1;
// ======================================================
// LEVEL 3 - WHISPERING MOONLIGHT FOREST
// ======================================================

let moonstones = [];
let moonstonesCollected = 0;

const flyingOwl = {
    x: 250,
    y: 150,
    width: 50,
    height: 40,
    speed: 2,
    direction: 1
};

const magicalWind = {
    active: false,
    force: 0.8
};

let level3Time = 45;
// ======================================================
// LEVEL 3 - CREATE MOONSTONES
// ======================================================

function initializeMoonstones() {

    moonstones = [
        {
            x: 250,
            y: 300,
            collected: false
        },
        {
            x: 420,
            y: 250,
            collected: false
        },
        {
            x: 600,
            y: 300,
            collected: false
        }
    ];

    moonstonesCollected = 0;

    console.log("Three moonstones initialized!");
}

// ======================================================
// 6. RESET GAME
// ======================================================

function resetGame() {

    cancelAnimationFrame(animationId);

    clearInterval(timerInterval);

    victoryPopup.classList.remove("show");

    startPopup.classList.remove("show");

    player.x = 60;
    player.y = 350;

    player.velocityY = 0;

    player.onGround = true;

    player.standingPlatform = null;

    player.facing = 1;

    platforms = [];

    keys = {};

    score = 0;

    timeLeft = 60;

    currentLevel = 1;

    crystals = [];
    crystalsCollected = 0;

    thornHazard.x = 260;
    thornHazard.direction = 1;

    victoryPopup.querySelector("h2").textContent = "YOU DID IT, MIA!";

    victoryPopup.querySelector(".congratulations").textContent =
        "Congratulations, Champion!";

    victoryPopup.querySelector(".victory-description").textContent =
        "Amazing work! You crossed the magical forest, conquered the obstacles and reached your destination.";

    continueButton.textContent = "CONTINUE →";

    gameStarted = false;

    gameOver = false;

    levelDisplay.textContent = currentLevel;

    scoreDisplay.textContent = score;

    timerDisplay.textContent = timeLeft;

    message.textContent =
        "Welcome to Mia's Magical Forest!";

    drawGame();

}


// ======================================================
// 7. DRAW BACKGROUND
// ======================================================

function drawBackground() {

    if (forestLoaded && forestImage.complete) {

        ctx.drawImage(
            forestImage,
            0,
            0,
            canvas.width,
            canvas.height
        );

    } else {

        const gradient = ctx.createLinearGradient(
            0,
            0,
            0,
            canvas.height
        );

        gradient.addColorStop(0, "#75C9EF");

        gradient.addColorStop(1, "#B6E9B0");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

}


// ======================================================
// 8. DRAW GRASS GROUND
// ======================================================

function drawGround() {

    grounds.forEach(ground => {

        ctx.fillStyle = "#98633C";

        ctx.fillRect(
            ground.x,
            ground.y,
            ground.width,
            ground.height
        );

        ctx.fillStyle = "#55B94B";

        ctx.fillRect(
            ground.x,
            ground.y,
            ground.width,
            12
        );

        ctx.fillStyle = "#A2E66A";

        ctx.fillRect(
            ground.x,
            ground.y,
            ground.width,
            4
        );

        ctx.strokeStyle = "#3C963F";

        ctx.lineWidth = 2;

        for (
            let x = ground.x + 10;
            x < ground.x + ground.width;
            x += 22
        ) {

            ctx.beginPath();

            ctx.moveTo(x, ground.y + 3);

            ctx.lineTo(x - 3, ground.y - 3);

            ctx.stroke();

        }

    });

}


// ======================================================
// 9. DRAW MUSHROOM OBSTACLE
// ======================================================

function drawMushroom() {

    const mx = obstacle.x + obstacle.width / 2;

    const my = obstacle.y;

    ctx.fillStyle = "#F5D9A5";

    ctx.fillRect(
        mx - 13,
        my + 8,
        26,
        obstacle.height - 8
    );

    ctx.fillStyle = "#D6B77C";

    ctx.fillRect(
        mx - 7,
        my + 20,
        5,
        23
    );

    ctx.fillStyle = "#E85D65";

    ctx.beginPath();

    ctx.ellipse(
        mx,
        my + 7,
        34,
        17,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.strokeStyle = "#B83D4C";

    ctx.lineWidth = 2;

    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";

    ctx.beginPath();

    ctx.arc(mx - 16, my + 5, 5, 0, Math.PI * 2);

    ctx.arc(mx + 15, my + 4, 5, 0, Math.PI * 2);

    ctx.arc(mx, my - 1, 4, 0, Math.PI * 2);

    ctx.fill();

    ctx.fillStyle = "#65B84B";

    ctx.fillRect(
        mx - 20,
        my + obstacle.height - 5,
        40,
        5
    );

}


// ======================================================
// 10. DRAW TEMPORARY PLATFORMS
// ======================================================

function drawPlatforms() {

    platforms.forEach(platform => {

        if (platform.used) return;

        ctx.fillStyle = "#F6A623";

        ctx.fillRect(
            platform.x,
            platform.y,
            platform.width,
            platform.height
        );

        ctx.strokeStyle = "#FFF3B0";

        ctx.lineWidth = 3;

        ctx.strokeRect(
            platform.x,
            platform.y,
            platform.width,
            platform.height
        );

        ctx.fillStyle = "#FFE66D";

        ctx.fillRect(
            platform.x + 5,
            platform.y + 3,
            platform.width - 10,
            3
        );

        ctx.fillStyle = "#FFFFFF";

        ctx.font = "12px Arial";

        ctx.fillText(
            "✦",
            platform.x + platform.width / 2 - 4,
            platform.y - 5
        );

    });

}
// ======================================================
// LEVEL 2: DRAW COLLECTIBLE CRYSTALS
// ======================================================

function drawCrystals() {

    crystals.forEach(crystal => {

        if (crystal.collected) return;

        ctx.save();

        ctx.shadowColor = "#65E8FF";
        ctx.shadowBlur = 16;

        ctx.fillStyle = "#51D9F5";

        ctx.beginPath();

        ctx.moveTo(crystal.x, crystal.y - 15);
        ctx.lineTo(crystal.x + 12, crystal.y);
        ctx.lineTo(crystal.x, crystal.y + 15);
        ctx.lineTo(crystal.x - 12, crystal.y);

        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#E8FFFF";

        ctx.beginPath();

        ctx.moveTo(crystal.x, crystal.y - 10);
        ctx.lineTo(crystal.x + 4, crystal.y);
        ctx.lineTo(crystal.x, crystal.y + 7);
        ctx.lineTo(crystal.x - 4, crystal.y);

        ctx.closePath();
        ctx.fill();

        ctx.restore();

    });

}
// ======================================================
// LEVEL 3 - DRAW GLOWING MOONSTONES
// ======================================================

function drawMoonstones() {

    moonstones.forEach(moonstone => {

        if (moonstone.collected) return;

        ctx.save();

        ctx.shadowColor = "#B58CFF";
        ctx.shadowBlur = 20;

        ctx.fillStyle = "#A879FF";

        ctx.beginPath();

        ctx.moveTo(moonstone.x, moonstone.y - 18);
        ctx.lineTo(moonstone.x + 13, moonstone.y);
        ctx.lineTo(moonstone.x, moonstone.y + 18);
        ctx.lineTo(moonstone.x - 13, moonstone.y);

        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#FFFFFF";

        ctx.beginPath();

        ctx.moveTo(moonstone.x, moonstone.y - 10);
        ctx.lineTo(moonstone.x + 5, moonstone.y);
        ctx.lineTo(moonstone.x, moonstone.y + 8);
        ctx.lineTo(moonstone.x - 5, moonstone.y);

        ctx.closePath();
        ctx.fill();

        ctx.restore();

    });

}
// ======================================================
// LEVEL 3 - DRAW FLYING OWL
// ======================================================

function drawFlyingOwl() {

    if (currentLevel !== 3) return;

    ctx.save();

    // Owl wings
    ctx.fillStyle = "#8B5A2B";

    ctx.beginPath();
    ctx.ellipse(
        flyingOwl.x + 8,
        flyingOwl.y + 20,
        15, 8, -0.4, 0, Math.PI * 2
    );
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(
        flyingOwl.x + 42,
        flyingOwl.y + 20,
        15, 8, 0.4, 0, Math.PI * 2
    );
    ctx.fill();

    // Owl body
    ctx.fillStyle = "#A96E3C";
    ctx.beginPath();
    ctx.ellipse(
        flyingOwl.x + 25,
        flyingOwl.y + 20,
        18, 20, 0, 0, Math.PI * 2
    );
    ctx.fill();

    // Face
    ctx.fillStyle = "#F5E6C8";

    ctx.beginPath();
    ctx.arc(
        flyingOwl.x + 17,
        flyingOwl.y + 16,
        9, 0, Math.PI * 2
    );
    ctx.arc(
        flyingOwl.x + 33,
        flyingOwl.y + 16,
        9, 0, Math.PI * 2
    );
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#222222";

    ctx.beginPath();
    ctx.arc(flyingOwl.x + 17, flyingOwl.y + 16, 3, 0, Math.PI * 2);
    ctx.arc(flyingOwl.x + 33, flyingOwl.y + 16, 3, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.fillStyle = "#F5B942";

    ctx.beginPath();
    ctx.moveTo(flyingOwl.x + 22, flyingOwl.y + 24);
    ctx.lineTo(flyingOwl.x + 28, flyingOwl.y + 24);
    ctx.lineTo(flyingOwl.x + 25, flyingOwl.y + 29);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}
// ======================================================
// LEVEL 3 - MOVE FLYING OWL
// ======================================================

function updateFlyingOwl() {

    if (currentLevel !== 3) return;

    flyingOwl.x += flyingOwl.speed * flyingOwl.direction;

    // Reverse direction at the right boundary
    if (flyingOwl.x >= 700) {
        flyingOwl.x = 700;
        flyingOwl.direction = -1;
    }

    // Reverse direction at the left boundary
    if (flyingOwl.x <= 200) {
        flyingOwl.x = 200;
        flyingOwl.direction = 1;
    }

}
// ======================================================
// LEVEL 3 - MAGICAL WIND MECHANICS
// ======================================================

function updateMagicalWind() {

    if (currentLevel !== 3) return;

    // Activate and deactivate wind periodically
    magicalWind.active = Math.floor(Date.now() / 3000) % 2 === 0;

    if (magicalWind.active) {

        player.x += magicalWind.force;

        message.textContent = "Magical wind is pushing Mia!";

    }

    // Keep Mia inside the game screen
    player.x = Math.max(
        0,
        Math.min(player.x, canvas.width - player.width)
    );

}
// ======================================================
// LEVEL 2: DRAW MOVING THORN
// ======================================================

function drawThornHazard() {

    if (currentLevel !== 2) return;

    ctx.save();

    ctx.shadowColor = "#C77DFF";
    ctx.shadowBlur = 12;

    ctx.fillStyle = "#7044A1";

    ctx.fillRect(
        thornHazard.x,
        thornHazard.y + 5,
        thornHazard.width,
        12
    );

    ctx.fillStyle = "#C77DFF";

    for (let i = 0; i < 5; i++) {

        const spikeX = thornHazard.x + 3 + i * 12;

        ctx.beginPath();

        ctx.moveTo(spikeX, thornHazard.y + 7);
        ctx.lineTo(spikeX + 5, thornHazard.y - 7);
        ctx.lineTo(spikeX + 10, thornHazard.y + 7);

        ctx.closePath();
        ctx.fill();

    }

    ctx.restore();

}


// ======================================================
// LEVEL 2: UPDATE MOVING THORN
// ======================================================

function updateThornHazard() {

    if (currentLevel !== 2) return;

    thornHazard.x += thornHazard.speed * thornHazard.direction;

    if (thornHazard.x >= 555) {

        thornHazard.x = 555;
        thornHazard.direction = -1;

    }

    if (thornHazard.x <= 235) {

        thornHazard.x = 235;
        thornHazard.direction = 1;

    }

}


// ======================================================
// LEVEL 2: COLLECT CRYSTALS
// ======================================================

function collectCrystals() {

    crystals.forEach(crystal => {

        if (crystal.collected) return;

        const crystalBounds = {

            x: crystal.x - 12,
            y: crystal.y - 15,
            width: 24,
            height: 30

        };

        if (isColliding(player, crystalBounds)) {

            crystal.collected = true;

            crystalsCollected++;

            score += 25;

            scoreDisplay.textContent = score;

            message.textContent = crystalsCollected === 2
                ? "Both crystals collected! The exit is now unlocked!"
                : "Crystal collected! " + crystalsCollected + " / 2";

        }

    });

}
// ======================================================
// LEVEL 3 - COLLECT MOONSTONES
// ======================================================

function collectMoonstones() {

    moonstones.forEach(moonstone => {

        if (moonstone.collected) return;

        const moonstoneBounds = {
            x: moonstone.x - 13,
            y: moonstone.y - 18,
            width: 26,
            height: 36
        };

        if (isColliding(player, moonstoneBounds)) {

            moonstone.collected = true;

            moonstonesCollected++;

            score += 25;

            scoreDisplay.textContent = score;

            message.textContent =
                "Moonstone collected! " +
                moonstonesCollected + " / 3";

            if (moonstonesCollected === 3) {
                message.textContent =
                    "All three moonstones collected!";
            }

        }

    });

}

// ======================================================
// 11. DRAW FINISH DESTINATION
// ======================================================

function drawFinish() {

    // Level 1 keeps its original green gate.
    // Level 2 stays locked until both crystals are collected.

    const level2Locked =
    currentLevel === 2 && crystalsCollected < 2;

const level3Locked =
    currentLevel === 3 && moonstonesCollected < 3;

const exitLocked = level2Locked || level3Locked;

    ctx.fillStyle = exitLocked ? "#777777" : "#42E695";

    ctx.fillRect(
        finish.x,
        finish.y,
        finish.width,
        finish.height
    );

    ctx.strokeStyle = "#FFFFFF";

    ctx.lineWidth = 2;

    ctx.strokeRect(
        finish.x,
        finish.y,
        finish.width,
        finish.height
    );

    ctx.fillStyle = "#FFFFFF";

    ctx.font = "bold 11px Arial";

    ctx.fillText(
        exitLocked ? "LOCK" : "GO!",
        finish.x - 8,
        finish.y - 10
    );

}


// ======================================================
// 12. DRAW MIA
// ======================================================

function drawMia() {

    if (miaLoaded && miaImage.complete) {

        ctx.save();

        const drawX = player.x - 12;

        const drawY = player.y - 18;

        const drawWidth = player.width + 24;

        const drawHeight = player.height + 24;

        if (player.facing === -1) {

            ctx.translate(
                player.x + player.width / 2,
                0
            );

            ctx.scale(-1, 1);

            ctx.drawImage(
                miaImage,
                -drawWidth / 2,
                drawY,
                drawWidth,
                drawHeight
            );

        } else {

            ctx.drawImage(
                miaImage,
                drawX,
                drawY,
                drawWidth,
                drawHeight
            );

        }

        ctx.restore();

    } else {

        ctx.fillStyle = "#70E1FF";

        ctx.fillRect(
            player.x,
            player.y,
            player.width,
            player.height
        );

    }

}


// ======================================================
// 13. COMPLETE DRAW GAME FUNCTION
// ======================================================

function drawGame() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();

    ctx.fillStyle = "#FFFFFF";

    ctx.font = "bold 15px Arial";

    ctx.shadowColor = "rgba(0,0,0,0.7)";

    ctx.shadowBlur = 4;

    if (currentLevel === 1) {

        ctx.fillText(
            "E = CREATE MAGIC PLATFORM",
            20,
            30
        );

    } else {

        ctx.fillText(
            "COLLECT BOTH CRYSTALS • AVOID THE THORN",
            20,
            30
        );

        ctx.fillText(
            "CRYSTALS: " + crystalsCollected + " / 2",
            625,
            30
        );

    }

    ctx.shadowBlur = 0;

    drawGround();

    drawMushroom();

    drawPlatforms();

    if (currentLevel === 2) {

        drawCrystals();

        drawThornHazard();

    }
    if (currentLevel === 3) {

    drawMoonstones();
    drawFlyingOwl();

}

    drawFinish();

    drawMia();

}


// ======================================================
// 14. CREATE TEMPORARY PLATFORM
// ======================================================

function createPlatform() {

    if (!gameStarted || gameOver) return;

    const existingPlatform = platforms.some(
        platform => !platform.used
    );

    if (existingPlatform) {

        message.textContent =
            "Use your existing magic platform first!";

        return;

    }

    let platformX;

    if (player.facing === 1) {

        platformX = player.x + player.width + 55;

    } else {

        platformX = player.x - 110;

    }

    platformX = Math.max(
        185,
        Math.min(platformX, 515)
    );

    // Level 1 keeps its original platform height.
    // Level 2 uses higher platform positions.

    const platformY = currentLevel === 1
        ? 330
        : (player.x < 350 ? 320 : 285);

    const newPlatform = {

        x: platformX,

        y: platformY,

        width: 100,

        height: 14,

        used: false,

        scored: false

    };

    platforms.push(newPlatform);

    message.textContent =
        "Magic platform created! Jump onto it!";

    drawGame();

}


// ======================================================
// 15. KEYBOARD CONTROLS
// ======================================================

document.addEventListener("keydown", function(event) {

    const key = event.key.toLowerCase();

    if (
        ["arrowleft", "arrowright", "arrowup", " "]
        .includes(key)
    ) {

        event.preventDefault();

    }

    keys[key] = true;


    // JUMP

    if (

        (key === " " || key === "arrowup") &&

        gameStarted &&

        !gameOver &&

        player.onGround

    ) {

        // Remove the temporary platform after use.

        if (player.standingPlatform) {

            player.standingPlatform.used = true;

            player.standingPlatform = null;

        }

        player.velocityY = player.jumpPower;

        player.onGround = false;

    }


    // CREATE PLATFORM

    if (key === "e" && !event.repeat) {

        createPlatform();

    }

});


document.addEventListener("keyup", function(event) {

    keys[event.key.toLowerCase()] = false;

});


// ======================================================
// 16. COLLISION DETECTION
// ======================================================

function isColliding(a, b) {

    return (

        a.x < b.x + b.width &&

        a.x + a.width > b.x &&

        a.y < b.y + b.height &&

        a.y + a.height > b.y

    );

}


// ======================================================
// 17. PLATFORM LANDING FUNCTION
// ======================================================

function checkLanding(surface, previousY) {

    const horizontalOverlap =

        player.x + player.width > surface.x &&

        player.x < surface.x + surface.width;


    const previousBottom = previousY + player.height;

    const currentBottom = player.y + player.height;


    const crossedTop =

        previousBottom <= surface.y + 1 &&

        currentBottom >= surface.y;


    if (

        horizontalOverlap &&

        crossedTop &&

        player.velocityY >= 0

    ) {

        player.y = surface.y - player.height;

        player.velocityY = 0;

        player.onGround = true;

        return true;

    }

    return false;

}
// ======================================================
// 18. UPDATE GAME PHYSICS
// ======================================================

function updateGame() {

    if (!gameStarted || gameOver) return;

    const previousY = player.y;

    const previousX = player.x;


    // LEFT MOVEMENT

    if (keys["arrowleft"] || keys["a"]) {

        player.x -= player.speed;

        player.facing = -1;

    }


    // RIGHT MOVEMENT

    if (keys["arrowright"] || keys["d"]) {

        player.x += player.speed;

        player.facing = 1;

    }


    // SCREEN BOUNDARIES

    player.x = Math.max(
        0,
        Math.min(
            player.x,
            canvas.width - player.width
        )
    );


    // APPLY GRAVITY

    player.velocityY += gravity;

    player.y += player.velocityY;

    player.onGround = false;


    // GROUND COLLISION

    grounds.forEach(ground => {

        if (checkLanding(ground, previousY)) {

            player.standingPlatform = null;

        }

    });


    // MUSHROOM COLLISION

    if (checkLanding(obstacle, previousY)) {

        player.standingPlatform = null;

    }

    else if (isColliding(player, obstacle)) {

        player.x = previousX;

    }


    // TEMPORARY PLATFORM COLLISION

    platforms.forEach(platform => {

        if (platform.used) return;

        if (checkLanding(platform, previousY)) {

            player.standingPlatform = platform;

            if (!platform.scored) {

                score += 10;

                platform.scored = true;

                scoreDisplay.textContent = score;

            }

            message.textContent =
                "Amazing, Mia! Jump to your next destination!";

        }

    });


    // REMOVE USED PLATFORM WHEN MIA LEAVES IT

    if (player.standingPlatform) {

        const platform = player.standingPlatform;

        const stillOnPlatform =

            player.x + player.width > platform.x &&

            player.x < platform.x + platform.width;


        if (!stillOnPlatform) {

            platform.used = true;

            player.standingPlatform = null;

        }

    }


    // REMOVE USED PLATFORMS

    platforms = platforms.filter(
        platform => !platform.used
    );


    // LEVEL 2: THORN AND CRYSTALS

    if (currentLevel === 2) {

        updateThornHazard();

        collectCrystals();

        if (isColliding(player, thornHazard)) {

            endGame(false, "thorn");

            return;

        }

    }
    // LEVEL 3: FLYING OWL MOVEMENT

// LEVEL 3: OWL AND MAGICAL WIND

if (currentLevel === 3) {

    updateFlyingOwl();

    updateMagicalWind();

    if (isColliding(player, flyingOwl)) {

        endGame(false, "owl");

        return;

    }

}
    // LEVEL 3: MOONSTONE COLLECTION

if (currentLevel === 3) {

    collectMoonstones();

}


    // PLAYER FALLS OFF SCREEN

    if (player.y > canvas.height) {

        endGame(false);

        return;

    }


    // CHECK DESTINATION

    if (isColliding(player, finish)) {

        if (currentLevel === 1) {

            endGame(true);

            return;

        }

        if (crystalsCollected === 2) {

            endGame(true);

            return;

        }
        if (currentLevel === 3) {

    if (moonstonesCollected === 3) {

        endGame(true);
        return;

    }

    message.textContent =
        "Collect all three moonstones to unlock the exit!";

}

        message.textContent =
            "Collect both magical crystals before entering the exit!";

    }

}


// ======================================================
// 19. MAIN GAME LOOP
// ======================================================

function gameLoop() {

    if (!gameStarted || gameOver) return;

    updateGame();

    drawGame();

    if (gameStarted && !gameOver) {

        animationId = requestAnimationFrame(gameLoop);

    }

}


// ======================================================
// 20. START GAME - LEVEL 1
// ======================================================

function startGame() {

    if (gameStarted) return;

    if (gameOver) {

        resetGame();

    }

    currentLevel = 1;

    startPopup.classList.remove("show");

    victoryPopup.classList.remove("show");

    gameStarted = true;

    gameOver = false;

    message.textContent =
        "Help Mia reach the magical forest destination!";

    clearInterval(timerInterval);

    timerInterval = setInterval(function() {

        if (!gameStarted || gameOver) return;

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            endGame(false, "time");

        }

    }, 1000);

    cancelAnimationFrame(animationId);

    gameLoop();

}


// ======================================================
// 20A. START LEVEL 2
// ======================================================

function startLevel2() {

    cancelAnimationFrame(animationId);

    clearInterval(timerInterval);

    currentLevel = 2;

    gameStarted = true;

    gameOver = false;


    // RESET MIA FOR LEVEL 2

    player.x = 60;

    player.y = 350;

    player.velocityY = 0;

    player.onGround = true;

    player.standingPlatform = null;

    player.facing = 1;


    // RESET PLATFORMS AND KEYS

    platforms = [];

    keys = {};


    // LEVEL 2 TIMER

    timeLeft = 50;


    // RESET CRYSTALS

    crystalsCollected = 0;

    crystals = [

        { x: 285, y: 275, collected: false },

        { x: 510, y: 225, collected: false }

    ];


    // RESET MOVING THORN

    thornHazard.x = 235;

    thornHazard.direction = 1;


    // UPDATE GAME DISPLAY

    levelDisplay.textContent = "2";

    scoreDisplay.textContent = score;

    timerDisplay.textContent = timeLeft;


    // HIDE POPUPS

    startPopup.classList.remove("show");

    victoryPopup.classList.remove("show");


    message.textContent =
        "Level 2: collect both crystals and avoid the moving thorn!";


    // START LEVEL 2 TIMER

    clearInterval(timerInterval);

    timerInterval = setInterval(function() {

        if (!gameStarted || gameOver) return;

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            endGame(false, "time");

        }

    }, 1000);


    drawGame();

    gameLoop();

}
// ======================================================
// LEVEL 3 - START MOONLIGHT FOREST
// ======================================================

function startLevel3() {

    cancelAnimationFrame(animationId);
    clearInterval(timerInterval);

    currentLevel = 3;

    gameStarted = true;
    gameOver = false;

    player.x = 60;
    player.y = 350;
    player.velocityY = 0;
    player.onGround = true;
    player.standingPlatform = null;
    player.facing = 1;

    platforms = [];
    keys = {};

    scoreDisplay.textContent = score;

    initializeMoonstones();

    flyingOwl.x = 250;
    flyingOwl.direction = 1;

    magicalWind.active = false;

    timeLeft = 45;
    level3Time = 45;

    levelDisplay.textContent = "3";
    timerDisplay.textContent = timeLeft;

    startPopup.classList.remove("show");
    victoryPopup.classList.remove("show");

    message.textContent =
        "Level 3: Collect three moonstones and avoid the flying owl!";

    timerInterval = setInterval(function() {

        if (!gameStarted || gameOver) return;

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame(false, "time");
        }

    }, 1000);

    drawGame();
    gameLoop();

}


// ======================================================
// 21. WIN AND LOSE
// ======================================================

function endGame(won, reason = "") {

    if (gameOver) return;

    gameOver = true;

    gameStarted = false;

    clearInterval(timerInterval);

    cancelAnimationFrame(animationId);


    if (won) {

        document.getElementById("finalScore").textContent = score;

        document.getElementById("finalTime").textContent = timeLeft + "s";


        if (currentLevel === 1) {

            victoryPopup.querySelector("h2").textContent =
                "LEVEL 1 COMPLETED!";

            victoryPopup.querySelector(".congratulations").textContent =
                "Wonderful work, Mia!";

            victoryPopup.querySelector(".victory-description").textContent =
                "You crossed the first part of the Magical Forest. A harder challenge awaits you in Level 2!";

            continueButton.textContent = "CONTINUE TO LEVEL 2 →";

        } else {

            victoryPopup.querySelector("h2").textContent =
                "MAGICAL FOREST SAVED!";

            victoryPopup.querySelector(".congratulations").textContent =
                "You are a forest hero, Mia!";

            victoryPopup.querySelector(".victory-description").textContent =
                "You collected both crystals, avoided the moving thorn and reached the enchanted exit. Amazing adventure!";

            continueButton.textContent = "LEVEL 3 !";

        }


        victoryPopup.classList.add("show");

        launchConfetti();

        message.textContent =
            "Congratulations! You completed the level!";

    } else {

        if (reason === "owl") {

    message.textContent =
        "Oh no! The flying owl caught Mia. Press Restart to try again!";

} else if (reason === "thorn") { 

        

            message.textContent =
                "Oh no! The moving thorn caught Mia. Press Restart to try again!";

        } else if (reason === "time") {

            message.textContent =
                "Time is up! Press Restart and try again.";

        } else {

            message.textContent =
                "Oh no! Mia fell. Press Restart to try again!";

        }

    }

    drawGame();

}


// ======================================================
// 22. CONFETTI
// ======================================================

function launchConfetti() {

    const container =
        document.getElementById("confettiContainer");

    container.innerHTML = "";

    const colors = [

        "#FFD166",
        "#70E1FF",
        "#FF6B6B",
        "#42E695",
        "#C77DFF",
        "#FFFFFF"

    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        container.appendChild(piece);

    }

}


// ======================================================
// 23. START ADVENTURE BUTTON
// ======================================================

startAdventureButton.addEventListener("click", function() {

    startGame();

});


// ======================================================
// 24. START GAME BUTTON
// ======================================================

startButton.addEventListener("click", function() {

    startPopup.classList.remove("show");

    startGame();

});


// ======================================================
// 25. RESTART BUTTON
// ======================================================

restartButton.addEventListener("click", function() {

    resetGame();

    startPopup.classList.add("show");

});


// ======================================================
// 26. PLAY AcontinueButton.addEventListener("click"GAIN BUTTON
// ======================================================

playAgainButton.addEventListener("click", function() {

    resetGame();

    startPopup.classList.add("show");

});


// ======================================================
// 27. CONTINUE BUTTON
// ======================================================

continueButton.addEventListener("click", function() {

    victoryPopup.classList.remove("show");

    if (currentLevel === 1) {

        startLevel2();

    } else if (currentLevel === 2) {

        startLevel3();

    } else {

        resetGame();
        startPopup.classList.add("show");

    }

});


// ======================================================
// 28. INITIALIZE GAME
// ======================================================

// Draw the game before the player starts

resetGame();


// Display welcome popup automatically

startPopup.classList.add("show");


console.log(
    "Mia's Magical Forest Adventure initialized successfully!"
);

// ======================================================
// LEVEL 3 - ADDITIONAL ENHANCEMENTS
// Existing Level 1 and Level 2 code remains unchanged.
// ======================================================


// 1. SAVE ORIGINAL FUNCTIONS

const originalLevel3Start = startLevel3;
const originalGameDraw = drawGame;
const originalGameEnd = endGame;


// 2. MAKE LEVEL 3 SLIGHTLY HARDER

startLevel3 = function () {

    originalLevel3Start();

    // Increase flying owl speed
    flyingOwl.speed = 2.8;

    // Increase magical wind force
    magicalWind.force = 1.0;

    // Keep Level 3 timer at 45 seconds
    timeLeft = 45;

    timerDisplay.textContent = timeLeft;

    message.textContent =
        "Moonlight Forest: Watch out! The owl is faster!";

};


// 3. DISPLAY LEVEL 3 INSTRUCTIONS

drawGame = function () {

    originalGameDraw();

    if (currentLevel === 3) {

        ctx.save();

        ctx.fillStyle = "rgba(20, 15, 55, 0.75)";

        ctx.fillRect(10, 8, 500, 45);

        ctx.fillStyle = "#FFFFFF";

        ctx.font = "bold 13px Arial";

        ctx.fillText(
            "COLLECT 3 MOONSTONES • AVOID THE FLYING OWL",
            20,
            25
        );

        ctx.fillStyle = "#D9B8FF";

        ctx.fillText(
            "MOONSTONES: " + moonstonesCollected + " / 3",
            20,
            43
        );

        if (magicalWind.active) {

            ctx.fillStyle = "#9CEBFF";

            ctx.fillText(
                "MAGICAL WIND ACTIVE!",
                340,
                43
            );

        }

        ctx.restore();

    }

};


// 4. CORRECT LEVEL 3 VICTORY CONDITION

endGame = function (won, reason = "") {

    // Prevent Level 3 victory until all moonstones are collected
    if (
        won &&
        currentLevel === 3 &&
        moonstonesCollected < 3
    ) {

        message.textContent =
            "Collect all 3 moonstones before reaching the exit!";

        return;

    }

    originalGameEnd(won, reason);

    // Display a separate Level 3 victory message
    if (won && currentLevel === 3) {

        victoryPopup.querySelector("h2").textContent =
            "MOONLIGHT FOREST COMPLETED!";

        victoryPopup.querySelector(".congratulations").textContent =
            "You are a Moonlight Champion, Mia!";

        victoryPopup.querySelector(".victory-description").textContent =
            "You collected all three glowing moonstones, escaped the faster flying owl and conquered the magical wind. Amazing adventure!";

        continueButton.textContent =
            "LEVEL 3 COMPLETED!";

    }

};


// ======================================================
// END OF LEVEL 3 ENHANCEMENTS
// ======================================================

// ======================================================
// LEVEL 4 - CRYSTAL CAVE ADVENTURE
// COMMIT 1 - LEVEL 4 VARIABLES AND INITIALIZATION
// ======================================================

let level4Keys = [];
let level4KeysCollected = 0;

let rollingRock = {
    x: 100,
    y: 390,
    width: 45,
    height: 45,
    speed: 2.5,
    direction: 1
};

let fallingCrystals = [];

let level4Time = 40;

let level4MovingPlatform = {
    x: 250,
    y: 300,
    width: 110,
    height: 14,
    speed: 2,
    direction: 1
};

console.log("Level 4 variables initialized!");

// ======================================================
// LEVEL 4 - COMMIT 2
// CREATE MAGICAL KEY OBJECTS AND POSITIONS
// ======================================================

function initializeLevel4Keys() {

    level4Keys = [

        {
            x: 150,
            y: 340,
            width: 25,
            height: 35,
            collected: false,
            glow: 0
        },

        {
            x: 390,
            y: 250,
            width: 25,
            height: 35,
            collected: false,
            glow: 0
        },

        {
            x: 650,
            y: 340,
            width: 25,
            height: 35,
            collected: false,
            glow: 0
        }

    ];

    level4KeysCollected = 0;

    console.log("Three magical keys created for Level 4!");

}

// ======================================================
// LEVEL 4 - COMMIT 3
// MAGICAL KEY GRAPHICS AND GLOW ANIMATION
// ======================================================

function drawLevel4Keys() {

    level4Keys.forEach(function (key) {

        if (key.collected) {
            return;
        }

        key.glow += 0.08;

        let glowSize = 12 + Math.sin(key.glow) * 5;

        ctx.save();

        // Magical glowing effect
        ctx.shadowColor = "#FFD700";
        ctx.shadowBlur = glowSize;

        // Key handle
        ctx.fillStyle = "#FFD700";
        ctx.beginPath();
        ctx.arc(
            key.x + 8,
            key.y + 8,
            8,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Handle centre
        ctx.fillStyle = "#553300";
        ctx.beginPath();
        ctx.arc(
            key.x + 8,
            key.y + 8,
            3,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Key shaft
        ctx.fillStyle = "#FFD700";
        ctx.fillRect(
            key.x + 14,
            key.y + 6,
            5,
            23
        );

        // Key teeth
        ctx.fillRect(
            key.x + 17,
            key.y + 23,
            9,
            4
        );

        ctx.fillRect(
            key.x + 17,
            key.y + 29,
            7,
            4
        );

        ctx.restore();

    });

}

// ======================================================
// LEVEL 4 - COMMIT 4
// MAGICAL KEY COLLECTION AND SCORING
// ======================================================

function collectLevel4Keys() {

    level4Keys.forEach(function (key) {

        if (key.collected) {
            return;
        }

        if (
            player.x < key.x + key.width &&
            player.x + player.width > key.x &&
            player.y < key.y + key.height &&
            player.y + player.height > key.y
        ) {

            key.collected = true;

            level4KeysCollected++;

            score += 25;

            scoreDisplay.textContent = score;

            message.textContent =
                "Magical key collected! " +
                level4KeysCollected +
                " / 3 keys";

        }

    });

}

// ======================================================
// LEVEL 4 - COMMIT 5
// ROLLING ROCK GRAPHICS
// ======================================================

function drawRollingRock() {

    ctx.save();

    // Main rock body
    ctx.fillStyle = "#777777";
    ctx.beginPath();

    ctx.arc(
        rollingRock.x + rollingRock.width / 2,
        rollingRock.y + rollingRock.height / 2,
        rollingRock.width / 2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Rock outline
    ctx.strokeStyle = "#444444";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Stone details
    ctx.fillStyle = "#555555";

    ctx.beginPath();
    ctx.arc(
        rollingRock.x + 14,
        rollingRock.y + 13,
        5,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.beginPath();
    ctx.arc(
        rollingRock.x + 30,
        rollingRock.y + 29,
        6,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.restore();

}

// ======================================================
// LEVEL 4 - COMMIT 6
// ROLLING ROCK MOVEMENT
// ======================================================

function updateRollingRock() {

    rollingRock.x +=
        rollingRock.speed * rollingRock.direction;

    // Reverse direction at the right boundary
    if (
        rollingRock.x + rollingRock.width >= 780
    ) {

        rollingRock.direction = -1;

    }

    // Reverse direction at the left boundary
    if (rollingRock.x <= 20) {

        rollingRock.direction = 1;

    }

}

// ======================================================
// LEVEL 4 - COMMIT 7
// FALLING CRYSTAL OBSTACLES
// ======================================================

function initializeFallingCrystals() {

    fallingCrystals = [

        {
            x: 220,
            y: 50,
            width: 25,
            height: 35,
            speed: 2,
            active: true
        },

        {
            x: 480,
            y: 120,
            width: 25,
            height: 35,
            speed: 2.5,
            active: true
        },

        {
            x: 680,
            y: 20,
            width: 25,
            height: 35,
            speed: 3,
            active: true
        }

    ];

}

function drawFallingCrystals() {

    fallingCrystals.forEach(function (crystal) {

        if (!crystal.active) return;

        ctx.save();

        ctx.fillStyle = "#55E6FF";
        ctx.shadowColor = "#00BFFF";
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.moveTo(crystal.x + crystal.width / 2, crystal.y);
        ctx.lineTo(crystal.x + crystal.width, crystal.y + 15);
        ctx.lineTo(crystal.x + crystal.width / 2, crystal.y + crystal.height);
        ctx.lineTo(crystal.x, crystal.y + 15);
        ctx.closePath();

        ctx.fill();

        ctx.restore();

    });

}

function updateFallingCrystals() {

    fallingCrystals.forEach(function (crystal) {

        if (!crystal.active) return;

        crystal.y += crystal.speed;

        if (crystal.y > 450) {

            crystal.y = -crystal.height;

        }

    });

}

// ======================================================
// LEVEL 4 - COMMIT 8
// MOVING PLATFORM AND COLLISION DETECTION
// ======================================================

function updateLevel4MovingPlatform() {

    // Move the platform horizontally
    level4MovingPlatform.x +=
        level4MovingPlatform.speed *
        level4MovingPlatform.direction;

    // Reverse at the right boundary
    if (
        level4MovingPlatform.x +
        level4MovingPlatform.width >= 750
    ) {
        level4MovingPlatform.direction = -1;
    }

    // Reverse at the left boundary
    if (level4MovingPlatform.x <= 50) {
        level4MovingPlatform.direction = 1;
    }

}

function drawLevel4MovingPlatform() {

    ctx.save();

    ctx.fillStyle = "#B76EFF";
    ctx.shadowColor = "#D9A5FF";
    ctx.shadowBlur = 15;

    ctx.fillRect(
        level4MovingPlatform.x,
        level4MovingPlatform.y,
        level4MovingPlatform.width,
        level4MovingPlatform.height
    );

    ctx.restore();

}

function checkLevel4PlatformCollision() {

    const platform = level4MovingPlatform;

    const playerBottom = player.y + player.height;

    const horizontalOverlap =
        player.x + player.width > platform.x &&
        player.x < platform.x + platform.width;

    const landingOnPlatform =
        playerBottom >= platform.y &&
        playerBottom <= platform.y + platform.height + 8;

    if (horizontalOverlap && landingOnPlatform) {

        player.y = platform.y - player.height;

    }

}

// ======================================================
// LEVEL 4 - COMMIT 9
// 40-SECOND TIMER AND EXIT UNLOCKING
// ======================================================

let level4LastSecond = 0;

function startLevel4Timer() {

    level4Time = 40;
    level4LastSecond = Date.now();

    timerDisplay.textContent = level4Time;

}

function updateLevel4Timer() {

    if (currentLevel !== 4 || !gameRunning) {
        return;
    }

    const currentTime = Date.now();

    if (currentTime - level4LastSecond >= 1000) {

        level4Time--;

        level4LastSecond = currentTime;

        timerDisplay.textContent = level4Time;

        if (level4Time <= 0) {

            level4Time = 0;

            endGame(false, "time");

        }

    }

}

function isLevel4ExitUnlocked() {

    return level4KeysCollected === 3;

}

function checkLevel4Exit() {

    if (
        currentLevel === 4 &&
        isLevel4ExitUnlocked() &&
        player.x + player.width >= 750
    ) {

        endGame(true);

    } else if (
        currentLevel === 4 &&
        player.x + player.width >= 750 &&
        !isLevel4ExitUnlocked()
    ) {

        message.textContent =
            "The cave exit is locked! Collect all 3 magical keys!";

    }

}

// ======================================================
// LEVEL 4 - COMMIT 10
// FINAL INTEGRATION AND VICTORY SCREEN
// ======================================================

// Save the existing working game functions
const level4OriginalDrawGame = drawGame;
const level4OriginalUpdateGame = updateGame;
const level4OriginalEndGame = endGame;
const level4OriginalDrawFinish = drawFinish;


// 1. START LEVEL 4

function startLevel4() {

    cancelAnimationFrame(animationId);
    clearInterval(timerInterval);

    currentLevel = 4;

    gameStarted = true;
    gameOver = false;

    player.x = 60;
    player.y = 350;
    player.velocityY = 0;
    player.onGround = true;
    player.standingPlatform = null;
    player.facing = 1;

    platforms = [];
    keys = {};

    initializeLevel4Keys();
    initializeFallingCrystals();

    rollingRock.x = 100;
    rollingRock.y = 355;
    rollingRock.direction = 1;

    level4MovingPlatform.x = 250;
    level4MovingPlatform.direction = 1;

    level4OnMovingPlatform = false;

    startLevel4Timer();

    levelDisplay.textContent = "4";
    timerDisplay.textContent = level4Time;
    scoreDisplay.textContent = score;

    startPopup.classList.remove("show");
    victoryPopup.classList.remove("show");

    message.textContent =
        "Level 4: Collect 3 magical keys and escape the Crystal Cave!";

    drawGame();
    gameLoop();

}


// 2. CORRECT LEVEL 4 TIMER

let level4OnMovingPlatform = false;

updateLevel4Timer = function () {

    if (currentLevel !== 4 || !gameStarted || gameOver) {
        return;
    }

    if (Date.now() - level4LastSecond >= 1000) {

        level4Time--;
        level4LastSecond = Date.now();

        timerDisplay.textContent = level4Time;

        if (level4Time <= 0) {

            level4Time = 0;
            endGame(false, "time");

        }

    }

};


// 3. CONNECT LEVEL 4 DRAWING

drawGame = function () {

    level4OriginalDrawGame();

    if (currentLevel !== 4) return;

    // Level 4 instructions
    ctx.save();

    ctx.fillStyle = "rgba(20, 15, 55, 0.85)";
    ctx.fillRect(5, 5, 490, 55);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 14px Arial";

    ctx.fillText(
        "CRYSTAL CAVE: COLLECT 3 MAGICAL KEYS",
        15,
        25
    );

    ctx.fillStyle = "#FFD700";

    ctx.fillText(
        "KEYS: " + level4KeysCollected + " / 3",
        15,
        45
    );

    ctx.restore();

    drawLevel4Keys();
    drawRollingRock();
    drawFallingCrystals();
    drawLevel4MovingPlatform();

};


// 4. LOCK THE LEVEL 4 EXIT

drawFinish = function () {

    level4OriginalDrawFinish();

    if (currentLevel === 4 && !isLevel4ExitUnlocked()) {

        ctx.fillStyle = "#777777";

        ctx.fillRect(
            finish.x,
            finish.y,
            finish.width,
            finish.height
        );

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 10px Arial";

        ctx.fillText(
            "LOCK",
            finish.x - 8,
            finish.y - 10
        );

    }

};


// 5. CONNECT LEVEL 4 MOVEMENT AND COLLISIONS

updateGame = function () {

    if (currentLevel !== 4) {

        level4OriginalUpdateGame();
        return;

    }

    if (!gameStarted || gameOver) return;

    const previousY = player.y;

    // Move the special platform
    updateLevel4MovingPlatform();

    // Keep Mia on the moving platform
    if (level4OnMovingPlatform) {

        const stillOverPlatform =
            player.x + player.width > level4MovingPlatform.x &&
            player.x < level4MovingPlatform.x +
            level4MovingPlatform.width;

        if (stillOverPlatform && !keys["arrowleft"] && !keys["a"] &&
            !keys["arrowright"] && !keys["d"]) {

            player.x +=
                level4MovingPlatform.speed *
                level4MovingPlatform.direction;

        } else {

            level4OnMovingPlatform = false;

        }

    }

    // Avoid the old Level 2 crystal exit condition
    const oldCrystalCount = crystalsCollected;
    crystalsCollected = 0;

    level4OriginalUpdateGame();

    crystalsCollected = oldCrystalCount;

    if (!gameStarted || gameOver) return;

    // Update Level 4 features
    updateRollingRock();
    updateFallingCrystals();
    updateLevel4Timer();

    collectLevel4Keys();

    // Moving platform landing detection
    const platform = level4MovingPlatform;

    const horizontalOverlap =
        player.x + player.width > platform.x &&
        player.x < platform.x + platform.width;

    const previousBottom = previousY + player.height;
    const currentBottom = player.y + player.height;

    if (
        horizontalOverlap &&
        previousBottom <= platform.y + 5 &&
        currentBottom >= platform.y &&
        player.velocityY >= 0
    ) {

        player.y = platform.y - player.height;
        player.velocityY = 0;
        player.onGround = true;
        level4OnMovingPlatform = true;

    }

    // Rolling rock collision
    if (isColliding(player, rollingRock)) {

        endGame(false, "rock");
        return;

    }

    // Falling crystal collision
    for (const crystal of fallingCrystals) {

        if (
            crystal.active &&
            isColliding(player, crystal)
        ) {

            endGame(false, "fallingCrystal");
            return;

        }

    }

    // Check the cave exit
    if (isColliding(player, finish)) {

        checkLevel4Exit();

    }

};


// 6. LEVEL 4 VICTORY AND FAILURE MESSAGES

endGame = function (won, reason = "") {

    level4OriginalEndGame(won, reason);

    if (currentLevel !== 4) return;

    if (won) {

        victoryPopup.querySelector("h2").textContent =
            "CRYSTAL CAVE COMPLETED!";

        victoryPopup.querySelector(".congratulations").textContent =
            "You are a Crystal Cave Champion, Mia!";

        victoryPopup.querySelector(".victory-description").textContent =
            "You collected all three magical keys, escaped the rolling rock and falling crystals, and conquered the Crystal Cave!";

        continueButton.textContent =
            "LEVEL 4 COMPLETED!";

    } else {

        if (reason === "rock") {

            message.textContent =
                "The rolling rock caught Mia! Press Restart to try again.";

        } else if (reason === "fallingCrystal") {

            message.textContent =
                "A falling crystal hit Mia! Press Restart to try again.";

        }

    }

};


// 7. MOVE FROM LEVEL 3 TO LEVEL 4

continueButton.addEventListener("click", function (event) {

    if (currentLevel === 3) {

        event.preventDefault();
        event.stopImmediatePropagation();

        startLevel4();

    }

}, true);


// ======================================================
// END OF LEVEL 4 INTEGRATION
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 1
// ENCHANTED FLOWER GARDEN VARIABLES
// ======================================================

let level5Flowers = [];
let level5FlowersCollected = 0;

let level5Thorns = [];

let level5Time = 50;
let level5LastSecond = 0;

// ======================================================
// END OF LEVEL 5 COMMIT 1
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 2
// CREATE THREE MAGICAL FLOWER OBJECTS
// ======================================================

function initializeLevel5Flowers() {

    level5Flowers = [

        {
            x: 150,
            y: 350,
            width: 25,
            height: 35,
            collected: false
        },

        {
            x: 380,
            y: 280,
            width: 25,
            height: 35,
            collected: false
        },

        {
            x: 650,
            y: 350,
            width: 25,
            height: 35,
            collected: false
        }

    ];

    level5FlowersCollected = 0;

}

// ======================================================
// END OF LEVEL 5 COMMIT 2
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 3
// DRAW MAGICAL FLOWER GRAPHICS
// ======================================================

function drawLevel5Flowers() {

    for (const flower of level5Flowers) {

        if (flower.collected) {
            continue;
        }

        const centerX = flower.x + flower.width / 2;
        const centerY = flower.y + 10;

        // Flower petals
        ctx.fillStyle = "#FF69B4";

        ctx.beginPath();
        ctx.arc(centerX, centerY - 8, 6, 0, Math.PI * 2);
        ctx.arc(centerX + 8, centerY, 6, 0, Math.PI * 2);
        ctx.arc(centerX, centerY + 8, 6, 0, Math.PI * 2);
        ctx.arc(centerX - 8, centerY, 6, 0, Math.PI * 2);
        ctx.fill();

        // Flower center
        ctx.fillStyle = "#FFD700";
        ctx.beginPath();
        ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Flower stem
        ctx.strokeStyle = "#228B22";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY + 8);
        ctx.lineTo(centerX, flower.y + flower.height);
        ctx.stroke();

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 3
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 4
// ADD MAGICAL FLOWER COLLECTION
// ======================================================

function collectLevel5Flowers() {

    for (const flower of level5Flowers) {

        if (
            !flower.collected &&
            isColliding(player, flower)
        ) {

            flower.collected = true;

            level5FlowersCollected++;

            score += 25;

            scoreDisplay.textContent = score;

        }

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 4
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 5
// CREATE STATIONARY THORN PATCHES
// ======================================================

function initializeLevel5Thorns() {

    level5Thorns = [

        {
            x: 280,
            y: 395,
            width: 55,
            height: 25
        },

        {
            x: 550,
            y: 395,
            width: 55,
            height: 25
        }

    ];

}

// ======================================================
// END OF LEVEL 5 COMMIT 5
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 6
// DRAW THORN PATCHES
// ======================================================

function drawLevel5Thorns() {

    for (const thorn of level5Thorns) {

        // Thorn patch base
        ctx.fillStyle = "#654321";

        ctx.fillRect(
            thorn.x,
            thorn.y + 15,
            thorn.width,
            10
        );

        // Green thorns
        ctx.fillStyle = "#228B22";

        for (let i = 0; i < 5; i++) {

            const thornX = thorn.x + 5 + i * 11;

            ctx.beginPath();
            ctx.moveTo(thornX, thorn.y + 18);
            ctx.lineTo(thornX + 5, thorn.y);
            ctx.lineTo(thornX + 10, thorn.y + 18);
            ctx.closePath();
            ctx.fill();

        }

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 6
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 7
// ADD THORN COLLISION DETECTION
// ======================================================

function checkLevel5ThornCollision() {

    for (const thorn of level5Thorns) {

        if (isColliding(player, thorn)) {

            endGame(false, "thorn");
            return;

        }

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 7
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 8
// ADD 50-SECOND COUNTDOWN TIMER
// ======================================================

function startLevel5Timer() {

    level5Time = 50;
    level5LastSecond = Date.now();

    timerDisplay.textContent = level5Time;

}

function updateLevel5Timer() {

    if (currentLevel !== 5 || !gameStarted || gameOver) {
        return;
    }

    if (Date.now() - level5LastSecond >= 1000) {

        level5Time--;

        level5LastSecond = Date.now();

        timerDisplay.textContent = level5Time;

        if (level5Time <= 0) {

            level5Time = 0;

            endGame(false, "time");

        }

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 8
// ======================================================

// ======================================================
// LEVEL 5 - COMMIT 9
// ADD FLOWER-BASED EXIT UNLOCKING
// ======================================================

function isLevel5ExitUnlocked() {

    return level5FlowersCollected === 3;

}

function checkLevel5Exit() {

    if (isLevel5ExitUnlocked()) {

        endGame(true);

    } else {

        message.textContent =
            "Collect all 3 magical flowers to unlock the exit!";

    }

}

// ======================================================
// END OF LEVEL 5 COMMIT 9
// ======================================================

 // ======================================================
 // LEVEL 5 - COMMIT 10
 // FINAL INTEGRATION AND VICTORY SCREEN
 // ======================================================

 // Save existing working functions
 const level5OriginalDrawGame = drawGame;
 const level5OriginalUpdateGame = updateGame;
 const level5OriginalDrawFinish = drawFinish;
 const level5OriginalEndGame = endGame;


 // 1. START LEVEL 5

 function startLevel5() {

     cancelAnimationFrame(animationId);
     clearInterval(timerInterval);

     currentLevel = 5;
     gameStarted = true;
     gameOver = false;

     player.x = 60;
     player.y = 350;
     player.velocityY = 0;
     player.onGround = true;
     player.standingPlatform = null;
     player.facing = 1;

     platforms = [];
     keys = {};

     initializeLevel5Flowers();
     initializeLevel5Thorns();

     startLevel5Timer();

     timeLeft = 50;

     levelDisplay.textContent = "5";
     timerDisplay.textContent = level5Time;
     scoreDisplay.textContent = score;

     startPopup.classList.remove("show");
     victoryPopup.classList.remove("show");

     message.textContent =
         "Level 5: Collect 3 magical flowers and avoid the thorn patches!";

     drawGame();
     gameLoop();

 }


 // 2. CONNECT LEVEL 5 DRAWING

 drawGame = function () {

     level5OriginalDrawGame();

     if (currentLevel !== 5) return;

     drawLevel5Flowers();
     drawLevel5Thorns();

     ctx.save();

     ctx.fillStyle = "rgba(20, 60, 25, 0.85)";
     ctx.fillRect(5, 5, 390, 55);

     ctx.fillStyle = "#FFFFFF";
     ctx.font = "bold 14px Arial";

     ctx.fillText(
         "ENCHANTED FLOWER GARDEN",
         15,
         25
     );

     ctx.fillStyle = "#FFD700";

     ctx.fillText(
         "FLOWERS: " + level5FlowersCollected + " / 3",
         15,
         45
     );

     ctx.restore();

 };


 // 3. LOCK THE LEVEL 5 EXIT

 drawFinish = function () {

     level5OriginalDrawFinish();

     if (currentLevel === 5 && !isLevel5ExitUnlocked()) {

         ctx.fillStyle = "#777777";

         ctx.fillRect(
             finish.x,
             finish.y,
             finish.width,
             finish.height
         );

         ctx.fillStyle = "#FFFFFF";
         ctx.font = "bold 10px Arial";

         ctx.fillText(
             "LOCK",
             finish.x - 8,
             finish.y - 10
         );

     }

 };


 // 4. CONNECT FLOWERS, THORNS AND TIMER

 updateGame = function () {

     if (currentLevel !== 5) {

         level5OriginalUpdateGame();
         return;

     }

     if (!gameStarted || gameOver) return;

     // Prevent the old Level 2 exit condition
     const previousCrystalCount = crystalsCollected;
     crystalsCollected = 0;

     level5OriginalUpdateGame();

     crystalsCollected = previousCrystalCount;

     if (!gameStarted || gameOver) return;

     // Collect flowers
     collectLevel5Flowers();

     // Check thorn collision
     checkLevel5ThornCollision();

     if (gameOver) return;

     // Update timer
     updateLevel5Timer();

     if (gameOver) return;

     // Check exit
     if (isColliding(player, finish)) {

         checkLevel5Exit();

     }

 };


 // 5. LEVEL 5 VICTORY AND FAILURE MESSAGES

 endGame = function (won, reason = "") {

     level5OriginalEndGame(won, reason);

     if (currentLevel !== 5) return;

     if (won) {

         victoryPopup.querySelector("h2").textContent =
             "FLOWER GARDEN COMPLETED!";

         victoryPopup.querySelector(".congratulations").textContent =
             "You are a Flower Garden Champion, Mia!";

         victoryPopup.querySelector(".victory-description").textContent =
             "You collected all three magical flowers and safely crossed the Enchanted Flower Garden. Wonderful work!";

         continueButton.textContent =
             "LEVEL 5 COMPLETED!";

     } else if (reason === "thorn") {

         message.textContent =
             "Mia touched a thorn patch! Press Restart to try again.";

     }

 };


 // 6. MOVE FROM LEVEL 4 TO LEVEL 5

 continueButton.addEventListener("click", function (event) {

     if (currentLevel === 4) {

         event.preventDefault();
         event.stopImmediatePropagation();

         startLevel5();

     }

 }, true);


 // ======================================================
 // END OF LEVEL 5 INTEGRATION
 // ======================================================
