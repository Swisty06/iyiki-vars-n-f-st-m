const btnAz = document.getElementById('btn-az');
const questionSection = document.getElementById('questionSection');
const loveMeterSection = document.getElementById('loveMeterSection');
const albumSection = document.getElementById('albumSection');
const mainBox = document.getElementById('mainBox');
const heartsContainer = document.getElementById('heartsContainer');

const btnHold = document.getElementById('btn-hold');
const meterHeart = document.getElementById('meterHeart');
const meterPercent = document.getElementById('meterPercent');
const meterStatus = document.getElementById('meterStatus');

let progress = 0;
let timer = null;
let isFinished = false;

// 1. Kaçan Buton Mekanizması ("Az" Butonu)
btnAz.addEventListener('mouseover', () => {
    if (btnAz.style.position !== 'fixed') {
        btnAz.style.position = 'fixed';
    }
    const x = Math.random() * (window.innerWidth - btnAz.clientWidth - 60);
    const y = Math.random() * (window.innerHeight - btnAz.clientHeight - 60);
    
    btnAz.style.left = `${x}px`;
    btnAz.style.top = `${y}px`;
});

btnAz.addEventListener('click', (e) => {
    e.preventDefault();
    alert("Hile yapmak yok fıstığım! O butona basamazsın 😜");
});

// 2. Aşk Ölçer Penceresine Geçiş Fonksiyonu
function askOlcerPenceresineGec() {
    questionSection.classList.add('hidden'); 
    loveMeterSection.classList.remove('hidden'); 
}

// 3. Basılı Tutarak Artırma ve Azaltma Motoru
function artirmayaBasla() {
    if (isFinished) return;
    clearInterval(timer);
    
    timer = setInterval(() => {
        if (progress < 100) {
            progress += 1;
            gorselleriGuncelle();
        } else {
            clearInterval(timer);
            finaliBaslat();
        }
    }, 35); // Kalbin dolma hızı (milisaniye)
}

function azaltmayaBasla() {
    if (isFinished) return;
    clearInterval(timer);
    
    timer = setInterval(() => {
        if (progress > 0) {
            progress -= 1;
            gorselleriGuncelle();
        } else {
            clearInterval(timer);
        }
    }, 15); // Elini çekince kalbin sönme hızı
}

// Kalp Ölçeğini ve Durum Yazılarını Güncelleme
function gorselleriGuncelle() {
    meterPercent.innerHTML = progress + '%';
    
    // Yüzde arttıkça kalbi 1 kattan 2.2 kata kadar büyütür
    let scaleValue = 1 + (progress / 85);
    meterHeart.style.transform = `scale(${scaleValue})`;
    
    if (progress > 85) {
        meterStatus.innerHTML = "Sistem limitleri zorlanıyor! SAKIN BIRAKMA! 🚀";
    } else if (progress > 55) {
        meterStatus.innerHTML = "Büyük sevgi kütlesi tespit edildi! 🔥";
    } else if (progress > 25) {
        meterStatus.innerHTML = "Gülüşünün etkisi hesaplanıyor... 😍";
    } else if (progress > 0) {
        meterStatus.innerHTML = "Kalp atış hızı ölçülüyor... 💓";
    } else {
        meterStatus.innerHTML = "Bırakırsan azalır... 🤫";
    }
}

// Bilgisayar (Mouse) Dinleyicileri
btnHold.addEventListener('mousedown', artirmayaBasla);
btnHold.addEventListener('mouseup', azaltmayaBasla);
btnHold.addEventListener('mouseleave', azaltmayaBasla);

// Telefon / Tablet (Dokunma) Dinleyicileri
btnHold.addEventListener('touchstart', (e) => { e.preventDefault(); artirmayaBasla(); });
btnHold.addEventListener('touchend', azaltmayaBasla);

// 4. %100 BÜYÜK FİNAL (Albümün Açılışı)
function finaliBaslat() {
    isFinished = true;
    loveMeterSection.classList.add('hidden'); 
    albumSection.classList.remove('hidden'); 
    mainBox.classList.add('expanded'); 
    
    // Üstten Akan Şeridi Tetikle
    if (!document.querySelector('.marquee-container')) {
        const marquee = document.createElement('div');
        marquee.className = 'marquee-container';
        marquee.innerHTML = `<div class="marquee-text">❤️ seni seviyorum fıstığımm ❤️ seni seviyorum fıstığımm ❤️ seni seviyorum fıstığımm ❤️ seni seviyorum fıstığımm ❤️</div>`;
        document.body.appendChild(marquee);
    }
    
    // Kusursuz Konfeti Yağmuru
    var duration = 4 * 1000;
    var end = Date.now() + duration;
    (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff4757', '#ff6b81', '#ff7f50'] });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff4757', '#ff6b81', '#ff7f50'] });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
    
    // Sürekli Arka Plan Uçan Kalpleri
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart'); heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 2 + "s";
        heartsContainer.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 5000);
    }, 300);
}