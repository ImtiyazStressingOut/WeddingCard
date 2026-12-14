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
document.getElementById('openInvitationBtn').addEventListener('click', () => {
    const cover = document.getElementById('coverOverlay');
    cover.style.opacity = '0';
    cover.style.transform = 'scale(1.04)';
    cover.style.pointerEvents = 'none';

    startAmbientMusic();

    setTimeout(() => {
        cover.style.display = 'none';
        triggerScrollReveal();
    }, 850);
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

/* Photo Lightbox Logic */
const galleryItems = [
    { src: 'https://placehold.co/600x750/DBC7B4/442B1D?text=PHOTO+1', caption: 'PHOTO CAPTION 1' },
    { src: 'https://placehold.co/600x750/E6D4C3/641C2A?text=PHOTO+2', caption: 'PHOTO CAPTION 2' },
    { src: 'https://placehold.co/600x750/E6D4C3/641C2A?text=PHOTO+3', caption: 'PHOTO CAPTION 3' },
    { src: 'https://placehold.co/600x750/DBC7B4/442B1D?text=PHOTO+4', caption: 'PHOTO CAPTION 4' }
];

function openLightbox(index) {
    const modal = document.getElementById('lightboxModal');
    document.getElementById('lightboxImg').src = galleryItems[index].src;
    document.getElementById('lightboxCaption').textContent = galleryItems[index].caption;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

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

/* White Rose Petal Particles */
function initPetalParticles(canvasId, count = 22) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createPetal(randomY = true) {
        const size = Math.random() * 6 + 7; // 7px to 13px rose petals
        return {
            x: Math.random() * canvas.width,
            y: randomY ? Math.random() * canvas.height : -size - 10,
            size,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.025,
            vx: (Math.random() - 0.5) * 0.35,
            vy: Math.random() * 0.5 + 0.25,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: Math.random() * 0.015 + 0.01,
            swayAmp: Math.random() * 0.45 + 0.2,
            tilt: Math.random() * 0.25 + 0.72,
            alpha: Math.random() * 0.35 + 0.55
        };
    }

    const petals = Array.from({ length: count }, () => createPetal(true));

    function drawRosePetal(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, p.tilt);
        ctx.globalAlpha = p.alpha;

        const s = p.size;

        // Soft white rose petal gradient with warm ivory edge
        const grad = ctx.createRadialGradient(0, -s * 0.15, s * 0.08, 0, 0, s);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.7, '#FFFDFB');
        grad.addColorStop(1, '#F2E4D8');

        ctx.fillStyle = grad;
        ctx.beginPath();
        // Tapered petal base curving into a heart-notched rose petal tip
        ctx.moveTo(0, s * 0.65);
        ctx.bezierCurveTo(-s * 0.95, s * 0.35, -s * 0.95, -s * 0.65, -s * 0.14, -s * 0.75);
        ctx.quadraticCurveTo(0, -s * 0.62, s * 0.14, -s * 0.75);
        ctx.bezierCurveTo(s * 0.95, -s * 0.65, s * 0.95, s * 0.35, 0, s * 0.65);
        ctx.closePath();
        ctx.fill();

        // Subtle center petal vein
        ctx.strokeStyle = 'rgba(155, 124, 114, 0.22)';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.5);
        ctx.quadraticCurveTo(s * 0.05, 0, 0, -s * 0.52);
        ctx.stroke();

        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => {
            p.swayPhase += p.swaySpeed;
            p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
            p.y += p.vy;
            p.angle += p.spin;

            if (p.y > canvas.height + 16) {
                Object.assign(p, createPetal(false));
            }
            if (p.x < -16) p.x = canvas.width + 16;
            if (p.x > canvas.width + 16) p.x = -16;

            drawRosePetal(p);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

window.onload = function () {
    initPetalParticles('coverCanvas', 26);
    initPetalParticles('ambientCanvas', 18);
    triggerScrollReveal();
};
