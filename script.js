document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Manyetik Butonlar
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const position = btn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
        });
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = `translate(0px, 0px)`;
            btn.style.transition = `transform 0.5s ease`;
        });
        btn.addEventListener('mouseenter', function() {
            btn.style.transition = `none`;
        });
    });

    // 2. Spot Işığı Efekti
    const spotlightCards = document.querySelectorAll('.spotlight-card');
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 3. SSS Akordeon İşlevi
    const faqItems = document.querySelectorAll('.faq-question');
    faqItems.forEach(btn => {
        btn.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                icon.className = 'fa-solid fa-plus';
            } else {
                document.querySelectorAll('.faq-answer').forEach(a => a.style.maxHeight = null);
                document.querySelectorAll('.faq-question i').forEach(i => i.className = 'fa-solid fa-plus');
                
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.className = 'fa-solid fa-minus';
            }
        });
    });

    // 4. Canlı Sosyal Kanıt Bildirimi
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

    // 5. Dalga (Ripple) Efekti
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

    // 6. Daktilo Efekti
    const textElement = document.querySelector('.typewriter-text');
    const words = ["Akıllı Güvenlik Kuruyoruz.", "Bakanlık Altyapısı İnşa Ediyoruz.", "Mağaza Sistemleri Tasarlıyoruz.", "7/24 Teknik Destek Sunuyoruz."];
    let wordIndex = 0; let charIndex = 0; let isDeleting = false;

    function typeEffect() {
        if(!textElement) return;
        const currentWord = words[wordIndex];
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        let typeSpeed = isDeleting ? 40 : 100;
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false; wordIndex = (wordIndex + 1) % words.length; typeSpeed = 500; 
        }
        setTimeout(typeEffect, typeSpeed);
    }
    setTimeout(typeEffect, 1000);

    // 7. Kaydırma Çubuğu ve Yukarı Çık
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

    // 8. Karanlık Mod (Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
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

    // 9. Mobil Menü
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

    // 10. Scroll Animasyonları ve Sayaçlar
    const reveals = document.querySelectorAll('.reveal');
    let countersStarted = false;

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        reveals.forEach(reveal => {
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