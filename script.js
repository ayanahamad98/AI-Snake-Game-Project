const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let snake, direction, food, score, aiMode;

function startGame(isAI) {
    snake = [{x: 200, y: 200}];
    direction = "RIGHT";
    food = randomFood();
    score = 0;
    aiMode = isAI;
    document.getElementById("score").innerText = score;

    if (window.gameLoop) clearInterval(window.gameLoop);
    window.gameLoop = setInterval(update, 100);
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * 20) * 20,
        y: Math.floor(Math.random() * 20) * 20
    };
}

function update() {
    if (aiMode) autoMove();

    let head = {...snake[0]};

    if (direction === "RIGHT") head.x += 20;
    if (direction === "LEFT") head.x -= 20;
    if (direction === "UP") head.y -= 20;
    if (direction === "DOWN") head.y += 20;

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        document.getElementById("score").innerText = score;
        food = randomFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 400, 400);

    ctx.fillStyle = "lime";
    snake.forEach(s => ctx.fillRect(s.x, s.y, 20, 20));

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") direction = "UP";
    if (e.key === "ArrowDown") direction = "DOWN";
    if (e.key === "ArrowLeft") direction = "LEFT";
    if (e.key === "ArrowRight") direction = "RIGHT";
});

// Simple AI (moves toward food)
function autoMove() {
    let head = snake[0];

    if (food.x > head.x) direction = "RIGHT";
    else if (food.x < head.x) direction = "LEFT";
    else if (food.y > head.y) direction = "DOWN";
    else if (food.y < head.y) direction = "UP";
}