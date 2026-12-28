(function () {
    "use strict";

    const canvas = document.getElementById("campusGame");
    const destinationSelect = document.getElementById("gameDestination");
    const startButton = document.getElementById("startCampusGame");
    const resetButton = document.getElementById("resetCampusGame");
    const status = document.getElementById("gameStatus");

    if (canvas && destinationSelect && startButton && resetButton && status) {
        const context = canvas.getContext("2d");
        const destinations = {
            library: { name: "Central Library", x: 170, y: 105 },
            canteen: { name: "Nandini Cafe", x: 730, y: 325 },
            lab: { name: "Computer Lab", x: 710, y: 105 },
            auditorium: { name: "Auditorium", x: 390, y: 330 }
        };
        const startPosition = { x: 480, y: 235 };
        let player = { x: startPosition.x, y: startPosition.y };
        let activeDestination = null;
        let gameRunning = false;
        const stepSize = 18;

        function roundedRect(ctx, x, y, width, height, radius) {
            ctx.beginPath();
            ctx.roundRect(x, y, width, height, radius);
        }

        function drawGame() {
            context.clearRect(0, 0, canvas.width, canvas.height);

            context.fillStyle = "#dfecc5";
            context.fillRect(0, 0, canvas.width, canvas.height);

            context.fillStyle = "#b7d6a0";
            context.beginPath();
            context.arc(480, 230, 150, 0, Math.PI * 2);
            context.fill();

            context.strokeStyle = "#fff9ed";
            context.lineWidth = 26;
            context.lineCap = "round";
            context.beginPath();
            context.moveTo(70, 230);
            context.bezierCurveTo(240, 230, 280, 230, 480, 230);
            context.bezierCurveTo(650, 230, 700, 230, 890, 230);
            context.stroke();
            context.lineWidth = 3;
            context.strokeStyle = "rgba(60,72,54,.18)";
            context.beginPath();
            context.moveTo(70, 230);
            context.bezierCurveTo(240, 230, 280, 230, 480, 230);
            context.bezierCurveTo(650, 230, 700, 230, 890, 230);
            context.stroke();

            context.setLineDash([7, 9]);
            context.beginPath();
            context.moveTo(480, 45);
            context.lineTo(480, 420);
            context.stroke();
            context.setLineDash([]);

            context.fillStyle = "rgba(116,100,168,.3)";
            for (let stripe = 0; stripe < 5; stripe++) {
                context.fillRect(448 + stripe * 14, 214, 8, 32);
            }

            [
                { x: 255, y: 188 },
                { x: 685, y: 255 }
            ].forEach(bench => {
                context.fillStyle = "#7d513e";
                roundedRect(context, bench.x, bench.y, 32, 8, 3);
                context.fill();
                context.fillStyle = "#d6aa6a";
                roundedRect(context, bench.x, bench.y - 4, 32, 6, 3);
                context.fill();
            });

            const buildings = [
                { x: 90, y: 55, w: 180, h: 115, color: "#7464a8", label: "LIBRARY" },
                { x: 650, y: 55, w: 180, h: 115, color: "#c56f7d", label: "LAB" },
                { x: 650, y: 295, w: 180, h: 115, color: "#e39a62", label: "CAFE" },
                { x: 315, y: 300, w: 155, h: 110, color: "#756da3", label: "AUDITORIUM" }
            ];

            buildings.forEach(building => {
                context.fillStyle = "rgba(32,27,56,.12)";
                roundedRect(context, building.x + 8, building.y + 9, building.w, building.h, 12);
                context.fill();
                context.fillStyle = building.color;
                roundedRect(context, building.x, building.y, building.w, building.h, 12);
                context.fill();
                context.fillStyle = "#fffdf6";
                context.font = "800 16px Arial";
                context.textAlign = "center";
                context.fillText(building.label, building.x + building.w / 2, building.y + building.h / 2 + 5);
            });

            if (activeDestination) {
                context.strokeStyle = "#c9ff57";
                context.lineWidth = 7;
                context.beginPath();
                context.arc(activeDestination.x, activeDestination.y, 30, 0, Math.PI * 2);
                context.stroke();
            }

            context.save();
            context.translate(player.x, player.y);
            context.fillStyle = "#201b38";
            context.beginPath();
            context.arc(0, -12, 12, 0, Math.PI * 2);
            context.fill();
            context.fillStyle = "#c9ff57";
            context.beginPath();
            context.moveTo(-16, 0);
            context.lineTo(16, 0);
            context.lineTo(11, 24);
            context.lineTo(-11, 24);
            context.closePath();
            context.fill();
            context.font = "22px Arial";
            context.textAlign = "center";
            context.fillText("🎒", 0, 2);
            context.restore();
        }

        function distance(a, b) {
            return Math.hypot(a.x - b.x, a.y - b.y);
        }

        function movePlayer(direction) {
            if (!gameRunning) return;

            const movement = {
                up: [0, -stepSize],
                down: [0, stepSize],
                left: [-stepSize, 0],
                right: [stepSize, 0]
            }[direction];
            if (!movement) return;

            player.x = Math.max(24, Math.min(canvas.width - 24, player.x + movement[0]));
            player.y = Math.max(24, Math.min(canvas.height - 24, player.y + movement[1]));

            if (distance(player, activeDestination) < 38) {
                gameRunning = false;
                status.textContent = "Destination reached: " + activeDestination.name + "! Great walk.";
            } else {
                status.textContent = "Walking to " + activeDestination.name + "...";
            }
            drawGame();
        }

        function startGame() {
            const key = destinationSelect.value;
            if (!destinations[key]) {
                status.textContent = "Please choose a game destination first.";
                destinationSelect.focus();
                return;
            }

            activeDestination = destinations[key];
            gameRunning = true;
            player = { x: startPosition.x, y: startPosition.y };
            status.textContent = "Reach " + activeDestination.name + " using the arrow keys or controls.";
            drawGame();
            canvas.focus();
        }

        function resetGame() {
            gameRunning = false;
            activeDestination = null;
            player = { x: startPosition.x, y: startPosition.y };
            destinationSelect.value = "";
            status.textContent = "Choose a game destination, then start your campus walk.";
            drawGame();
        }

        startButton.addEventListener("click", startGame);
        resetButton.addEventListener("click", resetGame);
        destinationSelect.addEventListener("change", function () {
            if (destinations[this.value]) {
                status.textContent = destinations[this.value].name + " selected. Press Start Walk.";
            }
        });

        document.addEventListener("keydown", function (event) {
            if (!gameRunning) return;
            const directionByKey = {
                ArrowUp: "up",
                w: "up",
                ArrowDown: "down",
                s: "down",
                ArrowLeft: "left",
                a: "left",
                ArrowRight: "right",
                d: "right"
            };
            const direction = directionByKey[event.key];
            if (direction) {
                event.preventDefault();
                movePlayer(direction);
            }
        });

        document.querySelectorAll("[data-game-direction]").forEach(button => {
            button.addEventListener("click", () => movePlayer(button.dataset.gameDirection));
        });

        drawGame();
    }

    const coinStart = document.getElementById("coinStart");
    const coinStop = document.getElementById("coinStop");
    const coinArena = document.getElementById("coinArena");
    const coinCamera = document.getElementById("coinCamera");
    const coinPlaceholder = document.getElementById("coinPlaceholder");
    const coinOverlay = document.getElementById("coinOverlay");
    const coinTime = document.getElementById("coinTime");
    const coinScore = document.getElementById("coinScore");
    const coinStatus = document.getElementById("coinStatus");

    if (coinStart && coinStop && coinArena && coinOverlay && coinTime && coinScore && coinStatus) {
        let stream = null;
        let timeLeft = 30;
        let score = 0;
        let timerId = null;
        let coinId = null;
        let gameActive = false;

        function stopStream() {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }
            if (coinCamera) {
                coinCamera.srcObject = null;
            }
            coinArena.classList.remove("is-live");
            if (coinPlaceholder) coinPlaceholder.hidden = false;
        }

        function clearCoins() {
            coinOverlay.innerHTML = "";
        }

        function endGame() {
            gameActive = false;
            window.clearInterval(timerId);
            window.clearInterval(coinId);
            clearCoins();
            coinStart.disabled = false;
            coinStart.textContent = "Play Again";
            coinStop.hidden = true;
            coinStatus.textContent = "Time's up! You collected " + score + " coin" + (score === 1 ? "" : "s") + ".";
        }

        function collectCoin(event) {
            if (!gameActive) return;
            event.preventDefault();
            const coin = event.currentTarget;
            if (coin.classList.contains("is-collected")) return;
            coin.classList.add("is-collected");
            score += coin.classList.contains("is-bonus") ? 3 : 1;
            coinScore.textContent = String(score);
            window.setTimeout(() => coin.remove(), 300);
        }

        function spawnCoin() {
            if (!gameActive) return;
            const coin = document.createElement("button");
            coin.type = "button";
            coin.className = "ar-coin";
            if (Math.random() < 0.2) {
                coin.classList.add("is-bonus");
            }
            coin.setAttribute("aria-label", "Collect coin");
            coin.textContent = coin.classList.contains("is-bonus") ? "★" : "●";
            coin.style.left = (8 + Math.random() * 84) + "%";
            coin.style.top = (12 + Math.random() * 72) + "%";
            coin.addEventListener("click", collectCoin);
            coinOverlay.appendChild(coin);

            window.setTimeout(() => {
                if (coin.parentElement && !coin.classList.contains("is-collected")) {
                    coin.remove();
                }
            }, 2200);
        }

        async function startGame() {
            if (gameActive) return;
            score = 0;
            timeLeft = 30;
            coinScore.textContent = "0";
            coinTime.textContent = "30s";
            clearCoins();
            coinStart.disabled = true;
            coinStop.hidden = false;
            gameActive = true;

            if (window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                coinStatus.textContent = "Requesting camera access...";
                try {
                    stream = await navigator.mediaDevices.getUserMedia({
                        video: { facingMode: { ideal: "environment" } },
                        audio: false
                    });
                    if (coinCamera) {
                        coinCamera.srcObject = stream;
                        await coinCamera.play();
                    }
                    coinArena.classList.add("is-live");
                    if (coinPlaceholder) coinPlaceholder.hidden = true;
                    coinStatus.textContent = "Camera ready. Tap the coins!";
                } catch (error) {
                    stopStream();
                    coinStatus.textContent = "Camera unavailable. Coin hunt is still playable without it.";
                }
            } else {
                coinStatus.textContent = "Camera unavailable here. Coin hunt is playable without it.";
            }

            spawnCoin();
            coinId = window.setInterval(spawnCoin, 650);
            timerId = window.setInterval(() => {
                timeLeft -= 1;
                coinTime.textContent = timeLeft + "s";
                if (timeLeft <= 0) endGame();
            }, 1000);
        }

        coinStart.addEventListener("click", startGame);
        coinStop.addEventListener("click", function () {
            if (gameActive) endGame();
            stopStream();
        });
    }
})();
