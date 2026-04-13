document.addEventListener('DOMContentLoaded', function() {
    
    // --- YENİ 1: Manyetik Butonlar (Magnetic Buttons) ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const position = btn.getBoundingClientRect();
            // Farenin buton merkezine göre konumu hesaplanır
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            // Butonu fareye doğru hafifçe çek (0.3 çarpı çarpanı esnekliği belirler)
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
        });

        // Fare üzerinden gidince butonu eski yerine yumuşakça bırak
        btn.addEventListener('mouseleave', function(e) {
            btn.style.transform = `translate(0px, 0px)`;
            btn.style.transition = `transform 0.5s ease`;
        });
        
        // Fare üzerine ilk geldiğinde transition'ı kapat ki takılma yapmasın
        btn.addEventListener('mouseenter', function(e) {
            btn.style.transition = `none`;
        });
    });

    // --- YENİ 4: Spot Işığı Efekti (Spotlight Effect) ---
    // Fare kartların üzerindeyken spot ışığının merkezini (x,y) günceller
    const spotlightCards = document.querySelectorAll('.spotlight-card');
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // CSS değişkenlerine farenin anlık konumunu gönder
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- Canlı Sosyal Kanıt (Social Proof Toast) İşlevi ---
    const socialProof = document.getElementById('social-proof');
    const spText = document.getElementById('sp-text');
    
    const notifications = [
        "Ankara/Çankaya'dan yeni bir keşif talebi alındı.",
        "Mamak'ta bir alarm sistemi kurulumu tamamlandı.",
        "Keçiören bölgesinden IP kamera siparişi onaylandı.",
        "Yenimahalle'de apartman diyafon sistemi projesi başladı.",
        "Etimesgut'tan bir teknik servis talebi çözüldü."
    ];

    function showNotification() {
        const randomMessage = notifications[Math.floor(Math.random() * notifications.length)];
        spText.textContent = randomMessage;
        socialProof.classList.add('show');
        setTimeout(() => { socialProof.classList.remove('show'); }, 4000);
    }
    setTimeout(() => {
        showNotification();
        setInterval(showNotification, 15000);
    }, 5000);

    // --- Butonlarda Dalga (Ripple) Efekti ---
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple');
            this.appendChild(ripples);
            setTimeout(() => { ripples.remove(); }, 600);
        });
    });

    // --- Daktilo Efekti (Typewriter) ---
    const textElement = document.querySelector('.typewriter-text');
    const words = ["Güvenlik Kameraları Kuruyoruz.", "Hırsız Alarm Sistemleri Kuruyoruz.", "Akıllı Ev Çözümleri Sunuyoruz.", "Network Altyapısı İnşa Ediyoruz."];
    let wordIndex = 0; let charIndex = 0; let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        let typeSpeed = isDeleting ? 50 : 100;
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false; wordIndex = (wordIndex + 1) % words.length; typeSpeed = 500; 
        }
        setTimeout(typeEffect, typeSpeed);
    }
    if(textElement) setTimeout(typeEffect, 1000);

    // --- Kaydırma İlerleme Çubuğu ve Yukarı Çık Butonu ---
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progressHeight = (window.pageYOffset / totalHeight) * 100;
        if(scrollProgress) scrollProgress.style.width = progressHeight + "%";

        if (window.pageYOffset > 500) { backToTopBtn.classList.add('show'); } 
        else { backToTopBtn.classList.remove('show'); }
    });

    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Karanlık Mod (Dark Mode) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if(currentTheme === 'dark') themeIcon.classList.replace('fa-moon', 'fa-sun');

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // --- Mobil Menü ---
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
        document.querySelectorAll('.menu li a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
            });
        });
    }

    // --- Scroll Animasyonları (Şelale Efekti Uyumluluğu) ve Sayaç ---
    const reveals = document.querySelectorAll('.reveal');
    let countersStarted = false;

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        reveals.forEach(reveal => {
            // Eleman ekrana biraz daha erken girsin diye -50px yaptık
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < windowHeight - 50) {
                reveal.classList.add('active');
                if(reveal.classList.contains('stats-section') && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                }
            }
        });
    }

    function startCounters() {
        const counters = document.querySelectorAll('.counter');
        const speed = 150; 
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target + "+"; 
                }
            };
            updateCount();
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 
});