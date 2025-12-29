// --- ไฟล์: script.js ---

const phrases = [
      "รักนะค้าบบ 💖", "คิดถึงมาก", "แก้มซาลาเปาา", 
    "🤟", "love youuuuu", "love แพรวา", 
    "❤️", "miss you", "i love you", 
    "น่ารักที่สุด", "จุ๊บๆ", "รักที่สุด",
    "love youuuu", "วนิดา", "รักที่สุดในโลก"
];

const imageSources = [
   '1.jpg',
    '2.jpg',
    '3.jpg', // ซ้ำได้
    '4.jpg', // ซ้ำได้
    '5.jpg',
    '6.jpg'
];

const scene = document.getElementById('scene');

// ตัวแปรเก็บสีปัจจุบัน (เริ่มต้นที่สีขาว)
let currentGlow = "whiteGlow"; 

function init() {
    setInterval(createText, 400); 
    setInterval(createHeart, 300); 
    
    if (imageSources.length > 0) {
        setInterval(createImage, 1000); 
    }

    // --- ส่วนควบคุมเวลา ---

    // 1. วินาทีที่ 5: เปลี่ยนเป็น "สีชมพู"
    setTimeout(() => {
        currentGlow = "pinkGlow";
    }, 5000);

    // 2. วินาทีที่ 10: เปลี่ยนกลับเป็น "สีขาว" ... และเริ่มวนลูป
    setTimeout(() => {
        currentGlow = "whiteGlow"; // กลับเป็นขาว

        // ตั้งระบบวนลูปทุกๆ 5 วินาทีต่อจากนี้
        setInterval(() => {
            // เช็คว่าตอนนี้สีอะไร แล้วสลับเป็นอีกสี
            if (currentGlow === "whiteGlow") {
                currentGlow = "pinkGlow";
            } else {
                currentGlow = "whiteGlow";
            }
        }, 5000); // 5000 ms = 5 วินาที

    }, 10000);
}

function createText() {
    if (document.getElementsByClassName('love-text').length > 50) return;

    const el = document.createElement('div');
    el.classList.add('love-text');
    el.innerText = phrases[Math.floor(Math.random() * phrases.length)];

    const x = Math.random() * 80 + 10; 
    el.style.left = `${x}%`;

    const size = Math.random() * 20 + 16; 
    el.style.fontSize = `${size}px`;

    const duration = Math.random() * 5 + 5; 
    
    // ดึงค่าจาก currentGlow ที่จะเปลี่ยนไปเรื่อยๆ ตามเวลา
    el.style.animation = `floatText ${duration}s linear forwards, ${currentGlow} 1s infinite alternate`;

    scene.appendChild(el);
    setTimeout(() => { el.remove(); }, duration * 1000);
}

function createHeart() {
    if (document.getElementsByClassName('heart').length > 30) return;

    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';

    const x = Math.random() * 100;
    heart.style.left = `${x}%`;

    const size = Math.random() * 20 + 10;
    heart.style.fontSize = `${size}px`;

    const duration = Math.random() * 4 + 3;
    heart.style.animation = `floatHeart ${duration}s linear forwards`;

    scene.appendChild(heart);
    setTimeout(() => { heart.remove(); }, duration * 1000);
}

function createImage() {
    if (document.getElementsByClassName('falling-image').length > 20) return;
    if (imageSources.length === 0) return;

    const img = document.createElement('img');
    img.classList.add('falling-image');
    img.src = imageSources[Math.floor(Math.random() * imageSources.length)]; 

    const size = Math.random() * 60 + 40; 
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;

    const x = Math.random() * 90; 
    img.style.left = `${x}%`;

    const duration = Math.random() * 6 + 6; 
    img.style.animation = `floatImage ${duration}s linear forwards`;

    scene.appendChild(img);
    setTimeout(() => { img.remove(); }, duration * 1000);
}

init();