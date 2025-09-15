let score = 0;
        let points = 0;
        let lives = 3;
        let timeLeft = 30;
        let gameInterval;
        let objectInterval;
        let isGameRunning = false;
        
        const scoreElement = document.getElementById('score');
        const pointsElement = document.getElementById('points');
        const livesElement = document.getElementById('lives');
        const timeElement = document.getElementById('time');
        const gameOverElement = document.getElementById('gameOver');
        const finalScoreElement = document.getElementById('finalScore');
        const gameContainer = document.querySelector('.game-container');
        const hearts = document.querySelectorAll('.heart');
        
        // Inicializar el juego
        function initGame() {
            scoreElement.textContent = score;
            pointsElement.textContent = points;
            livesElement.textContent = lives;
            timeElement.textContent = timeLeft;
            
            // Restaurar corazones
            hearts.forEach((heart, index) => {
                heart.style.visibility = index < lives ? 'visible' : 'hidden';
            });
        }
        
        function startGame() {
            if (isGameRunning) return;
            
            gameOverElement.style.display = 'none';
            isGameRunning = true;
            
            // Iniciar temporizador
            gameInterval = setInterval(() => {
                timeLeft--;
                timeElement.textContent = timeLeft;
                
                if (timeLeft <= 0) {
                    endGame();
                }
            }, 1000);
            
            // Crear objetos periódicamente
            objectInterval = setInterval(createObject, 1000);
            
            // Crear algunos objetos iniciales
            for (let i = 0; i < 3; i++) {
                createObject();
            }
        }
        
        function pauseGame() {
            if (!isGameRunning) return;
            
            if (gameInterval) {
                clearInterval(gameInterval);
                gameInterval = null;
            }
            
            if (objectInterval) {
                clearInterval(objectInterval);
                objectInterval = null;
            }
            
            isGameRunning = false;
        }
        
        function resetGame() {
            // Detener el juego
            pauseGame();
            
            // Reiniciar variables
            score = 0;
            points = 0;
            lives = 3;
            timeLeft = 30;
            
            // Actualizar UI
            initGame();
            
            // Limpiar objetos existentes
            const objects = document.querySelectorAll('.object');
            objects.forEach(object => object.remove());
            
            gameOverElement.style.display = 'none';
        }
        
        function createObject() {
            if (!isGameRunning) return;
            
            const object = document.createElement('div');
            object.classList.add('object');
            
            // Tamaño aleatorio
            const size = Math.floor(Math.random() * 40) + 30;
            object.style.width = `${size}px`;
            object.style.height = `${size}px`;
            
            // Posición aleatoria
            const maxX = gameContainer.offsetWidth - size;
            const maxY = gameContainer.offsetHeight - size;
            const x = Math.floor(Math.random() * maxX);
            const y = Math.floor(Math.random() * maxY);
            object.style.left = `${x}px`;
            object.style.top = `${y}px`;
            
            // Color aleatorio
            const colors = ['#FF5252', '#FF4081', '#E040FB', '#7C4DFF', '#536DFE', '#448AFF', '#40C4FF', '#18FFFF', '#64FFDA', '#69F0AE'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            object.style.backgroundColor = randomColor;
            
            // Determinar si es un objeto especial (20% de probabilidad)
            const isSpecial = Math.random() < 0.2;
            if (isSpecial) {
                object.classList.add('special');
                object.style.boxShadow = '0 0 15px #FFD700, 0 0 20px #FFD700';
            }
            
            // Evento al hacer clic
            object.addEventListener('click', () => {
                if (!isGameRunning) return;
                
                // Eliminar el objeto
                object.remove();
                
                // Actualizar puntuación
                if (isSpecial) {
                    score += 20;
                    points += 20;
                } else {
                    score += 10;
                    points += 10;
                }
                
                scoreElement.textContent = score;
                pointsElement.textContent = points;
            });
            
            gameContainer.appendChild(object);
            
            // Eliminar el objeto después de un tiempo si no se atrapa
            setTimeout(() => {
                if (object.parentNode) {
                    object.remove();
                    
                    // Si el objeto no era especial y el juego está en ejecución, perder una vida
                    if (!object.classList.contains('special') && isGameRunning) {
                        loseLife();
                    }
                }
            }, 2000);
        }
        
        function loseLife() {
            if (lives <= 0) return;
            
            lives--;
            livesElement.textContent = lives;
            
            // Actualizar corazones
            if (lives >= 0) {
                hearts[lives].style.visibility = 'hidden';
            }
            
            // Comprobar si el juego ha terminado
            if (lives <= 0) {
                endGame();
            }
        }
        
        function endGame() {
            isGameRunning = false;
            clearInterval(gameInterval);
            clearInterval(objectInterval);
            
            finalScoreElement.textContent = score;
            gameOverElement.style.display = 'flex';
            
            // Limpiar objetos restantes
            const objects = document.querySelectorAll('.object');
            objects.forEach(object => object.remove());
        }
        
        // Inicializar el juego al cargar
        initGame();