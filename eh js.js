// scripts/main.js - Full Interactivity (Updated)

document.addEventListener('DOMContentLoaded', () => {
    // ===== NAVIGATION & PAGE SWITCHING =====
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            pages.forEach(p => p.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            navLinks.forEach(n => n.classList.remove('active'));
            link.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // ===== EVENT REGISTRATION MODAL =====
    const registerBtns = document.querySelectorAll('.register-btn');
    const modal = document.getElementById('registration-modal');
    const closeBtn = modal.querySelector('.close');
    const eventRegForm = document.getElementById('event-reg-form');
    const eventSelect = document.getElementById('event-select');

    registerBtns.forEach(btn => {
        const eventName = btn.dataset.event;
        if (!eventSelect.querySelector(`option[value="${eventName}"]`)) {
            const option = document.createElement('option');
            option.value = eventName;
            option.textContent = eventName;
            eventSelect.appendChild(option);
        }
    });

    registerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            eventSelect.value = btn.dataset.event;
            modal.style.display = 'flex';
        });
    });

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

    eventRegForm.onsubmit = (e) => {
        e.preventDefault();
        alert('Event registration successful! (UI only)');
        modal.style.display = 'none';
        eventRegForm.reset();
    };

    // ===== GALLERY LIGHTBOX =====
    const galleryImgs = document.querySelectorAll('.gallery-img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = lightbox.querySelector('.close');

    galleryImgs.forEach(img => {
        img.onclick = () => {
            lightboxImg.src = img.src;
            lightbox.style.display = 'flex';
        };
    });

    lightboxClose.onclick = () => lightbox.style.display = 'none';
    lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.style.display = 'none'; };

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Message sent! (UI only)');
            contactForm.reset();
        };
    }

    // ===== ADMIN DASHBOARD =====
    document.querySelectorAll('.admin-card button').forEach(btn => {
        btn.onclick = () => alert('Action completed! (UI demo)');
    });

    // ===== EVENT FILTERING =====
    const searchInput = document.getElementById('search');
    const categoryFilter = document.getElementById('category');
    const dateFilter = document.getElementById('date-filter');
    const eventCards = document.querySelectorAll('.event-card');

    function filterEvents() {
        const search = (searchInput?.value || '').toLowerCase();
        const category = categoryFilter?.value || '';
        const date = dateFilter?.value || '';

        eventCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            const cardDate = card.dataset.date;
            const cardCat = card.dataset.category;

            const matchesSearch = title.includes(search) || desc.includes(search);
            const matchesCat = !category || cardCat === category;
            const matchesDate = !date || cardDate === date;

            card.style.display = matchesSearch && matchesCat && matchesDate ? 'block' : 'none';
        });
    }

    [searchInput, categoryFilter, dateFilter].forEach(el => {
        if (el) el.addEventListener('input', filterEvents);
        if (el) el.addEventListener('change', filterEvents);
    });

    // ===== REGISTRATION PAGE VALIDATION =====
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        const errors = {
            name: document.getElementById('nameError'),
            email: document.getElementById('emailError'),
            phone: document.getElementById('phoneError'),
            college: document.getElementById('collegeError'),
            gender: document.getElementById('genderError'),
            events: document.getElementById('eventsError'),
            terms: document.getElementById('termsError')
        };

        Object.values(errors).forEach(err => err.style.display = 'none');

        regForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let isValid = true;
            Object.values(errors).forEach(err => err.style.display = 'none');

            const name = document.getElementById('fullName').value.trim();
            if (!name) { errors.name.style.display = 'block'; isValid = false; }

            const email = document.getElementById('email').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) { errors.email.style.display = 'block'; isValid = false; }

            const phone = document.getElementById('phone').value.trim();
            if (!phone || phone.length !== 10 || !/^\d{10}$/.test(phone)) { errors.phone.style.display = 'block'; isValid = false; }

            const college = document.getElementById('college').value.trim();
            if (!college) { errors.college.style.display = 'block'; isValid = false; }

            const gender = document.querySelector('input[name="gender"]:checked');
            if (!gender) { errors.gender.style.display = 'block'; isValid = false; }

            const events = document.getElementById('events');
            if (events.selectedOptions.length === 0) { errors.events.style.display = 'block'; isValid = false; }

            const terms = document.getElementById('terms').checked;
            if (!terms) { errors.terms.style.display = 'block'; isValid = false; }

            if (isValid) {
                alert('Thank you for registering! We’ll send confirmation to your email.');
                regForm.reset();
            }
        });

        // Real-time phone input
        document.getElementById('phone').addEventListener('input', function (e) {
            this.value = this.value.replace(/\D/g, '').substring(0, 10);
        });
    }
});