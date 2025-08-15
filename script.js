class WhackAMoleGame {
    constructor() {
        this.score = 0;
        this.level = 1;
        this.coins = 0;
        this.gameActive = false;
        this.gameSpeed = 1500;
        this.gameInterval = null;
        this.currentSkin = 'mouse';

        // Audio settings
        this.audioContext = null;
        this.masterVolume = 0.5;
        this.hitSoundType = 'beep';
        this.backgroundMusic = 'none';
        this.backgroundMusicGain = null;
        this.backgroundOscillator = null;

        // Game settings
        this.startLevel = 1;
        this.gameSpeedMultiplier = 1;

        this.skins = {
            mouse: { 
                emoji: '🐭', 
                name: 'Chuột', 
                owned: true,
                price: 0,
                sound: { freq: 800, duration: 0.1 }
            },
            cat: { 
                emoji: '🐱', 
                name: 'Mèo', 
                owned: false, 
                price: 50,
                sound: { freq: 400, duration: 0.3 }
            },
            dog: { 
                emoji: '🐶', 
                name: 'Chó', 
                owned: false, 
                price: 100,
                sound: { freq: 200, duration: 0.4 }
            },
            rabbit: { 
                emoji: '🐰', 
                name: 'Thỏ', 
                owned: false, 
                price: 150,
                sound: { freq: 600, duration: 0.2 }
            },
            bear: { 
                emoji: '🐻', 
                name: 'Gấu', 
                owned: false, 
                price: 200,
                sound: { freq: 150, duration: 0.5 }
            },
            panda: { 
                emoji: '🐼', 
                name: 'Gấu trúc', 
                owned: false, 
                price: 300,
                sound: { freq: 300, duration: 0.3 }
            },
            frog: { 
                emoji: '🐸', 
                name: 'Ếch', 
                owned: false, 
                price: 250,
                sound: { freq: 500, duration: 0.3 }
            },
            tiger: { 
                emoji: '🐅', 
                name: 'Hổ', 
                owned: false, 
                price: 400,
                sound: { freq: 180, duration: 0.6 }
            },
            lion: { 
                emoji: '🦁', 
                name: 'Sư tử', 
                owned: false, 
                price: 450,
                sound: { freq: 120, duration: 0.7 }
            },
            wolf: { 
                emoji: '🐺', 
                name: 'Sói', 
                owned: false, 
                price: 380,
                sound: { freq: 160, duration: 0.5 }
            },
            fox: { 
                emoji: '🦊', 
                name: 'Cáo', 
                owned: false, 
                price: 320,
                sound: { freq: 350, duration: 0.4 }
            },
            pig: { 
                emoji: '🐷', 
                name: 'Heo', 
                owned: false, 
                price: 180,
                sound: { freq: 250, duration: 0.4 }
            },
            monkey: { 
                emoji: '🐒', 
                name: 'Khỉ', 
                owned: false, 
                price: 280,
                sound: { freq: 450, duration: 0.3 }
            },
            elephant: { 
                emoji: '🐘', 
                name: 'Voi', 
                owned: false, 
                price: 600,
                sound: { freq: 80, duration: 0.8 }
            },
            shark: { 
                emoji: '🦈', 
                name: 'Cá mập', 
                owned: false, 
                price: 550,
                sound: { freq: 90, duration: 0.6 }
            },
            octopus: { 
                emoji: '🐙', 
                name: 'Bạch tuộc', 
                owned: false, 
                price: 480,
                sound: { freq: 220, duration: 0.5 }
            },
            dragon: { 
                emoji: '🐉', 
                name: 'Rồng', 
                owned: false, 
                price: 800,
                sound: { freq: 70, duration: 0.9 }
            },
            unicorn: { 
                emoji: '🦄', 
                name: 'Kỳ lân', 
                owned: false, 
                price: 900,
                sound: { freq: 1200, duration: 0.4 }
            },
            phoenix: { 
                emoji: '🔥🦅', 
                name: 'Phượng hoàng', 
                owned: false, 
                price: 1200,
                sound: { freq: 800, duration: 0.6 }
            },
            alien: { 
                emoji: '👽', 
                name: 'Người ngoài hành tinh', 
                owned: false, 
                price: 1500,
                sound: { freq: 1500, duration: 0.2 }
            },
            robot: { 
                emoji: '🤖', 
                name: 'Robot', 
                owned: false, 
                price: 1800,
                sound: { freq: 2000, duration: 0.3 }
            }
        };

        // Audio settings - add animal sounds toggle
        this.animalSoundsEnabled = false;

        // Power-ups
        this.powerUps = {
            doubleScore: { name: 'Điểm x2', price: 100, duration: 30000, owned: false, active: false },
            slowMotion: { name: 'Chậm thời gian', price: 150, duration: 20000, owned: false, active: false },
            autoHit: { name: 'Tự động đập', price: 200, duration: 15000, owned: false, active: false },
            multiHit: { name: 'Đa đập', price: 250, duration: 25000, owned: false, active: false },
            magnet: { name: 'Từ tính', price: 180, duration: 30000, owned: false, active: false }
        };

        // Special effects
        this.effects = {
            rainbow: { name: 'Hiệu ứng cầu vồng', price: 300, owned: false },
            explosion: { name: 'Nổ tung', price: 400, owned: false },
            lightning: { name: 'Sét đánh', price: 500, owned: false },
            fire: { name: 'Lửa cháy', price: 600, owned: false },
            ice: { name: 'Băng giá', price: 550, owned: false }
        };

        // Backgrounds
        this.backgrounds = {
            default: { name: 'Mặc định', owned: true },
            forest: { name: 'Rừng xanh', price: 200, owned: false },
            space: { name: 'Không gian', price: 350, owned: false },
            ocean: { name: 'Đại dương', price: 300, owned: false },
            volcano: { name: 'Núi lửa', price: 450, owned: false },
            candy: { name: 'Kẹo ngọt', price: 400, owned: false }
        };

        // Achievements
        this.achievements = {
            firstHit: { name: 'Lần đầu đập', desc: 'Đập lần đầu tiên', reward: 10, unlocked: false },
            speedDemon: { name: 'Ác quỷ tốc độ', desc: 'Đập 10 con trong 5 giây', reward: 50, unlocked: false },
            levelMaster: { name: 'Bậc thầy', desc: 'Đạt level 50', reward: 100, unlocked: false },
            millionaire: { name: 'Triệu phú', desc: 'Có 1000 xu', reward: 200, unlocked: false },
            perfectCombo: { name: 'Combo hoàn hảo', desc: 'Đập liên tiếp 20 con', reward: 150, unlocked: false }
        };

        this.currentBackground = 'default';
        this.currentEffect = null;
        this.combo = 0;
        this.maxCombo = 0;
        this.powerUpTimers = {};
        this.recentHits = [];

        this.animals = [];
        this.loadGame();
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }

    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.coinsElement = document.getElementById('coins');
        this.startBtn = document.getElementById('start-btn');
        this.shopBtn = document.getElementById('shop-btn');
        this.shopModal = document.getElementById('shop-modal');
        this.closeShopBtn = document.getElementById('close-shop');

        // Settings elements
        this.settingsBtn = document.getElementById('settings-btn');
        this.settingsModal = document.getElementById('settings-modal');
        this.closeSettingsBtn = document.getElementById('close-settings');
        this.masterVolumeSlider = document.getElementById('master-volume');
        this.masterVolumeValue = document.getElementById('master-volume-value');
        this.hitSoundSelect = document.getElementById('hit-sound-type');
        this.backgroundMusicSelect = document.getElementById('background-music');
        this.startLevelInput = document.getElementById('start-level');
        this.gameSpeedSelect = document.getElementById('game-speed');
        this.testSoundBtn = document.getElementById('test-sound');
        this.resetSettingsBtn = document.getElementById('reset-settings');
        this.animalSoundsCheckbox = document.getElementById('animal-sounds');

        this.holes = [];
        for (let i = 1; i <= 9; i++) {
            this.holes.push({
                element: document.querySelector(`[data-hole="${i}"]`),
                animal: document.getElementById(`animal-${i}`),
                occupied: false,
                animalTimeout: null
            });
        }
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.toggleGame());
        this.shopBtn.addEventListener('click', () => this.openShop());
        this.closeShopBtn.addEventListener('click', () => this.closeShop());

        // Settings events
        this.settingsBtn.addEventListener('click', () => this.openSettings());
        this.closeSettingsBtn.addEventListener('click', () => this.closeSettings());
        this.testSoundBtn.addEventListener('click', () => this.testHitSound());
        this.resetSettingsBtn.addEventListener('click', () => this.resetSettings());

        // Audio controls
        this.masterVolumeSlider.addEventListener('input', (e) => {
            this.masterVolume = e.target.value / 100;
            this.masterVolumeValue.textContent = e.target.value + '%';
            this.saveSettings();
        });

        this.hitSoundSelect.addEventListener('change', (e) => {
            this.hitSoundType = e.target.value;
            this.saveSettings();
        });

        this.backgroundMusicSelect.addEventListener('change', (e) => {
            this.backgroundMusic = e.target.value;
            this.updateBackgroundMusic();
            this.saveSettings();
        });

        // Game controls
        this.startLevelInput.addEventListener('change', (e) => {
            this.startLevel = parseInt(e.target.value);
            this.saveSettings();
        });

        this.gameSpeedSelect.addEventListener('change', (e) => {
            const speeds = { slow: 0.5, normal: 1, fast: 1.5, insane: 2 };
            this.gameSpeedMultiplier = speeds[e.target.value];
            this.saveSettings();
        });

        this.animalSoundsCheckbox.addEventListener('change', (e) => {
            this.animalSoundsEnabled = e.target.checked;
            this.saveSettings();
        });

        // Keyboard events for numpad and regular numbers
        document.addEventListener('keydown', (e) => {
            if (this.gameActive) {
                let holeIndex = null;

                // Map keys to hole positions (visual layout)
                // Top row: 7,8,9 -> holes 0,1,2
                // Middle row: 4,5,6 -> holes 3,4,5  
                // Bottom row: 1,2,3 -> holes 6,7,8
                const keyToHole = {
                    '7': 0, '8': 1, '9': 2,
                    '4': 3, '5': 4, '6': 5,
                    '1': 6, '2': 7, '3': 8
                };

                const numpadToHole = {
                    'Numpad7': 0, 'Numpad8': 1, 'Numpad9': 2,
                    'Numpad4': 3, 'Numpad5': 4, 'Numpad6': 5,
                    'Numpad1': 6, 'Numpad2': 7, 'Numpad3': 8
                };

                // Support both regular number keys and numpad
                if (keyToHole[e.key] !== undefined) {
                    holeIndex = keyToHole[e.key];
                } else if (numpadToHole[e.code] !== undefined) {
                    holeIndex = numpadToHole[e.code];
                }

                if (holeIndex !== null) {
                    this.hitHole(holeIndex);
                }
            }
        });

        // Click events for holes
        this.holes.forEach((hole, index) => {
            hole.element.addEventListener('click', () => {
                if (this.gameActive) {
                    this.hitHole(index);
                }
            });
        });

        // Shop events
        this.initializeShop();
        this.updateShop();
    }

    toggleGame() {
        if (this.gameActive) {
            this.stopGame();
        } else {
            this.startGame();
        }
    }

    startGame() {
        this.gameActive = true;
        this.startBtn.textContent = 'Dừng game';
        this.startBtn.style.background = 'linear-gradient(45deg, #ff4757, #c44569)';

        // Apply start level setting
        if (this.score === 0) {
            this.level = this.startLevel;
            this.updateDisplay();
        }

        this.gameSpeed = Math.max(300, (1500 - (this.level - 1) * 50) / this.gameSpeedMultiplier);
        this.initAudio();
        this.updateBackgroundMusic();
        this.spawnAnimals();
    }

    stopGame() {
        this.gameActive = false;
        this.startBtn.textContent = 'Bắt đầu game';
        this.startBtn.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a24)';

        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }

        this.holes.forEach(hole => {
            if (hole.animalTimeout) {
                clearTimeout(hole.animalTimeout);
            }
            hole.animal.classList.remove('show');
            hole.occupied = false;
        });

        this.stopBackgroundMusic();
    }

    spawnAnimals() {
        if (!this.gameActive) return;

        this.gameInterval = setInterval(() => {
            if (!this.gameActive) return;

            const availableHoles = this.holes.filter(hole => !hole.occupied);
            if (availableHoles.length === 0) return;

            const randomHole = availableHoles[Math.floor(Math.random() * availableHoles.length)];
            const holeIndex = this.holes.indexOf(randomHole);

            this.showAnimal(holeIndex);
        }, this.gameSpeed);
    }

    showAnimal(holeIndex) {
        const hole = this.holes[holeIndex];
        if (hole.occupied) return;

        hole.occupied = true;
        hole.animal.textContent = this.skins[this.currentSkin].emoji;

        // Add special movement types based on animal
        const animalTypes = {
            'dragon': 'flying',
            'unicorn': 'flying',
            'phoenix': 'flying',
            'shark': 'swimming',
            'octopus': 'swimming'
        };

        // Remove old type classes
        hole.animal.removeAttribute('data-type');
        hole.animal.classList.remove('excited');

        // Add special type if applicable
        if (animalTypes[this.currentSkin]) {
            hole.animal.setAttribute('data-type', animalTypes[this.currentSkin]);
        }

        // Add excited animation for high combo
        if (this.combo >= 10) {
            hole.animal.classList.add('excited');
        }

        hole.animal.classList.add('show');

        const showDuration = Math.max(800, 2000 - this.level * 50);

        hole.animalTimeout = setTimeout(() => {
            hole.animal.classList.remove('show', 'excited');
            hole.animal.removeAttribute('data-type');
            hole.occupied = false;
        }, showDuration);
    }

    hitHole(holeIndex) {
        const hole = this.holes[holeIndex];
        if (!hole.occupied || !hole.animal.classList.contains('show')) {
            // Miss - break combo
            this.combo = 0;
            return;
        }

        // Clear timeout
        if (hole.animalTimeout) {
            clearTimeout(hole.animalTimeout);
        }

        // Play hit sound
        this.playHitSound();

        // Hit animation with effect
        hole.animal.classList.add('hit');
        hole.animal.classList.remove('show');
        hole.occupied = false;

        // Combo system
        this.combo++;
        this.maxCombo = Math.max(this.maxCombo, this.combo);
        this.recentHits.push(Date.now());

        // Score calculation with power-ups and combo
        let baseScore = 10;
        let bonusScore = 0;

        // Combo bonus
        if (this.combo >= 5) {
            bonusScore += Math.floor(this.combo / 5) * 5;
        }

        // Double score power-up
        if (this.powerUps.doubleScore.active) {
            baseScore *= 2;
        }

        // Multi-hit power-up
        if (this.powerUps.multiHit.active) {
            baseScore *= 1.5;
            bonusScore += 5;
        }

        const totalScore = baseScore + bonusScore;
        this.score += totalScore;
        this.coins += Math.floor(totalScore / 10);

        this.updateDisplay();

        // Show score popup with combo
        let popupText = `+${totalScore}`;
        if (this.combo >= 3) {
            popupText += ` (x${this.combo})`;
        }
        this.showScorePopup(hole.element, popupText);

        // Special effects
        if (this.currentEffect) {
            this.playEffect(hole.element);
        }

        // Check achievements
        this.checkAchievements();

        // Check level up
        this.checkLevelUp();

        // Remove hit class after animation
        setTimeout(() => {
            hole.animal.classList.remove('hit');
        }, 300);

        this.saveGame();
    }

    checkLevelUp() {
        const requiredScore = this.level * 100;
        if (this.score >= requiredScore && this.level < 1000) {
            this.level++;
            this.showLevelUp();
            this.gameSpeed = Math.max(200, (1500 - (this.level - 1) * 20) / this.gameSpeedMultiplier);

            if (this.gameActive) {
                clearInterval(this.gameInterval);
                this.spawnAnimals();
            }
        }
    }

    showScorePopup(element, text) {
        const popup = document.createElement('div');
        popup.className = 'score-popup';
        popup.textContent = text;
        popup.style.left = '50%';
        popup.style.top = '10px';
        popup.style.transform = 'translateX(-50%)';

        element.style.position = 'relative';
        element.appendChild(popup);

        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
        }, 1000);
    }

    showLevelUp() {
        const levelUpDiv = document.createElement('div');
        levelUpDiv.className = 'level-up';
        levelUpDiv.textContent = `🎉 Level ${this.level}! 🎉`;
        document.body.appendChild(levelUpDiv);

        setTimeout(() => {
            document.body.removeChild(levelUpDiv);
        }, 2000);
    }

    initializeShop() {
        // Initialize all shop sections
        this.initializeSkins();
        this.initializePowerUps();
        this.initializeEffects();
        this.initializeBackgrounds();
        this.initializeAchievements();
        this.initializeShopTabs();
    }

    initializeShopTabs() {
        const tabs = document.querySelectorAll('.shop-tab');
        const sections = document.querySelectorAll('.shop-section');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and sections
                tabs.forEach(t => t.classList.remove('active'));
                sections.forEach(s => s.classList.add('hidden'));

                // Add active class to clicked tab and corresponding section
                tab.classList.add('active');
                const targetSection = document.getElementById(`${tab.dataset.tab}-section`);
                if (targetSection) {
                    targetSection.classList.remove('hidden');
                }
            });
        });
    }

    initializeSkins() {
        const skinsContainer = document.getElementById('skins-items');
        skinsContainer.innerHTML = '';

        Object.keys(this.skins).forEach(skinKey => {
            const skin = this.skins[skinKey];
            const skinItem = document.createElement('div');
            skinItem.className = 'shop-item';
            skinItem.dataset.skin = skinKey;

            skinItem.innerHTML = `
                <div class="item-preview">${skin.emoji}</div>
                <div class="item-info">
                    <div class="item-name">${skin.name}</div>
                </div>
                <div class="item-price">${skin.price || 0} xu</div>
                <button class="buy-btn"></button>
            `;

            skinsContainer.appendChild(skinItem);
        });
    }

    initializePowerUps() {
        const powerUpsContainer = document.getElementById('powerups-items');
        powerUpsContainer.innerHTML = '';

        Object.keys(this.powerUps).forEach(powerUpKey => {
            const powerUp = this.powerUps[powerUpKey];
            const powerUpItem = document.createElement('div');
            powerUpItem.className = 'shop-item';

            const icons = {
                doubleScore: '💰',
                slowMotion: '⏰',
                autoHit: '🎯',
                multiHit: '⚡',
                magnet: '🧲'
            };

            powerUpItem.innerHTML = `
                <div class="item-preview">${icons[powerUpKey] || '⚡'}</div>
                <div class="item-info">
                    <div class="item-name">${powerUp.name}</div>
                    <div class="item-desc">${powerUp.duration / 1000}s</div>
                </div>
                <div class="item-price">${powerUp.price} xu</div>
                <button class="buy-btn" onclick="game.buyPowerUp('${powerUpKey}')"></button>
                ${powerUp.owned ? `<button class="powerup-btn" onclick="game.activatePowerUp('${powerUpKey}')">Kích hoạt</button>` : ''}
            `;

            powerUpsContainer.appendChild(powerUpItem);
        });
    }

    initializeEffects() {
        const effectsContainer = document.getElementById('effects-items');
        effectsContainer.innerHTML = '';

        Object.keys(this.effects).forEach(effectKey => {
            const effect = this.effects[effectKey];
            const effectItem = document.createElement('div');
            effectItem.className = 'shop-item';

            const icons = {
                rainbow: '🌈',
                explosion: '💥',
                lightning: '⚡',
                fire: '🔥',
                ice: '❄️'
            };

            effectItem.innerHTML = `
                <div class="item-preview">${icons[effectKey] || '✨'}</div>
                <div class="item-info">
                    <div class="item-name">${effect.name}</div>
                </div>
                <div class="item-price">${effect.price} xu</div>
                <button class="buy-btn" onclick="game.buyEffect('${effectKey}')"></button>
            `;

            effectsContainer.appendChild(effectItem);
        });
    }

    initializeBackgrounds() {
        const backgroundsContainer = document.getElementById('backgrounds-items');
        backgroundsContainer.innerHTML = '';

        Object.keys(this.backgrounds).forEach(bgKey => {
            const bg = this.backgrounds[bgKey];
            const bgItem = document.createElement('div');
            bgItem.className = 'shop-item';

            const icons = {
                default: '🎨',
                forest: '🌲',
                space: '🌌',
                ocean: '🌊',
                volcano: '🌋',
                candy: '🍭'
            };

            bgItem.innerHTML = `
                <div class="item-preview">${icons[bgKey] || '🎨'}</div>
                <div class="item-info">
                    <div class="item-name">${bg.name}</div>
                </div>
                <div class="item-price">${bg.price || 0} xu</div>
                <button class="buy-btn" onclick="game.buyBackground('${bgKey}')"></button>
            `;

            backgroundsContainer.appendChild(bgItem);
        });
    }

    initializeAchievements() {
        const achievementsContainer = document.getElementById('achievements-list');
        achievementsContainer.innerHTML = '';

        Object.keys(this.achievements).forEach(achievementKey => {
            const achievement = this.achievements[achievementKey];
            const achievementItem = document.createElement('div');
            achievementItem.className = `achievement-item ${achievement.unlocked ? 'unlocked' : ''}`;

            achievementItem.innerHTML = `
                <div class="achievement-icon">🏆</div>
                <div class="achievement-info">
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-desc">${achievement.desc}</div>
                </div>
                <div class="achievement-reward">+${achievement.reward} xu</div>
            `;

            achievementsContainer.appendChild(achievementItem);
        });
    }

    buyPowerUp(powerUpKey) {
        const powerUp = this.powerUps[powerUpKey];
        if (this.coins >= powerUp.price && !powerUp.owned) {
            this.coins -= powerUp.price;
            powerUp.owned = true;
            this.updateDisplay();
            this.initializePowerUps(); // Refresh power-ups display
            this.saveGame();
            this.showNotification(`✅ Đã mua ${powerUp.name}!`);
        }
    }

    buyEffect(effectKey) {
        const effect = this.effects[effectKey];
        if (this.coins >= effect.price && !effect.owned) {
            this.coins -= effect.price;
            effect.owned = true;
            this.currentEffect = effectKey;
            this.updateDisplay();
            this.initializeEffects(); // Refresh effects display
            this.saveGame();
            this.showNotification(`✅ Đã mua hiệu ứng ${effect.name}!`);
        }
    }

    buyBackground(backgroundKey) {
        const bg = this.backgrounds[backgroundKey];
        if (this.coins >= (bg.price || 0) && !bg.owned) {
            this.coins -= (bg.price || 0);
            bg.owned = true;
            this.changeBackground(backgroundKey);
            this.updateDisplay();
            this.initializeBackgrounds(); // Refresh backgrounds display
            this.saveGame();
            this.showNotification(`✅ Đã mua nền ${bg.name}!`);
        }
    }

    openShop() {
        this.shopModal.classList.add('show');
        this.updateShop();
    }

    closeShop() {
        this.shopModal.classList.remove('show');
    }

    updateShop() {
        // Update skin items
        const skinItems = document.querySelectorAll('.shop-item[data-skin]');
        skinItems.forEach(item => {
            const skinKey = item.dataset.skin;
            if (!skinKey || !this.skins[skinKey]) return;

            const skin = this.skins[skinKey];
            const buyBtn = item.querySelector('.buy-btn');

            if (skin.owned) {
                buyBtn.textContent = skinKey === this.currentSkin ? 'Đang dùng' : 'Sử dụng';
                buyBtn.className = 'buy-btn owned';
                buyBtn.disabled = false;
                buyBtn.onclick = () => {
                    if (skinKey !== this.currentSkin) {
                        this.currentSkin = skinKey;
                        this.updateShop();
                        this.saveGame();
                        this.showNotification(`✅ Đã chọn skin ${skin.name}!`);
                    }
                };
            } else {
                buyBtn.textContent = `Mua (${skin.price} xu)`;
                buyBtn.className = 'buy-btn';
                buyBtn.disabled = this.coins < skin.price;
                buyBtn.onclick = () => this.buySkin(skinKey);
            }
        });

        // Update other shop sections
        this.updatePowerUpButtons();
        this.updateEffectButtons();
        this.updateBackgroundButtons();
    }

    updatePowerUpButtons() {
        const powerUpItems = document.querySelectorAll('#powerups-items .shop-item');
        const powerUpKeys = Object.keys(this.powerUps);

        powerUpItems.forEach((item, index) => {
            if (index >= powerUpKeys.length) return;

            const powerUpKey = powerUpKeys[index];
            const powerUp = this.powerUps[powerUpKey];
            const buyBtn = item.querySelector('.buy-btn');

            if (powerUp.owned) {
                buyBtn.textContent = 'Đã sở hữu';
                buyBtn.className = 'buy-btn owned';
                buyBtn.disabled = true;
            } else {
                buyBtn.textContent = `Mua (${powerUp.price} xu)`;
                buyBtn.className = 'buy-btn';
                buyBtn.disabled = this.coins < powerUp.price;
            }
        });
    }

    updateEffectButtons() {
        const effectItems = document.querySelectorAll('#effects-items .shop-item');
        const effectKeys = Object.keys(this.effects);

        effectItems.forEach((item, index) => {
            if (index >= effectKeys.length) return;

            const effectKey = effectKeys[index];
            const effect = this.effects[effectKey];
            const buyBtn = item.querySelector('.buy-btn');

            if (effect.owned) {
                buyBtn.textContent = effectKey === this.currentEffect ? 'Đang dùng' : 'Sử dụng';
                buyBtn.className = 'buy-btn owned';
                buyBtn.disabled = false;
                buyBtn.onclick = () => {
                    this.currentEffect = effectKey;
                    this.updateShop();
                    this.saveGame();
                    this.showNotification(`✅ Đã chọn hiệu ứng ${effect.name}!`);
                };
            } else {
                buyBtn.textContent = `Mua (${effect.price} xu)`;
                buyBtn.className = 'buy-btn';
                buyBtn.disabled = this.coins < effect.price;
            }
        });
    }

    updateBackgroundButtons() {
        const bgItems = document.querySelectorAll('#backgrounds-items .shop-item');
        const bgKeys = Object.keys(this.backgrounds);

        bgItems.forEach((item, index) => {
            if (index >= bgKeys.length) return;

            const bgKey = bgKeys[index];
            const bg = this.backgrounds[bgKey];
            const buyBtn = item.querySelector('.buy-btn');

            if (bg.owned) {
                buyBtn.textContent = bgKey === this.currentBackground ? 'Đang dùng' : 'Sử dụng';
                buyBtn.className = 'buy-btn owned';
                buyBtn.disabled = false;
                buyBtn.onclick = () => {
                    this.changeBackground(bgKey);
                    this.updateShop();
                    this.saveGame();
                    this.showNotification(`✅ Đã chọn nền ${bg.name}!`);
                };
            } else {
                buyBtn.textContent = `Mua (${bg.price || 0} xu)`;
                buyBtn.className = 'buy-btn';
                buyBtn.disabled = this.coins < (bg.price || 0);
            }
        });
    }

    buySkin(skinKey) {
        const skin = this.skins[skinKey];
        if (this.coins >= skin.price && !skin.owned) {
            this.coins -= skin.price;
            skin.owned = true;
            this.currentSkin = skinKey;
            this.updateDisplay();
            this.updateShop();
            this.saveGame();
        }
    }

    updateDisplay() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
        this.coinsElement.textContent = this.coins;

        // Update combo display
        const comboElement = document.getElementById('combo');
        if (comboElement) {
            comboElement.textContent = this.combo;
        }
    }

    initAudio() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playAnimalSound() {
        if (!this.audioContext || !this.animalSoundsEnabled) return;

        const skin = this.skins[this.currentSkin];
        if (!skin.sound) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Play animal-specific sound
        oscillator.frequency.setValueAtTime(skin.sound.freq, this.audioContext.currentTime);
        gainNode.gain.setValueAtTime(this.masterVolume * 0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + skin.sound.duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + skin.sound.duration);
    }

    playHitSound() {
        if (!this.audioContext) return;

        // Play animal sound if enabled
        this.playAnimalSound();

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Different sound types
        switch(this.hitSoundType) {
            case 'beep':
                oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(this.masterVolume * 0.3, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
                break;
            case 'pop':
                oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.15);
                gainNode.gain.setValueAtTime(this.masterVolume * 0.4, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
                break;
            case 'ding':
                oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime);
                oscillator.frequency.setValueAtTime(1500, this.audioContext.currentTime + 0.05);
                oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(this.masterVolume * 0.25, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
                break;
            case 'click':
                oscillator.frequency.setValueAtTime(2000, this.audioContext.currentTime);
                gainNode.gain.setValueAtTime(this.masterVolume * 0.2, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
                break;
            case 'punch':
                oscillator.frequency.setValueAtTime(150, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(this.masterVolume * 0.5, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
                break;
        }

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }

    updateBackgroundMusic() {
        this.stopBackgroundMusic();

        if (this.backgroundMusic === 'none' || !this.gameActive || !this.audioContext) return;

        this.backgroundOscillator = this.audioContext.createOscillator();
        this.backgroundMusicGain = this.audioContext.createGain();

        this.backgroundOscillator.connect(this.backgroundMusicGain);
        this.backgroundMusicGain.connect(this.audioContext.destination);

        switch(this.backgroundMusic) {
            case 'peaceful':
                this.backgroundOscillator.frequency.setValueAtTime(220, this.audioContext.currentTime);
                this.backgroundMusicGain.gain.setValueAtTime(this.masterVolume * 0.05, this.audioContext.currentTime);
                break;
            case 'upbeat':
                this.backgroundOscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
                this.backgroundMusicGain.gain.setValueAtTime(this.masterVolume * 0.08, this.audioContext.currentTime);
                break;
            case 'retro':
                this.backgroundOscillator.frequency.setValueAtTime(330, this.audioContext.currentTime);
                this.backgroundMusicGain.gain.setValueAtTime(this.masterVolume * 0.06, this.audioContext.currentTime);
                break;
        }

        this.backgroundOscillator.start();
    }

    stopBackgroundMusic() {
        if (this.backgroundOscillator) {
            this.backgroundOscillator.stop();
            this.backgroundOscillator = null;
        }
        if (this.backgroundMusicGain) {
            this.backgroundMusicGain = null;
        }
    }

    testHitSound() {
        this.initAudio();
        this.playHitSound();
    }

    openSettings() {
        this.settingsModal.classList.add('show');
        this.loadSettingsUI();
    }

    closeSettings() {
        this.settingsModal.classList.remove('show');
    }

    loadSettingsUI() {
        this.masterVolumeSlider.value = this.masterVolume * 100;
        this.masterVolumeValue.textContent = Math.round(this.masterVolume * 100) + '%';
        this.hitSoundSelect.value = this.hitSoundType;
        this.backgroundMusicSelect.value = this.backgroundMusic;
        this.startLevelInput.value = this.startLevel;
        this.animalSoundsCheckbox.checked = this.animalSoundsEnabled;

        const speedValues = { 0.5: 'slow', 1: 'normal', 1.5: 'fast', 2: 'insane' };
        this.gameSpeedSelect.value = speedValues[this.gameSpeedMultiplier] || 'normal';
    }

    resetSettings() {
        this.masterVolume = 0.5;
        this.hitSoundType = 'beep';
        this.backgroundMusic = 'none';
        this.startLevel = 1;
        this.gameSpeedMultiplier = 1;
        this.loadSettingsUI();
        this.saveSettings();
    }

    activatePowerUp(powerUpName) {
        const powerUp = this.powerUps[powerUpName];
        if (!powerUp.owned || powerUp.active) return;

        powerUp.active = true;
        this.showNotification(`🚀 ${powerUp.name} đã kích hoạt!`);

        // Clear existing timer
        if (this.powerUpTimers[powerUpName]) {
            clearTimeout(this.powerUpTimers[powerUpName]);
        }

        // Special power-up effects
        if (powerUpName === 'slowMotion') {
            this.gameSpeed *= 1.5; // Slow down spawning
        } else if (powerUpName === 'autoHit') {
            this.startAutoHit();
        }

        // Set timer to deactivate
        this.powerUpTimers[powerUpName] = setTimeout(() => {
            powerUp.active = false;
            this.showNotification(`⏰ ${powerUp.name} đã hết hiệu lực`);

            if (powerUpName === 'slowMotion') {
                this.gameSpeed /= 1.5;
            } else if (powerUpName === 'autoHit') {
                this.stopAutoHit();
            }
        }, powerUp.duration);
    }

    startAutoHit() {
        this.autoHitInterval = setInterval(() => {
            if (!this.gameActive || !this.powerUps.autoHit.active) return;

            const occupiedHoles = this.holes.filter(hole => hole.occupied);
            if (occupiedHoles.length > 0) {
                const randomHole = occupiedHoles[Math.floor(Math.random() * occupiedHoles.length)];
                const holeIndex = this.holes.indexOf(randomHole);
                this.hitHole(holeIndex);
            }
        }, 500);
    }

    stopAutoHit() {
        if (this.autoHitInterval) {
            clearInterval(this.autoHitInterval);
            this.autoHitInterval = null;
        }
    }

    playEffect(element) {
        const effectDiv = document.createElement('div');
        effectDiv.className = `effect ${this.currentEffect}`;

        switch(this.currentEffect) {
            case 'rainbow':
                effectDiv.innerHTML = '🌈';
                break;
            case 'explosion':
                effectDiv.innerHTML = '💥';
                break;
            case 'lightning':
                effectDiv.innerHTML = '⚡';
                break;
            case 'fire':
                effectDiv.innerHTML = '🔥';
                break;
            case 'ice':
                effectDiv.innerHTML = '❄️';
                break;
        }

        effectDiv.style.position = 'absolute';
        effectDiv.style.fontSize = '2em';
        effectDiv.style.pointerEvents = 'none';
        effectDiv.style.animation = 'effectPop 0.8s ease';

        element.appendChild(effectDiv);
        setTimeout(() => element.removeChild(effectDiv), 800);
    }

    showNotification(text) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = text;
        document.body.appendChild(notification);

        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    checkAchievements() {
        // First hit
        if (!this.achievements.firstHit.unlocked && this.score > 0) {
            this.unlockAchievement('firstHit');
        }

        // Speed demon - 10 hits in 5 seconds
        this.recentHits = this.recentHits.filter(time => Date.now() - time < 5000);
        if (!this.achievements.speedDemon.unlocked && this.recentHits.length >= 10) {
            this.unlockAchievement('speedDemon');
        }

        // Level master
        if (!this.achievements.levelMaster.unlocked && this.level >= 50) {
            this.unlockAchievement('levelMaster');
        }

        // Millionaire
        if (!this.achievements.millionaire.unlocked && this.coins >= 1000) {
            this.unlockAchievement('millionaire');
        }

        // Perfect combo
        if (!this.achievements.perfectCombo.unlocked && this.combo >= 20) {
            this.unlockAchievement('perfectCombo');
        }
    }

    unlockAchievement(achievementName) {
        const achievement = this.achievements[achievementName];
        achievement.unlocked = true;
        this.coins += achievement.reward;

        this.showNotification(`🏆 Thành tựu mở khóa: ${achievement.name} (+${achievement.reward} xu)`);
        this.updateDisplay();
        this.saveGame();
    }

    changeBackground(backgroundName) {
        if (!this.backgrounds[backgroundName].owned) return;

        this.currentBackground = backgroundName;
        const body = document.body;

        // Remove existing background classes
        body.className = body.className.replace(/bg-\w+/g, '');

        if (backgroundName !== 'default') {
            body.classList.add(`bg-${backgroundName}`);
        }

        this.saveGame();
    }

    saveGame() {
        const gameData = {
            score: this.score,
            level: this.level,
            coins: this.coins,
            currentSkin: this.currentSkin,
            currentBackground: this.currentBackground,
            currentEffect: this.currentEffect,
            maxCombo: this.maxCombo,
            skins: this.skins,
            powerUps: this.powerUps,
            effects: this.effects,
            backgrounds: this.backgrounds,
            achievements: this.achievements
        };
        localStorage.setItem('whackAMoleGame', JSON.stringify(gameData));
    }

    saveSettings() {
        const settingsData = {
            masterVolume: this.masterVolume,
            hitSoundType: this.hitSoundType,
            backgroundMusic: this.backgroundMusic,
            startLevel: this.startLevel,
            gameSpeedMultiplier: this.gameSpeedMultiplier,
            animalSoundsEnabled: this.animalSoundsEnabled
        };
        localStorage.setItem('whackAMoleSettings', JSON.stringify(settingsData));
    }

    loadGame() {
        const savedData = localStorage.getItem('whackAMoleGame');
        if (savedData) {
            const gameData = JSON.parse(savedData);
            this.score = gameData.score || 0;
            this.level = gameData.level || 1;
            this.coins = gameData.coins || 0;
            this.currentSkin = gameData.currentSkin || 'mouse';
            this.currentBackground = gameData.currentBackground || 'default';
            this.currentEffect = gameData.currentEffect || null;
            this.maxCombo = gameData.maxCombo || 0;

            if (gameData.skins) {
                Object.keys(gameData.skins).forEach(key => {
                    if (this.skins[key] && gameData.skins[key].owned) {
                        this.skins[key].owned = true;
                    }
                });
            }

            if (gameData.powerUps) {
                Object.keys(gameData.powerUps).forEach(key => {
                    if (this.powerUps[key] && gameData.powerUps[key].owned) {
                        this.powerUps[key].owned = true;
                    }
                });
            }

            if (gameData.effects) {
                Object.keys(gameData.effects).forEach(key => {
                    if (this.effects[key] && gameData.effects[key].owned) {
                        this.effects[key].owned = true;
                    }
                });
            }

            if (gameData.backgrounds) {
                Object.keys(gameData.backgrounds).forEach(key => {
                    if (this.backgrounds[key] && gameData.backgrounds[key].owned) {
                        this.backgrounds[key].owned = true;
                    }
                });
            }

            if (gameData.achievements) {
                Object.keys(gameData.achievements).forEach(key => {
                    if (this.achievements[key] && gameData.achievements[key].unlocked) {
                        this.achievements[key].unlocked = true;
                    }
                });
            }
        }

        // Load settings
        const savedSettings = localStorage.getItem('whackAMoleSettings');
        if (savedSettings) {
            const settingsData = JSON.parse(savedSettings);
            this.masterVolume = settingsData.masterVolume || 0.5;
            this.hitSoundType = settingsData.hitSoundType || 'beep';
            this.backgroundMusic = settingsData.backgroundMusic || 'none';
            this.startLevel = settingsData.startLevel || 1;
            this.gameSpeedMultiplier = settingsData.gameSpeedMultiplier || 1;
            this.animalSoundsEnabled = settingsData.animalSoundsEnabled || false;
        }
    }
}

// Initialize game when DOM is loaded
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new WhackAMoleGame();
});