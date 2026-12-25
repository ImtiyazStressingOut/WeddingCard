function handleCardImgFallback(imgEl) {
    imgEl.onerror = null;
    imgEl.src = 'https://placehold.co/706x1000/DBC7B4/442B1D?text=Template+Wedding+Card+By+Imtiyaz.png';
}

/* Toast Message */
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toastBox');
    document.getElementById('toastText').textContent = message;
    toast.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
        toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3000);
}

/* Audio */
let isMusicPlaying = false;
let hasStarted = false;
const START_TIME = 0;

// Point this to your local file or external URL
const bgMusic = new Audio('music/Kisah Cinta Kita - HAFIZ SUIP [ Lirik ]].mp3');
bgMusic.loop = true;   // Loops automatically when the track ends
bgMusic.volume = 0.6;  // Adjust volume (0.0 to 1.0)

function startAmbientMusic() {
    if (isMusicPlaying) return;

    if (!hasStarted) {
        bgMusic.currentTime = START_TIME;
        hasStarted = true;
    }

    bgMusic.play()
        .then(() => {
            isMusicPlaying = true;
            updateMusicUI(true);
        })
        .catch(e => {
            console.warn('Audio unavailable:', e);
        });
}

function stopAmbientMusic() {
    isMusicPlaying = false;
    bgMusic.pause();
    updateMusicUI(false);
}

function toggleMusic() {
    if (isMusicPlaying) {
        stopAmbientMusic();
        showToast('Music paused');
    } else {
        startAmbientMusic();
        showToast('Playing background music');
    }
}

function updateMusicUI(playing) {
    const wrapper = document.getElementById('musicIconWrapper');
    const icon = document.getElementById('musicIcon');
    const label = document.getElementById('musicStatusText');

    if (playing) {
        wrapper.classList.add('animate-spin-slow', 'bg-lavenderBg');
        icon.className = 'fa-solid fa-compact-disc text-[10px] text-orchidDark';
        label.textContent = 'Playing';
    } else {
        wrapper.classList.remove('animate-spin-slow', 'bg-lavenderBg');
        icon.className = 'fa-solid fa-volume-xmark text-[10px] text-sageText';
        label.textContent = 'Muted';
    }
}

/* Cover Overlay Transition */
document.body.classList.add('cover-locked');

document.getElementById('openInvitationBtn').addEventListener('click', () => {
    const cover = document.getElementById('coverOverlay');
    if (cover.classList.contains('is-opening')) return;

    // 1. Trigger curtain split + card lift + main invitation reveal
    cover.classList.add('is-opening');
    cover.style.pointerEvents = 'none';
    document.body.classList.remove('cover-locked');

    // 2. Start background music
    startAmbientMusic();

    // 3. Remove overlay after animation finishes
    setTimeout(() => {
        cover.style.display = 'none';
        triggerScrollReveal();
    }, 1150);
});         

/* CountDown Timer */
// 02 January 2027, 11:00 AM Malaysia time (UTC+8)
const targetWeddingDate = new Date('2027-01-02T11:00:00+08:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetWeddingDate - now;

    if (distance <= 0) {
        document.getElementById('cdDays').textContent = '00';
        document.getElementById('cdHours').textContent = '00';
        document.getElementById('cdMinutes').textContent = '00';
        document.getElementById('cdSeconds').textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* Generated Download */
document.getElementById('downloadIcsBtn').addEventListener('click', () => {
    // Times are in UTC: 11:00 AM - 05:00 PM Malaysia time (UTC+8)
    const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Wedding Invitation//EN',
        'BEGIN:VEVENT',
        'UID:wedding-asyerra-junior-20270102@invite.local',
        'DTSTAMP:20261214T000000Z',
        'DTSTART:20270102T030000Z',
        'DTEND:20270102T090000Z',
        'SUMMARY:Wedding of Nurul Asyerra & Junior Josuah',
        'DESCRIPTION:Kindly join us for the wedding of Nurul Asyerra & Junior Josuah.',
        'LOCATION:Dewan Tun Hamdan Tamparuli\\, Jalan Pekan Tamparuli\\, 89250 Tamparuli\\, Sabah\\, Malaysia',
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'Wedding_Invitation_Asyerra_Junior.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Calendar invite (.ics) downloaded!');
});

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

/* Bottom Sheet Modal */
let modalHideTimers = {};
let backdropHideTimer = null;

function openModal(modalId) {
    const backdrop = document.getElementById('modalBackdrop');
    const modal = document.getElementById(modalId);
    if (!modal) return;

    // Cancel any pending hide timers so modals never snap shut after opening
    clearTimeout(backdropHideTimer);
    Object.keys(modalHideTimers).forEach(id => clearTimeout(modalHideTimers[id]));

    // Close any other open modal immediately
    ['directionModal', 'contactModal'].forEach(id => {
        if (id !== modalId) {
            const other = document.getElementById(id);
            if (other) {
                other.classList.add('translate-y-full', 'hidden');
            }
        }
    });

    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => backdrop.classList.remove('opacity-0'));

    modal.classList.remove('hidden');
    requestAnimationFrame(() => modal.classList.remove('translate-y-full'));
}

function closeAllModals(hideBackdrop = true) {
    const modals = ['directionModal', 'contactModal'];
    modals.forEach(id => {
        const m = document.getElementById(id);
        if (m) {
            m.classList.add('translate-y-full');
            clearTimeout(modalHideTimers[id]);
            modalHideTimers[id] = setTimeout(() => m.classList.add('hidden'), 300);
        }
    });

    if (hideBackdrop) {
        const backdrop = document.getElementById('modalBackdrop');
        backdrop.classList.add('opacity-0');
        clearTimeout(backdropHideTimer);
        backdropHideTimer = setTimeout(() => backdrop.classList.add('hidden'), 300);
    }
}

/* Copy Address */
function copyAddress() {
    const venue = document.getElementById('modalVenueName').textContent.trim();
    const addr = document.getElementById('modalVenueAddress').textContent.trim();
    const address = `${venue}, ${addr}`;
    const tempInput = document.createElement('textarea');
    tempInput.value = address;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Address copied to clipboard!');
}

/* Scroll Reveal */
function triggerScrollReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(sec => observer.observe(sec));
}

/* Non-Squashing Rose Petal Spawner (#762238) */
function initPetalParticles(containerId, count = 20) {
    const target = document.getElementById(containerId);
    if (!target) return;

    // Replace canvas or use container directly with a dedicated petal layer
    let layer = target.parentElement.querySelector(`.petal-layer[data-for="${containerId}"]`);
    if (!layer) {
        layer = document.createElement('div');
        layer.className = 'petal-layer';
        layer.dataset.for = containerId;

        if (target.tagName === 'CANVAS') {
            target.style.display = 'none';
            target.insertAdjacentElement('afterend', layer);
        } else {
            target.appendChild(layer);
        }
    }
    layer.innerHTML = '';

    const petals = Array.from({ length: count }, () => {
        const el = document.createElement('div');
        el.className = 'rose-petal';

        const size = Math.random() * 6 + 11; // 11px - 17px
        el.style.width = `${size}px`;
        el.style.height = `${Math.round(size * 1.15)}px`;
        el.style.opacity = (Math.random() * 0.25 + 0.55).toFixed(2);

        layer.appendChild(el);

        return {
            el,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.45,
            vy: Math.random() * 0.55 + 0.3,
            rot: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 1.2,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: Math.random() * 0.02 + 0.01
        };
    });

    function step() {
        const w = window.innerWidth;
        const h = window.innerHeight;

        for (const p of petals) {
            p.sway += p.swaySpeed;
            p.x += p.vx + Math.sin(p.sway) * 0.45;
            p.y += p.vy;
            p.rot += p.vRot;

            if (p.y > h + 30) {
                p.y = -24;
                p.x = Math.random() * w;
            }
            if (p.x < -30) p.x = w + 24;
            if (p.x > w + 30) p.x = -24;

            p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.rot.toFixed(1)}deg)`;
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

window.onload = function () {
    initPetalParticles('coverCanvas', 26);
    initPetalParticles('ambientCanvas', 18);
    triggerScrollReveal();
};

/* Print / Save as PDF: make the page exactly as tall as the invitation.
   Margin 0 also removes the browser's date and title line. */
function setPrintPageSize() {
    document.body.classList.add('printing');
    const rect = document.getElementById('mainInvitation').getBoundingClientRect();
    const width = Math.ceil(rect.width);
    const height = Math.ceil(rect.height) + 24;
    document.body.classList.remove('printing');

    let style = document.getElementById('printPageSize');
    if (!style) {
        style = document.createElement('style');
        style.id = 'printPageSize';
        document.head.appendChild(style);
    }

    // The height is locked, so nothing can spill onto a second page
    style.textContent = `
        @page { size: ${width}px ${height}px; margin: 0; }
        @media print {
            html, body { height: ${height}px !important; overflow: hidden !important; }
        }
    `;
}

function printInvitation() {
    setPrintPageSize();
    window.print();
}
