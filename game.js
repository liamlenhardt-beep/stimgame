// BRAINROT CLICKER - MAXIMUM STIMULATION EDITION

let rot = 0;
let sps = 0;
let clickPower = 1;
let comboCount = 0;
let lastClickTime = 0;
let cheatMultiplier = 1; // 5x when code 67 is entered
const GOAL = 100000; // Goal to reach tranquility

const $ = id => document.getElementById(id);
const dvdLayer = $('dvd-layer');
const contentLayer = $('content-layer');
const tickerContent = $('ticker-content');
const clickBtn = $('click-btn');
const amountEl = $('amount');
const spsEl = $('sps-num');
const upgradeRow = $('upgrade-row');
const shopBtn = $('shop-btn');
const shopPanel = $('shop-panel');
const shopItems = $('shop-items');
const codeInput = $('code-input');
const codeStatus = $('code-status');
const multiplierDisplay = $('multiplier-display');
const endingScreen = $('ending-screen');
const restartBtn = $('restart-btn');

// DVDs
let dvds = [];
let dvdPower = 1;

// MEME IMAGES
const memeImages = {
    pigman: 'pigman.png',
    killerbean: 'killerbean.png',
    thinker: 'thinker.png',
    ohiorizzler: 'ohiorizzler.png',
    speed: 'speed.png',
    island: 'island.png',
    diddy: 'diddy.png',
    epstein: 'epstein.png',
    kid67: 'kid67.png',
    // NEW MEMES
    gyat: 'gyat.png',
    lebron: 'lebron.png',
    soyboy: 'soyboy.png',
    thinkerkid: 'thinkerkid.png',
    plankton: 'plankton.png',
    redhair: 'redhair.png',
    zhdun: 'zhdun.png',
    tongue: 'tongue.png',
    fanum: 'fanum.png',
    ref: 'ref.png',
    lowtiergod: 'lowtiergod.png',
    shrek: 'shrek.png',
    willsmith: 'willsmith.png'
};

// SOUND EFFECTS (URLs) - MAXIMUM VARIETY
const sounds = {
    boom: 'https://www.myinstants.com/media/sounds/vine-boom.mp3',
    bruh: 'https://www.myinstants.com/media/sounds/movie_1.mp3',
    oof: 'https://www.myinstants.com/media/sounds/roblox-death-sound_1.mp3',
    fart: 'https://www.myinstants.com/media/sounds/fart-with-extra-reverb.mp3',
    airhorn: 'https://www.myinstants.com/media/sounds/airhorn_1.mp3',
    emotional: 'https://www.myinstants.com/media/sounds/emotional-damage-meme.mp3',
    taco: 'https://www.myinstants.com/media/sounds/taco-bell-bong-sfx.mp3',
    what: 'https://www.myinstants.com/media/sounds/what-the-hell-is-even-that.mp3',
    slap: 'https://www.myinstants.com/media/sounds/will-smith-slap_y7hIT4L.mp3',
    gyat: 'https://www.myinstants.com/media/sounds/gyatt.mp3',
    suiii: 'https://www.myinstants.com/media/sounds/suiii.mp3',
    bonk: 'https://www.myinstants.com/media/sounds/bonk.mp3',
    laugh: 'https://www.myinstants.com/media/sounds/laughing-in-the-distance.mp3',
    sheesh: 'https://www.myinstants.com/media/sounds/sheesh.mp3',
    nope: 'https://www.myinstants.com/media/sounds/nope-sound-effect.mp3',
    huh: 'https://www.myinstants.com/media/sounds/huh.mp3',
    wow: 'https://www.myinstants.com/media/sounds/wow-eddy-wally.mp3',
    // MORE FUNNY SOUNDS
    rizz: 'https://www.myinstants.com/media/sounds/rizz-sound-effect.mp3',
    amogus: 'https://www.myinstants.com/media/sounds/among-us-role-reveal-sound.mp3',
    sus: 'https://www.myinstants.com/media/sounds/among-us-roundstart.mp3',
    metal: 'https://www.myinstants.com/media/sounds/metal-pipe-falling-sound-effect.mp3',
    noti: 'https://www.myinstants.com/media/sounds/discord-notification.mp3',
    ping: 'https://www.myinstants.com/media/sounds/discord-ping.mp3',
    tiktok: 'https://www.myinstants.com/media/sounds/oh-no-no-no-no-no.mp3',
    mmm: 'https://www.myinstants.com/media/sounds/mmm.mp3',
    boing: 'https://www.myinstants.com/media/sounds/boing-sound-effect.mp3',
    yeet: 'https://www.myinstants.com/media/sounds/yeet.mp3',
    goofy: 'https://www.myinstants.com/media/sounds/goofy-ahh-sound-effect-hd.mp3',
    skull: 'https://www.myinstants.com/media/sounds/skull-emoji-meme.mp3',
    wet: 'https://www.myinstants.com/media/sounds/wet-fart.mp3',
    windows: 'https://www.myinstants.com/media/sounds/erro.mp3',
    xbox: 'https://www.myinstants.com/media/sounds/xbox-360-achievement.mp3',
    dramatic: 'https://www.myinstants.com/media/sounds/dun-dun-dun-sound-effect.mp3',
    honk: 'https://www.myinstants.com/media/sounds/clown-horn.mp3',
    wrong: 'https://www.myinstants.com/media/sounds/wrong-answer-sound-effect.mp3',
    ding: 'https://www.myinstants.com/media/sounds/ding-sound-effect.mp3',
};

// BOUNCING MEMES - Array of bouncing images like DVDs
let bouncingMemes = [];

function spawnBouncingMeme(imgKey) {
    const src = memeImages[imgKey] || imgKey;
    const meme = document.createElement('img');
    meme.src = src;
    meme.className = 'bouncing-meme';
    
    const size = 80 + Math.random() * 60;
    meme.style.width = size + 'px';
    
    const state = {
        el: meme,
        key: imgKey,
        x: 50 + Math.random() * (window.innerWidth - 150),
        y: 60 + Math.random() * (window.innerHeight - 180),
        vx: (2 + Math.random() * 3) * (Math.random() < 0.5 ? 1 : -1),
        vy: (2 + Math.random() * 3) * (Math.random() < 0.5 ? 1 : -1),
        size: size
    };
    
    meme.style.left = state.x + 'px';
    meme.style.top = state.y + 'px';
    contentLayer.appendChild(meme);
    bouncingMemes.push(state);
    
    // Sound on spawn
    const spawnSounds = ['boom', 'sheesh', 'wow', 'huh'];
    playSound(spawnSounds[Math.floor(Math.random() * spawnSounds.length)]);
}

function updateBouncingMemes() {
    const bounceSounds = ['boom', 'bonk', 'slap', 'oof', 'bruh', 'sheesh', 'gyat', 'huh', 'wow', 'laugh', 
                          'rizz', 'amogus', 'sus', 'metal', 'noti', 'ping', 'tiktok', 'mmm', 'boing', 
                          'yeet', 'goofy', 'skull', 'wet', 'windows', 'xbox', 'dramatic', 'honk', 'wrong', 'ding'];
    
    bouncingMemes.forEach(m => {
        m.x += m.vx;
        m.y += m.vy;
        
        let bounce = false;
        
        // Bounce off walls
        if (m.x <= 0 || m.x >= window.innerWidth - m.size) {
            m.vx *= -1;
            m.x = Math.max(0, Math.min(m.x, window.innerWidth - m.size));
            bounce = true;
        }
        if (m.y <= 35 || m.y >= window.innerHeight - m.size) {
            m.vy *= -1;
            m.y = Math.max(35, Math.min(m.y, window.innerHeight - m.size));
            bounce = true;
        }
        
        if (bounce) {
            // Random funny sound from ALL sounds
            playSound(bounceSounds[Math.floor(Math.random() * bounceSounds.length)]);
            
            // CRAZY VISUAL EFFECTS - random each bounce
            const effectType = Math.floor(Math.random() * 8);
            switch(effectType) {
                case 0: // Big pop and spin
                    m.el.style.transform = `scale(1.8) rotate(${Math.random()*360}deg)`;
                    break;
                case 1: // Flip horizontally
                    m.el.style.transform = `scaleX(-1.5) scaleY(1.5)`;
                    break;
                case 2: // Squash
                    m.el.style.transform = `scaleX(1.6) scaleY(0.6)`;
                    break;
                case 3: // Stretch
                    m.el.style.transform = `scaleX(0.6) scaleY(1.6)`;
                    break;
                case 4: // Crazy spin
                    m.el.style.transform = `scale(1.4) rotate(${Math.random()*720-360}deg)`;
                    break;
                case 5: // Bounce up big
                    m.el.style.transform = `scale(2) translateY(-20px)`;
                    break;
                case 6: // Skew crazy
                    m.el.style.transform = `scale(1.3) skew(${Math.random()*30-15}deg, ${Math.random()*30-15}deg)`;
                    break;
                case 7: // Mega scale
                    m.el.style.transform = `scale(2.5) rotate(${Math.random()*90-45}deg)`;
                    colorFlash(`hsl(${Math.random()*360}, 80%, 50%)`);
                    break;
            }
            setTimeout(() => m.el.style.transform = 'scale(1) rotate(0deg)', 200);
            
            // Add brainrot on bounce
            add(1 + Math.floor(rot / 5000));
            
            // Random visual chaos effects
            const chaosRoll = Math.random();
            if (chaosRoll < 0.25) {
                spawnEmojiExplosion(['💀','🔥','😭','🗿','😈','👀','🤯','💥'], 8);
            } else if (chaosRoll < 0.35) {
                colorFlash(`hsl(${Math.random()*360}, 90%, 60%)`);
                triggerShake(2);
            } else if (chaosRoll < 0.4) {
                // Spawn floating text at bounce location
                floatText(m.x, m.y, ['BONK!', 'POW!', 'BAM!', 'GYAT!', 'SHEESH!', 'OOF!', 'BRUH!', 'RIZZ!'][Math.floor(Math.random()*8)], 'big');
            }
        }
        
        m.el.style.left = m.x + 'px';
        m.el.style.top = m.y + 'px';
    });
}

function playSound(key) {
    try {
        const audio = new Audio(sounds[key]);
        audio.volume = 0.4;
        audio.play().catch(()=>{});
    } catch(e) {}
}

// Brainrot headlines
const headlines = [
    "DIDDY PARTY ENDS WITH BABY OIL SHORTAGE • FBI INVESTIGATING",
    "EPSTEIN CLIENT LIST LEAKED: EVERYONE YOU KNOW IS ON IT",
    "KILLER BEAN DECLARED NATIONAL HERO AFTER SAVING OHIO",
    "ISHOWSPEED RUNS THROUGH ANOTHER WALL, THIRD TIME THIS WEEK",
    "SIGMA MALE GRINDSET ACHIEVES SENTIENCE, STARTS PODCAST",
    "FANUM TAX NOW 67% ON ALL FOOD • MILLIONS STARVING",
    "GRIMACE SHAKE CLAIMS VICTIM #67 IN OHIO",
    "MAN SAYS 'WHAT THE SIGMA' UNIRONICALLY, DIES INSTANTLY",
    "SKIBIDI TOILET ELECTED PRESIDENT OF OHIO",
    "LOCAL RIZZLER ACHIEVES INFINITE RIZZ, WOMEN EVERYWHERE AFFECTED",
    "GEN ALPHA BANNED FROM SPEAKING AFTER BRAINROT OUTBREAK",
    "THINKER WOLF STATUE COMES TO LIFE, STARTS THINKING",
];

// BRAINROT UPGRADES
const upgrades = [
    { id: 'dvd', icon: '📀', name: 'DVD Logo', desc: 'Bouncing DVD (+1 per bounce)', cost: 10, type: 'dvd', owned: 0 },
    { id: 'autoclicker', icon: '🤖', name: 'Auto Clicker', desc: '+5 brainrot per second', cost: 25, sps: 5, type: 'auto', owned: 0 },
    { id: 'moreclick', icon: '👆', name: 'Click Power', desc: '+2 per click', cost: 50, click: 2, type: 'click', owned: 0 },
    { id: 'ohio', icon: '🌽', name: 'Ohio Rizzler', desc: 'Only in Ohio (+15/s)', cost: 100, sps: 15, type: 'ohio', owned: 0, img: 'ohiorizzler' },
    { id: 'killerbean', icon: '🫘', name: 'Killer Bean', desc: 'Bean mode (+20/s)', cost: 200, sps: 20, type: 'killerbean', owned: 0, img: 'killerbean' },
    { id: 'sigma', icon: '🐺', name: 'Sigma Thinker', desc: '2x click power', cost: 350, type: 'sigma', owned: 0, max: 3, img: 'thinker' },
    { id: 'rizz', icon: '😏', name: 'Unspoken Rizz', desc: 'Rizz aura (+25/s)', cost: 500, sps: 25, type: 'rizz', owned: 0, img: 'pigman' },
    { id: 'speed', icon: '⚡', name: 'IShowSpeed', desc: 'SEWEY! (+40/s)', cost: 750, sps: 40, type: 'speed', owned: 0, img: 'speed' },
    { id: 'fanum', icon: '🍔', name: 'Fanum Tax', desc: 'Steal +30/s', cost: 1000, sps: 30, type: 'fanum', owned: 0 },
    { id: 'grimace', icon: '🥤', name: 'Grimace Shake', desc: 'Dangerous (+50/s)', cost: 1500, sps: 50, type: 'grimace', owned: 0 },
    { id: 'diddy', icon: '🛢️', name: 'Diddy Party', desc: 'Baby oil (+100/s)', cost: 2500, sps: 100, type: 'diddy', owned: 0, max: 3, img: 'diddy' },
    { id: 'epstein', icon: '🏝️', name: 'Epstein Island', desc: 'The list (+150/s)', cost: 5000, sps: 150, type: 'epstein', owned: 0, max: 3, img: 'epstein' },
    { id: 'skibidi', icon: '🚽', name: 'Skibidi Toilet', desc: 'Toilet army (+200/s)', cost: 10000, sps: 200, type: 'skibidi', owned: 0 },
    { id: 'kid67', icon: '👑', name: '67 GOD', desc: 'MAXIMUM BRAINROT (+670/s)', cost: 67000, sps: 670, type: 'kid67', owned: 0, max: 1, img: 'kid67' },
];

// INIT
function init() {
    setupTicker();
    bindEvents();
    renderShop();
    updateUpgradeRow();
    spawnDVD();
    
    // Spawn initial bouncing memes for immediate chaos
    setTimeout(() => spawnBouncingMeme('gyat'), 500);
    setTimeout(() => spawnBouncingMeme('shrek'), 1500);
    setTimeout(() => spawnBouncingMeme('lebron'), 2500);
    
    gameLoop();
}

function setupTicker() {
    const h = [...headlines, ...headlines];
    tickerContent.innerHTML = h.map(x => `<span>${x}</span>`).join('');
}

function bindEvents() {
    clickBtn.onclick = handleClick;
    shopBtn.onclick = openShop;
    restartBtn.onclick = restartGame;
    
    // Cheat code input
    codeInput.addEventListener('input', checkCode);
    
    document.onkeydown = e => { 
        if (e.code === 'Space' && document.activeElement !== codeInput) { 
            e.preventDefault(); 
            handleClick(); 
        }
    };
}

function checkCode() {
    const code = codeInput.value.trim();
    if (code === '67') {
        cheatMultiplier = 15;
        codeInput.classList.add('active');
        codeStatus.textContent = '15X ACTIVE!';
        multiplierDisplay.textContent = '15X SPEED ENABLED';
        multiplierDisplay.classList.add('active');
        playSound('airhorn');
    } else {
        cheatMultiplier = 1;
        codeInput.classList.remove('active');
        codeStatus.textContent = '';
        multiplierDisplay.textContent = '';
        multiplierDisplay.classList.remove('active');
    }
}

function restartGame() {
    rot = 0;
    sps = 0;
    clickPower = 1;
    comboCount = 0;
    cheatMultiplier = 1;
    dvdPower = 1;
    dvds = [];
    bouncingMemes = [];
    
    upgrades.forEach(u => {
        u.owned = 0;
        // Reset costs to original
    });
    
    dvdLayer.innerHTML = '';
    contentLayer.innerHTML = '';
    document.body.className = '';
    codeInput.value = '';
    codeInput.classList.remove('active');
    codeStatus.textContent = '';
    multiplierDisplay.textContent = '';
    
    endingScreen.classList.remove('visible');
    setTimeout(() => endingScreen.classList.add('hidden'), 500);
    
    renderShop();
    updateUpgradeRow();
    spawnDVD();
    
    // Spawn initial bouncing meme
    spawnBouncingMeme('gyat');
}

function handleClick() {
    // Combo system
    const now = Date.now();
    if (now - lastClickTime < 300) {
        comboCount++;
    } else {
        comboCount = 0;
    }
    lastClickTime = now;
    
    let amount = clickPower;
    let textClass = '';
    
    // Combo multiplier with escalating effects
    if (comboCount >= 30) {
        amount *= 10;
        textClass = 'huge';
        triggerMegaShake();
        spawnEmojiExplosion(['🔥','💀','⚡','👑'], 15);
        playSound('boom');
        colorFlash(`hsl(${Math.random()*360}, 80%, 50%)`);
    } else if (comboCount >= 20) {
        amount *= 5;
        textClass = 'huge';
        triggerMegaShake();
        spawnEmojiExplosion(['🔥','💀','⚡'], 10);
        playSound('boom');
    } else if (comboCount >= 10) {
        amount *= 3;
        textClass = 'big';
        triggerShake(4);
        if (Math.random() < 0.3) spawnRandomMeme();
    } else if (comboCount >= 5) {
        amount *= 2;
        textClass = 'big';
        triggerShake(3);
    } else {
        triggerShake(1);
    }
    
    add(amount);
    floatText(window.innerWidth/2 + (Math.random()-0.5)*80, window.innerHeight/2 - 50 + (Math.random()-0.5)*40, amount, textClass);
    
    // Random meme spawn on click - more frequent with progress
    if (Math.random() < 0.03 + (comboCount * 0.015) + (rot / GOAL * 0.05)) {
        spawnRandomMeme();
    }
    
    // Spawn random emoji on click at higher rot
    if (rot > 5000 && Math.random() < 0.1) {
        spawnFallingEmoji(['🗿','💀','🔥','😭','🧠','💯'][Math.floor(Math.random()*6)]);
    }
    
    screenFlash();
}

function add(n) {
    rot += n * cheatMultiplier;
    updateDisplay();
    updateChaos();
    
    // Check for ending
    if (rot >= GOAL) {
        triggerEnding();
    }
}

function triggerEnding() {
    // Stop everything and show tranquility
    endingScreen.classList.remove('hidden');
    setTimeout(() => endingScreen.classList.add('visible'), 50);
}

function updateDisplay() {
    amountEl.textContent = fmt(Math.floor(rot));
    spsEl.textContent = fmt(Math.floor(sps));
    updateUpgradeRow();
    updateShop();
}

function fmt(n) {
    if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n/1000).toFixed(1) + 'K';
    return Math.floor(n).toLocaleString();
}

// UPGRADE ROW
function updateUpgradeRow() {
    const affordable = upgrades.filter(u => rot >= u.cost && !(u.max && u.owned >= u.max)).slice(0, 5);
    
    const currentBtns = Array.from(upgradeRow.children);
    const currentIds = currentBtns.map(el => el.dataset.id);
    const newIds = affordable.map(u => u.id);
    
    if (currentIds.join(',') !== newIds.join(',')) {
        upgradeRow.innerHTML = '';
        affordable.forEach(u => {
            const btn = document.createElement('button');
            btn.className = 'upgrade-btn';
            btn.dataset.id = u.id;
            btn.innerHTML = `
                ${u.icon}
                <span class="cost">${fmt(u.cost)}</span>
                <span class="tip"><b>${u.name}</b><br>${u.desc}</span>
            `;
            btn.onclick = (e) => {
                e.stopPropagation();
                e.preventDefault();
                buyUpgrade(u);
            };
            upgradeRow.appendChild(btn);
        });
    } else {
        currentBtns.forEach(btn => {
            const id = btn.dataset.id;
            const u = upgrades.find(x => x.id === id);
            if (u) {
                const costEl = btn.querySelector('.cost');
                if (costEl) costEl.textContent = fmt(u.cost);
            }
        });
    }
}

// SHOP
function openShop() { shopPanel.classList.remove('hidden'); }
function closeShop() { shopPanel.classList.add('hidden'); }

function renderShop() {
    shopItems.innerHTML = '';
    upgrades.forEach(u => {
        const div = document.createElement('div');
        div.className = 'shop-item' + (rot >= u.cost ? '' : ' locked') + (u.max && u.owned >= u.max ? ' owned' : '');
        div.innerHTML = `
            <div class="shop-icon">${u.icon}</div>
            <div class="shop-info">
                <div class="shop-name">${u.name}${u.owned > 0 ? ` (${u.owned})` : ''}</div>
                <div class="shop-desc">${u.desc}</div>
            </div>
            <div class="shop-cost">${u.max && u.owned >= u.max ? 'MAXED' : fmt(u.cost)}</div>
        `;
        div.onclick = () => buyUpgrade(u);
        shopItems.appendChild(div);
    });
}

function updateShop() {
    const items = shopItems.querySelectorAll('.shop-item');
    upgrades.forEach((u, i) => {
        const div = items[i];
        if (!div) return;
        div.className = 'shop-item' + (rot >= u.cost ? '' : ' locked') + (u.max && u.owned >= u.max ? ' owned' : '');
        div.querySelector('.shop-name').textContent = u.name + (u.owned > 0 ? ` (${u.owned})` : '');
        div.querySelector('.shop-cost').textContent = u.max && u.owned >= u.max ? 'MAXED' : fmt(u.cost);
    });
}

let buyingInProgress = false;
function buyUpgrade(u) {
    if (buyingInProgress) return;
    if (rot < u.cost) return;
    if (u.max && u.owned >= u.max) return;
    
    buyingInProgress = true;
    
    rot -= u.cost;
    u.owned++;
    u.cost = Math.floor(u.cost * 1.5);
    
    if (u.sps) sps += u.sps;
    if (u.click) clickPower += u.click;
    
    // Play sound
    playSound('boom');
    
    // Trigger intense effects based on type
    switch (u.type) {
        case 'dvd': 
            spawnDVD(); 
            dvdPower++; 
            triggerShake(2);
            colorFlash('#4CAF50');
            break;
        case 'ohio': 
            spawnExplosion('ohiorizzler', 8);
            spawnImageChaos('ohiorizzler', 4);
            spawnEmojiExplosion(['🌽','🏈','💀'], 15);
            triggerShake(3);
            playSound('bruh');
            break;
        case 'killerbean':
            spawnExplosion('killerbean', 10);
            spawnCenterImage('killerbean');
            spawnImageChaos('killerbean', 5);
            triggerMegaShake();
            playSound('what');
            colorFlash('#8B4513');
            break;
        case 'sigma': 
            clickPower *= 2; 
            spawnExplosion('thinker', 8);
            spawnCenterImage('thinker');
            spawnEmojiExplosion(['🐺','💪','🧠','⚡'], 20);
            triggerMegaShake();
            document.body.classList.add('chaos-bg');
            setTimeout(() => document.body.classList.remove('chaos-bg'), 2500);
            break;
        case 'rizz': 
            spawnExplosion('pigman', 8);
            spawnCenterImage('pigman');
            spawnEmojiExplosion(['❤️','💕','✨','😏','💖','🥵'], 25);
            triggerShake(3);
            colorFlash('#ff69b4');
            break;
        case 'speed':
            spawnExplosion('speed', 12);
            spawnCenterImage('speed');
            spawnImageChaos('speed', 8);
            spawnEmojiExplosion(['⚡','🔥','💨','😱'], 20);
            triggerMegaShake();
            playSound('airhorn');
            document.body.classList.add('flash-rainbow');
            setTimeout(() => document.body.classList.remove('flash-rainbow'), 2000);
            break;
        case 'fanum': 
            spawnEmojiExplosion(['🍔','🍟','🌮','🍕','🌭','🥤'], 25);
            for(let i=0; i<8; i++) spawnFallingEmoji(['🍔','🍟','🌮','🍕'][Math.floor(Math.random()*4)]);
            triggerShake(3);
            playSound('taco');
            colorFlash('#FFA500');
            break;
        case 'grimace': 
            document.body.classList.add('purple-mode');
            setTimeout(() => document.body.classList.remove('purple-mode'), 2500);
            spawnEmojiExplosion(['🥤','💜','☠️'], 20);
            for(let i=0; i<15; i++) spawnFallingEmoji('🥤');
            triggerMegaShake();
            colorFlash('#7B2D8E');
            break;
        case 'diddy': 
            spawnExplosion('diddy', 10);
            spawnImageChaos('diddy', 6);
            spawnEmojiExplosion(['🛢️','🧴','💦','🎉'], 20);
            triggerOil();
            triggerMegaShake();
            playSound('airhorn');
            colorFlash('#8B5A2B');
            break;
        case 'epstein': 
            spawnExplosion('epstein', 10);
            spawnCenterImage('island');
            spawnImageChaos('epstein', 5);
            spawnEmojiExplosion(['🏝️','✈️','📋','👀'], 20);
            triggerPlanes();
            triggerMegaShake();
            playSound('emotional');
            break;
        case 'skibidi':
            spawnEmojiExplosion(['🚽','💀','🎵','🚿'], 25);
            for(let i=0; i<20; i++) spawnFallingEmoji('🚽');
            spawnMarchingToilets();
            triggerMegaShake();
            playSound('fart');
            colorFlash('#fff');
            break;
        case 'kid67': 
            spawnKid67Chaos();
            break;
    }
    
    updateDisplay();
    setTimeout(() => { buyingInProgress = false; }, 150);
}

// DVD SYSTEM
function spawnDVD() {
    const dvd = document.createElement('div');
    dvd.className = 'dvd';
    dvd.textContent = 'DVD';
    dvd.style.color = `hsl(${Math.random()*360}, 80%, 50%)`;
    
    const state = {
        el: dvd,
        x: 100 + Math.random() * (window.innerWidth - 200),
        y: 80 + Math.random() * (window.innerHeight - 180),
        vx: (2.5 + Math.random() * 2) * (Math.random() < 0.5 ? 1 : -1),
        vy: (2.5 + Math.random() * 2) * (Math.random() < 0.5 ? 1 : -1)
    };
    
    dvd.style.left = state.x + 'px';
    dvd.style.top = state.y + 'px';
    dvdLayer.appendChild(dvd);
    dvds.push(state);
}

function updateDVDs() {
    dvds.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        let bounce = false;
        if (d.x <= 0 || d.x >= window.innerWidth - 60) { d.vx *= -1; bounce = true; }
        if (d.y <= 30 || d.y >= window.innerHeight - 50) { d.vy *= -1; bounce = true; }
        if (bounce) { 
            add(dvdPower); 
            d.el.style.color = `hsl(${Math.random()*360}, 80%, 50%)`; 
            if (Math.random() < 0.3) playSound('boom');
        }
        d.el.style.left = d.x + 'px';
        d.el.style.top = d.y + 'px';
    });
}

// ANIMATION TYPES
const animationTypes = [
    // Fall from top
    (size) => `left: ${Math.random() * (window.innerWidth - size)}px; top: -200px; animation: fallDownSpin ${1.5 + Math.random()}s linear forwards;`,
    // Rise from bottom
    (size) => `left: ${Math.random() * (window.innerWidth - size)}px; bottom: -200px; animation: riseUp ${1.5 + Math.random()}s linear forwards;`,
    // Fly from left
    (size) => `left: -200px; top: ${Math.random() * (window.innerHeight - size)}px; animation: flyFromLeft ${2 + Math.random()}s linear forwards;`,
    // Fly from right  
    (size) => `right: -200px; top: ${Math.random() * (window.innerHeight - size)}px; animation: flyFromRight ${2 + Math.random()}s linear forwards;`,
    // Diagonal
    (size) => `top: -100px; left: -100px; animation: diagonalTLBR ${2 + Math.random()}s linear forwards;`,
    (size) => `top: -100px; right: -100px; animation: diagonalTRBL ${2 + Math.random()}s linear forwards;`,
];

// IMAGE EFFECTS - Multi-directional chaos
function spawnImageChaos(imgKey, count) {
    const src = memeImages[imgKey];
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const img = document.createElement('img');
            img.src = src;
            img.className = 'floating-img';
            const size = 80 + Math.random() * 100;
            const animType = animationTypes[Math.floor(Math.random() * animationTypes.length)];
            img.style.cssText = `width: ${size}px; ${animType(size)} transform: rotate(${(Math.random()-0.5)*60}deg);`;
            contentLayer.appendChild(img);
            setTimeout(() => img.remove(), 3500);
        }, i * 100);
    }
}

function spawnCenterImage(imgKey) {
    const src = memeImages[imgKey];
    const img = document.createElement('img');
    img.src = src;
    img.className = 'floating-img';
    img.style.cssText = `
        width: 280px;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: zoomInOut 2s ease-out forwards;
        z-index: 300;
    `;
    contentLayer.appendChild(img);
    setTimeout(() => img.remove(), 2500);
}

function spawnExplosion(imgKey, count) {
    const src = memeImages[imgKey];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    
    for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const dist = 200 + Math.random() * 300;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        
        const img = document.createElement('img');
        img.src = src;
        img.className = 'floating-img';
        const size = 60 + Math.random() * 80;
        img.style.cssText = `
            width: ${size}px;
            left: 50%;
            top: 50%;
            --tx: ${tx}px;
            --ty: ${ty}px;
            animation: explodeSpin 1.5s ease-out forwards;
            z-index: 250;
        `;
        contentLayer.appendChild(img);
        setTimeout(() => img.remove(), 2000);
    }
    
    // Flash effect
    colorFlash('#fff');
}

function spawnFallingEmoji(emoji) {
    const el = document.createElement('div');
    el.textContent = emoji;
    
    // Random direction
    const direction = Math.floor(Math.random() * 4);
    let style = `position: fixed; font-size: ${40 + Math.random()*40}px; z-index: 150; pointer-events: none;`;
    
    switch(direction) {
        case 0: // Fall from top
            style += `left: ${Math.random() * window.innerWidth}px; top: -100px; animation: fallDown ${1.5 + Math.random()}s linear forwards;`;
            break;
        case 1: // Rise from bottom
            style += `left: ${Math.random() * window.innerWidth}px; bottom: -100px; animation: riseUp ${1.5 + Math.random()}s linear forwards;`;
            break;
        case 2: // From left
            style += `left: -100px; top: ${Math.random() * window.innerHeight}px; animation: flyFromLeft ${2 + Math.random()}s linear forwards;`;
            break;
        case 3: // From right
            style += `right: -100px; top: ${Math.random() * window.innerHeight}px; animation: flyFromRight ${2 + Math.random()}s linear forwards;`;
            break;
    }
    
    el.style.cssText = style;
    contentLayer.appendChild(el);
    setTimeout(() => el.remove(), 3000);
}

function spawnEmojiExplosion(emojis, count) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    
    for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 150 + Math.random() * 350;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `
            position: fixed;
            font-size: ${30 + Math.random() * 50}px;
            left: 50%;
            top: 50%;
            --tx: ${tx}px;
            --ty: ${ty}px;
            animation: explodeOut 1s ease-out forwards;
            z-index: 250;
            pointer-events: none;
        `;
        contentLayer.appendChild(el);
        setTimeout(() => el.remove(), 1500);
    }
}

function spawnRandomMeme() {
    const keys = Object.keys(memeImages);
    const key = keys[Math.floor(Math.random() * keys.length)];
    
    // Random effect type
    const effectType = Math.floor(Math.random() * 3);
    switch(effectType) {
        case 0: spawnImageChaos(key, 3); break;
        case 1: spawnExplosion(key, 6); break;
        case 2: spawnCenterImage(key); break;
    }
}

function colorFlash(color) {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        inset: 0;
        background: ${color};
        z-index: 9000;
        pointer-events: none;
        animation: flashBang 0.15s ease-out forwards;
    `;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 200);
}

// SPECIAL EFFECTS
function triggerOil() {
    let oil = document.getElementById('oil-layer');
    if (!oil) {
        oil = document.createElement('div');
        oil.id = 'oil-layer';
        oil.style.cssText = `position:fixed;top:0;left:0;right:0;height:0;background:linear-gradient(180deg,rgba(139,90,43,0.7),rgba(139,90,43,0.3),transparent);z-index:40;pointer-events:none;transition:height 0.5s;`;
        document.body.appendChild(oil);
    }
    oil.style.height = Math.min((parseInt(oil.style.height)||0) + 100, 300) + 'px';
    document.body.classList.add('oil-mode');
    setTimeout(() => document.body.classList.remove('oil-mode'), 2000);
}

function triggerPlanes() {
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            const plane = document.createElement('div');
            plane.textContent = '✈️';
            plane.style.cssText = `position:fixed;font-size:70px;left:-150px;top:${40+i*90}px;z-index:200;pointer-events:none;animation:flyAcross 1.8s linear forwards;`;
            contentLayer.appendChild(plane);
            setTimeout(() => plane.remove(), 2500);
        }, i * 250);
    }
}

function spawnMarchingToilets() {
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const t = document.createElement('div');
            t.textContent = '🚽';
            t.style.cssText = `position:fixed;font-size:55px;left:-80px;bottom:${20+i*40}px;z-index:200;pointer-events:none;animation:slideIn 2.5s linear forwards;`;
            contentLayer.appendChild(t);
            setTimeout(() => t.remove(), 3000);
        }, i * 180);
    }
}

function spawnKid67Chaos() {
    // Giant image
    const img = document.createElement('img');
    img.src = memeImages.kid67;
    img.className = 'floating-img';
    img.style.cssText = `width:450px;left:50%;top:50%;transform:translate(-50%,-50%)scale(0);z-index:400;animation:kid67Pop 4s ease-out forwards;`;
    contentLayer.appendChild(img);
    setTimeout(() => img.remove(), 4500);
    
    // Multiple screen flashes
    colorFlash('#ff0');
    setTimeout(() => colorFlash('#f0f'), 200);
    setTimeout(() => colorFlash('#0ff'), 400);
    
    // Rainbow mode
    document.body.classList.add('flash-rainbow');
    setTimeout(() => document.body.classList.remove('flash-rainbow'), 4000);
    
    // Continuous mega shake
    triggerMegaShake();
    const shakeInterval = setInterval(() => triggerMegaShake(), 300);
    setTimeout(() => clearInterval(shakeInterval), 3000);
    
    // Explosion of all images
    Object.keys(memeImages).forEach((key, i) => {
        setTimeout(() => spawnExplosion(key, 6), i * 150);
    });
    
    // 67s explosion from center
    spawnEmojiExplosion(['6️⃣','7️⃣','👑','🔥','💀','🗿'], 40);
    
    // Rain 67s from all directions
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const txt = document.createElement('div');
            txt.textContent = '67';
            const direction = Math.floor(Math.random() * 4);
            let style = `position:fixed;font-size:${40+Math.random()*70}px;font-weight:900;color:hsl(${Math.random()*360},80%,50%);z-index:350;pointer-events:none;text-shadow:3px 3px 0 #000;`;
            
            switch(direction) {
                case 0: style += `left:${Math.random()*window.innerWidth}px;top:-100px;animation:fallDownSpin ${1+Math.random()}s linear forwards;`; break;
                case 1: style += `left:${Math.random()*window.innerWidth}px;bottom:-100px;animation:riseUp ${1+Math.random()}s linear forwards;`; break;
                case 2: style += `left:-100px;top:${Math.random()*window.innerHeight}px;animation:flyFromLeft ${1.5+Math.random()}s linear forwards;`; break;
                case 3: style += `right:-100px;top:${Math.random()*window.innerHeight}px;animation:flyFromRight ${1.5+Math.random()}s linear forwards;`; break;
            }
            
            txt.style.cssText = style;
            contentLayer.appendChild(txt);
            setTimeout(() => txt.remove(), 3000);
        }, i * 50);
    }
    
    // All memes chaos
    Object.keys(memeImages).forEach((key, i) => {
        setTimeout(() => spawnImageChaos(key, 4), i * 100);
    });
    
    // Sounds
    playSound('airhorn');
    setTimeout(() => playSound('boom'), 200);
    setTimeout(() => playSound('airhorn'), 400);
    setTimeout(() => playSound('emotional'), 600);
    setTimeout(() => playSound('boom'), 800);
}

// SCREEN EFFECTS
function screenFlash() {
    const flash = document.createElement('div');
    flash.className = 'screen-flash';
    flash.style.background = `rgba(255,255,255,${0.2 + comboCount * 0.02})`;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 100);
}

function triggerShake(level) {
    document.body.classList.remove('shake-1', 'shake-2', 'shake-3', 'shake-4', 'mega-shake');
    document.body.classList.add(`shake-${Math.min(level, 4)}`);
    setTimeout(() => document.body.classList.remove(`shake-${Math.min(level, 4)}`), 200);
}

function triggerMegaShake() {
    document.body.classList.add('mega-shake');
    setTimeout(() => document.body.classList.remove('mega-shake'), 500);
}

// CHAOS LEVEL
function updateChaos() {
    // Persistent shake based on progress
    document.body.classList.remove('shake-1', 'shake-2', 'shake-3', 'shake-4');
    if (rot >= 50000) document.body.classList.add('shake-4');
    else if (rot >= 30000) document.body.classList.add('shake-3');
    else if (rot >= 15000) document.body.classList.add('shake-2');
    else if (rot >= 5000) document.body.classList.add('shake-1');
    
    // Random meme spawns based on progress
    if (rot > 10000 && Math.random() < 0.001) spawnRandomMeme();
}

// FLOAT TEXT
function floatText(x, y, amount, extraClass = '') {
    const el = document.createElement('div');
    el.className = 'float-text ' + extraClass;
    // Handle both numbers and text strings
    if (typeof amount === 'number') {
        el.textContent = '+' + fmt(amount);
    } else {
        el.textContent = amount;
        el.style.color = `hsl(${Math.random()*360}, 80%, 50%)`;
    }
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), extraClass === 'huge' ? 600 : 400);
}

// GAME LOOP
function gameLoop() {
    if (sps > 0) add(sps / 60);
    updateDVDs();
    updateBouncingMemes();
    
    // Auto-spawn bouncing memes based on progress
    if (bouncingMemes.length < Math.min(15, Math.floor(rot / 3000) + 1)) {
        if (Math.random() < 0.002) {
            const keys = Object.keys(memeImages);
            spawnBouncingMeme(keys[Math.floor(Math.random() * keys.length)]);
        }
    }
    
    requestAnimationFrame(gameLoop);
}

document.addEventListener('DOMContentLoaded', init);
