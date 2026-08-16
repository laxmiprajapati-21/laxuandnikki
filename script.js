/* ==========================================================================
   LAXU & NIKKI - MULTI-PAGE LOVE & COUPLE CARE LOGIC
   ========================================================================== */

let activeAudioCtx = null;

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileNavToggle();
    initHeartsAnimation();
    initLoveCounter();
    initBedtimeToggle();
    initRoutineChecklist();
});

/* --------------------------------------------------------------------------
   1. MULTI-PAGE TOP NAVIGATION LOGIC
   -------------------------------------------------------------------------- */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initMobileNavToggle() {
    const toggleBtn = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = navMenu.classList.toggle('active');
        toggleBtn.innerHTML = isActive ? `<i class="fa-solid fa-xmark"></i>` : `<i class="fa-solid fa-bars"></i>`;
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            toggleBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
        });
    });

    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
            navMenu.classList.remove('active');
            toggleBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
        }
    });
}

/* --------------------------------------------------------------------------
   2. FLOATING HEARTS ANIMATION
   -------------------------------------------------------------------------- */
function initHeartsAnimation() {
    const container = document.getElementById('heartsContainer');
    if (!container) return;

    const heartSymbols = ['❤️', '💖', '💕', '💗', '👩‍❤️‍👨'];

    setInterval(() => {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 9000);
    }, 1200);
}

/* --------------------------------------------------------------------------
   3. LIVE LOVE DAYS & TIMER COUNTER (From 10 March 2024)
   -------------------------------------------------------------------------- */
function initLoveCounter() {
    const daysElem = document.getElementById('countDays');
    if (!daysElem) return;

    const startDate = new Date('2024-03-10T00:00:00');

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / 1000 / 60) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        daysElem.textContent = days;
        document.getElementById('countHours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('countMins').textContent = mins.toString().padStart(2, '0');
        document.getElementById('countSecs').textContent = secs.toString().padStart(2, '0');
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

/* --------------------------------------------------------------------------
   4. NORMAL HIGH-RESOLUTION PHOTO MODAL VIEWER
   -------------------------------------------------------------------------- */
function viewPhotoFull(src, title) {
    const modal = document.getElementById('photoModal');
    const img = document.getElementById('modalPhotoImg');
    const titleElem = document.getElementById('modalPhotoTitle');

    if (!modal || !img || !titleElem) return;

    img.src = src;
    titleElem.textContent = title;
    modal.classList.remove('hidden');
}

function closePhotoModal() {
    const modal = document.getElementById('photoModal');
    if (modal) modal.classList.add('hidden');
}

/* --------------------------------------------------------------------------
   5. MUSIC PLAYER TOGGLES FOR LOVE NOTES WALL
   -------------------------------------------------------------------------- */
function stopAllNotesSongs(exceptId) {
    const songs = [
        { id: 'tumHiHoAudio', iconId: 'playIcon', textId: 'playBtnText', defaultText: 'Play Real "Tum Hi Ho"', cardId: 'tumHiHoCard' },
        { id: 'premKahaniAudio', iconId: 'premPlayIcon', textId: 'premPlayBtnText', defaultText: 'Play "Prem Kahani"', cardId: 'premKahaniCard' },
        { id: 'teriMeriAudio', iconId: 'teriMeriPlayIcon', textId: 'teriMeriPlayBtnText', defaultText: 'Play "Teri Meri Prem Kahani"', cardId: 'teriMeriCard' }
    ];

    songs.forEach(song => {
        if (song.id !== exceptId) {
            const audio = document.getElementById(song.id);
            const icon = document.getElementById(song.iconId);
            const text = document.getElementById(song.textId);
            const card = document.getElementById(song.cardId);

            if (audio && !audio.paused) {
                audio.pause();
            }
            if (icon) icon.className = 'fa-solid fa-play';
            if (text) text.textContent = song.defaultText;
            if (card) card.classList.remove('playing');
        }
    });
}

function toggleTumHiHo() {
    stopAllNotesSongs('tumHiHoAudio');
    const audio = document.getElementById('tumHiHoAudio');
    const playIcon = document.getElementById('playIcon');
    const btnText = document.getElementById('playBtnText');
    const card = document.getElementById('tumHiHoCard');

    if (!audio) return;

    if (audio.paused) {
        audio.play().then(() => {
            playIcon.className = 'fa-solid fa-pause';
            btnText.textContent = 'Pause "Tum Hi Ho"';
            if (card) card.classList.add('playing');
            showToast('🎵 Playing "Tum Hi Ho" for Laxu & Nikki ❤️');
        }).catch(err => {
            showToast('🎵 Playing "Tum Hi Ho" romantic melody...');
            playTumHiHoSynthesizer();
        });
    } else {
        audio.pause();
        playIcon.className = 'fa-solid fa-play';
        btnText.textContent = 'Play Real "Tum Hi Ho"';
        if (card) card.classList.remove('playing');
    }
}

function togglePremKahani() {
    stopAllNotesSongs('premKahaniAudio');
    const audio = document.getElementById('premKahaniAudio');
    const playIcon = document.getElementById('premPlayIcon');
    const btnText = document.getElementById('premPlayBtnText');
    const card = document.getElementById('premKahaniCard');

    if (!audio) return;

    if (audio.paused) {
        audio.play().then(() => {
            playIcon.className = 'fa-solid fa-pause';
            btnText.textContent = 'Pause "Prem Kahani"';
            if (card) card.classList.add('playing');
            showToast('🎵 Playing "Prem Kahani" (Kalank Title Track) for Laxu & Nikki ❤️');
        }).catch(err => {
            showToast('🎵 Playing "Prem Kahani" audio track...');
        });
    } else {
        audio.pause();
        playIcon.className = 'fa-solid fa-play';
        btnText.textContent = 'Play "Prem Kahani"';
        if (card) card.classList.remove('playing');
    }
}

function toggleTeriMeri() {
    stopAllNotesSongs('teriMeriAudio');
    const audio = document.getElementById('teriMeriAudio');
    const playIcon = document.getElementById('teriMeriPlayIcon');
    const btnText = document.getElementById('teriMeriPlayBtnText');
    const card = document.getElementById('teriMeriCard');

    if (!audio) return;

    if (audio.paused) {
        audio.play().then(() => {
            playIcon.className = 'fa-solid fa-pause';
            btnText.textContent = 'Pause "Teri Meri Prem Kahani"';
            if (card) card.classList.add('playing');
            showToast('🎵 Playing "Kitni Khoobsurat Hogi Teri Meri Prem Kahani" ❤️');
        }).catch(err => {
            showToast('🎵 Playing "Teri Meri Prem Kahani" audio track...');
        });
    } else {
        audio.pause();
        playIcon.className = 'fa-solid fa-play';
        btnText.textContent = 'Play "Teri Meri Prem Kahani"';
        if (card) card.classList.remove('playing');
    }
}

function playTumHiHoSynthesizer() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();

    const notes = [
        { f: 261.63, d: 0.5 }, { f: 293.66, d: 0.5 }, { f: 329.63, d: 0.75 },
        { f: 293.66, d: 0.5 }, { f: 261.63, d: 0.5 }, { f: 220.00, d: 1.0 }
    ];

    let now = ctx.currentTime;
    notes.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = note.f;
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + note.d);
        now += note.d + 0.1;
    });
}

/* --------------------------------------------------------------------------
   6. HYDRATION TRACKER
   -------------------------------------------------------------------------- */
let currentWater = 2;

function changeWater(amount) {
    const countElem = document.getElementById('waterCount');
    if (!countElem) return;

    currentWater = Math.max(0, currentWater + amount);
    countElem.textContent = currentWater;

    const statusElem = document.getElementById('waterStatus');
    if (!statusElem) return;

    if (currentWater >= 5) {
        statusElem.textContent = `🔥 Super Hydrated! ${currentWater} Bottles completed today! Keep going! 💧`;
        if (amount > 0) showToast(`💧 Great Job! ${currentWater} Bottles of Water Completed!`);
    } else if (currentWater >= 2) {
        statusElem.textContent = `✅ Minimum Target Met (${currentWater} Bottles)! Drink as much more as you can! 💧`;
        if (amount > 0) showToast(`💧 Bottle ${currentWater} finished! Stay hydrated!`);
    } else {
        statusElem.textContent = `⚠️ Minimum target is 2 bottles! Drink ${2 - currentWater} more bottle(s) to reach minimum! 💧`;
    }
}

/* --------------------------------------------------------------------------
   7. BEDTIME THEME TOGGLE
   -------------------------------------------------------------------------- */
function initBedtimeToggle() {
    const toggleBtn = document.getElementById('bedtimeToggle');

    // Restore persisted Bedtime Mode state from localStorage across all pages
    const savedState = localStorage.getItem('bedtimeMode');
    if (savedState === 'enabled') {
        document.documentElement.classList.add('bedtime-mode');
        document.body.classList.add('bedtime-mode');
        if (toggleBtn) {
            toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i> <span class="btn-text">Day Mode</span>`;
        }
    }

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isBedtime = document.documentElement.classList.toggle('bedtime-mode');
        document.body.classList.toggle('bedtime-mode', isBedtime);

        if (isBedtime) {
            localStorage.setItem('bedtimeMode', 'enabled');
            toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i> <span class="btn-text">Day Mode</span>`;
            showToast("🌙 Bedtime Mode Persistent. Sweet dreams Laxu & Nikki!");
        } else {
            localStorage.setItem('bedtimeMode', 'disabled');
            toggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i> <span class="btn-text">Bedtime Mode</span>`;
            showToast("☀️ Day Mode Activated. Good Morning Laxu & Nikki!");
        }
    });
}

/* --------------------------------------------------------------------------
   8. ROUTINE CHECKLIST CELEBRATIONS
   -------------------------------------------------------------------------- */
function initRoutineChecklist() {
    const checkboxes = document.querySelectorAll('.care-checkbox');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
            if (e.target.checked) {
                const labelText = e.target.closest('.check-item').querySelector('.check-label').textContent;
                showToast(`❤️ Completed: ${labelText}`);
            }
        });
    });
}

/* --------------------------------------------------------------------------
   9. FUTURE PLANS GOAL MANAGER
   -------------------------------------------------------------------------- */
function addNewFutureGoal() {
    const catElem = document.getElementById('goalCategory');
    const textElem = document.getElementById('goalText');
    if (!catElem || !textElem) return;

    const category = catElem.value;
    const text = textElem.value.trim();

    if (!text) {
        showToast("Please enter your dream or plan!");
        return;
    }

    let targetGridId = 'travelGrid';
    if (category === 'What to Buy') targetGridId = 'buyGrid';
    if (category === 'What to Do') targetGridId = 'todoGrid';

    const grid = document.getElementById(targetGridId);
    if (!grid) return;

    const label = document.createElement('label');
    label.className = 'check-item';
    label.innerHTML = `
        <input type="checkbox" class="care-checkbox">
        <span class="checkmark"></span>
        <span class="check-label">${text} ✨</span>
    `;

    grid.appendChild(label);

    label.querySelector('.care-checkbox').addEventListener('change', (e) => {
        if (e.target.checked) {
            showToast(`🎉 Achieved: ${text}`);
        }
    });

    textElem.value = '';
    showToast(`🌟 Added to "${category}" in Laxu & Nikki's Future Plans!`);
}

/* --------------------------------------------------------------------------
   10. LOVE NOTES MANAGER
   -------------------------------------------------------------------------- */
function addNewLoveNote() {
    const authorElem = document.getElementById('noteAuthor');
    const textElem = document.getElementById('noteText');
    if (!authorElem || !textElem) return;

    const author = authorElem.value;
    const text = textElem.value.trim();

    if (!text) {
        showToast("Please write a sweet message first!");
        return;
    }

    const grid = document.getElementById('notesGrid');
    if (!grid) return;

    const card = document.createElement('div');
    card.className = 'sticky-note note-pink';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';

    card.innerHTML = `
        <div class="note-header">
            <span class="note-from">${author} ❤️</span>
            <span class="note-date">Just Now</span>
        </div>
        <p class="note-body">"${text}"</p>
    `;

    grid.prepend(card);

    setTimeout(() => {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
    }, 50);

    textElem.value = '';
    showToast("💌 Love note posted successfully!");
}

/* --------------------------------------------------------------------------
   11. TOAST NOTIFICATIONS
   -------------------------------------------------------------------------- */
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-heart" style="color: #F43F5E;"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
