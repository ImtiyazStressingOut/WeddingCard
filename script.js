function handleCardImgFallback(imgEl) {
            imgEl.onerror = null;
            imgEl.src = 'https://placehold.co/706x1000/f6e1ff/6a7a52?text=Template+Wedding+Card+By+Imtiyaz.png';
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

        /* audio */
        let isMusicPlaying = false;
        let hasStarted = false;
        const START_TIME = 0;

// Point this to your local file or external URL
        const bgMusic = new Audio('music/Kisah Cinta Kita - HAFIZ SUIP [ Lirik ]].mp3');
        bgMusic.loop = true;   // Loops automatically when the track ends
        bgMusic.volume = 0.6;  // Adjust volume (0.0 to 1.0)


        function startAmbientMusic() {
            if (isMusicPlaying) return;

            if(!hasStarted){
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
            // bgMusic.currentTime = 0; 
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

        /* Photo lightbox logic */
        const galleryItems = [
            { src: 'https://placehold.co/600x750/f6e1ff/6a7a52?text=PHOTO+1', caption: 'PHOTO CAPTION 1' },
            { src: 'https://placehold.co/600x750/edd0fa/6a7a52?text=PHOTO+2', caption: 'PHOTO CAPTION 2' },
            { src: 'https://placehold.co/600x750/edd0fa/6a7a52?text=PHOTO+3', caption: 'PHOTO CAPTION 3' },
            { src: 'https://placehold.co/600x750/f6e1ff/6a7a52?text=PHOTO+4', caption: 'PHOTO CAPTION 4' }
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

        /* Petal effect */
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

            const petals = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                rx: Math.random() * 3.5 + 2,
                ry: Math.random() * 2 + 1.2,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.02,
                vx: (Math.random() - 0.5) * 0.4,
                vy: Math.random() * 0.45 + 0.15,
                alpha: Math.random() * 0.45 + 0.2
            }));

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                petals.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.angle += p.spin;

                    if (p.y > canvas.height + 10) {
                        p.y = -10;
                        p.x = Math.random() * canvas.width;
                    }
                    if (p.x < -10) p.x = canvas.width + 10;
                    if (p.x > canvas.width + 10) p.x = -10;

                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.angle);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(163, 94, 201, ${p.alpha})`;
                    ctx.fill();
                    ctx.restore();
                });
                requestAnimationFrame(animate);
            }
            animate();
        }

        window.onload = function() {
            initPetalParticles('coverCanvas', 26);
            initPetalParticles('ambientCanvas', 18);
            triggerScrollReveal();
        };
