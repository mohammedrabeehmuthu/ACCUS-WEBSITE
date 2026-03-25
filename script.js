document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navbar
    const header = document.getElementById('navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        header.classList.toggle('menu-open');
        
        // Change icon
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            header.classList.remove('menu-open');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Testimonial Slider
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto slide
    setInterval(nextSlide, 5000);

    // Live Status Logic
    function updateLiveStatus() {
        const statuses = document.querySelectorAll('.live-status');
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const currentTimeMinutes = currentHour * 60 + currentMinute;
        const currentDay = now.getDay(); // 0 is Sunday, 1 is Monday...
        
        statuses.forEach(status => {
            const openTime = status.getAttribute('data-open');
            const closeTime = status.getAttribute('data-close');
            
            if (!openTime || !closeTime) return;

            const [openH, openM] = openTime.split(':').map(Number);
            const [closeH, closeM] = closeTime.split(':').map(Number);
            
            const openIdx = openH * 60 + openM;
            const closeIdx = closeH * 60 + closeM;

            const formatTime = (h, m) => {
                let ampm = h >= 12 ? 'PM' : 'AM';
                let hr = h % 12;
                if (hr === 0) hr = 12;
                let min = m < 10 ? '0'+m : m;
                return `${hr}:${min} ${ampm}`;
            };

            if (currentDay === 0) {
                status.innerHTML = `<span class="closed">Closed - Opens Mon at ${formatTime(openH, openM)}</span>`;
                return;
            }

            if (currentTimeMinutes >= openIdx && currentTimeMinutes < closeIdx) {
                status.innerHTML = `<span class="open"><i class="fa-solid fa-circle" style="font-size:0.6rem; vertical-align:middle; margin-right:4px;"></i> Open Now</span>`;
            } else {
                status.innerHTML = `<span class="closed">Closed - Opens at ${formatTime(openH, openM)}</span>`;
            }
        });
    }
    
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);

    // Availability Modals Logic
    const docData = {
        'rafeek': {
            name: 'Dr. Mohammed Rafeek. K',
            schedule: [
                { clinic: 'Venniyur', time: 'Tue, Wed, Fri, Sat, Sun 10am - 1pm' },
                { clinic: 'Kattilangadi', time: 'Mon 10am - 1pm' },
                { clinic: 'Vailathur', time: 'Tue 3pm - 6pm' },
                { clinic: 'Kozhikode', time: 'Thu 10am - 1pm' }
            ]
        },
        'nasruban': {
            name: 'Dr. Nasruban KK',
            schedule: [
                { clinic: 'Venniyur', time: 'Mon to Fri 12pm - 6pm' }
            ]
        },
        'thesni': {
            name: 'Acu.pr. Thesni Fathima',
            schedule: [
                { clinic: 'Venniyur', time: 'Mon, Thu 10am - 1pm' }
            ]
        }
    };

    const modalOverlay = document.getElementById('availability-modal');
    const modalTable = document.getElementById('modal-timetable');
    const modalDocName = document.getElementById('modal-doc-name');
    const closeBtn = document.getElementById('close-modal');
    
    document.querySelectorAll('.btn-availability').forEach(btn => {
        btn.addEventListener('click', () => {
            const docKey = btn.getAttribute('data-doc');
            const data = docData[docKey];
            
            modalDocName.innerText = data.name;
            modalTable.innerHTML = data.schedule.map(s => `
                <div class="table-row">
                    <span class="clinic-name">${s.clinic}</span>
                    <span class="clinic-time">${s.time}</span>
                </div>
            `).join('');
            
            modalOverlay.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    // Universal Modal Toggles (About, Trust, etc)
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const mId = btn.getAttribute('data-modal');
            const target = document.getElementById(mId);
            if (target) target.classList.add('active');
        });
    });
    
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const mId = btn.getAttribute('data-close');
            const target = document.getElementById(mId);
            if (target) target.classList.remove('active');
        });
    });

    // Close Modals on Outer Click (Universal)
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
});
