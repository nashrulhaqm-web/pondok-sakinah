// ============================================================================
// KONFIGURASI UTAMA ADMIN Pondok Sakinah
// Ganti nomor WhatsApp di bawah ini dengan nomor admin aktif (format 628xxx)
// ============================================================================

const ADMIN_WA = '6285172172065';

const FULL_ADDRESS =
  'Jl. Sungai Bulete No.22, Siengkang, Kec. Tempe, Kabupaten Wajo, Sulawesi Selatan 90914';

// Data galeri foto kamar & kamar mandi untuk Lightbox Modal
const ROOMS_DATA = {
  standar: {
    name: 'Kamar WC Dalam Pakai Kipas',
    photos: [],
  },
  deluxe: {
    name: 'Kamar WC Dalam + AC',
    photos: [],
  },
  vip: {
    name: 'Kamar WC Dalam + AC, Ruang Tamu, dan Dapur',
    photos: [
      {
        src: 'img/1784746854_WhatsApp Image 2026-01-06 at 08.39.55 (1).jpeg',
        caption: 'Kamar Lengkap — Ruang Tamu dan Fasilitas Dapur',
      },
      {
        src: 'img/1784746960_WhatsApp Image 2026-01-06 at 08.39.54 (1).jpeg',
        caption: 'Kamar Lengkap — WC Dalam dan AC',
      },
      {
        src: 'img/WhatsApp Image 2026-11-30 at 03.46.20.jpeg',
        caption: 'Kamar Lengkap — Fasilitas Dapur',
      }
    ],
  },
};

/**
 * Format angka menjadi mata uang Rupiah Indonesia (contoh: Rp 1.100.000)
 */
function formatRupiah(amount) {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

/**
 * Bangun URL WhatsApp dengan pemisah baris %0A yang rapi
 */
function buildWhatsAppUrl(lines) {
  const encodedText = lines.map((line) => encodeURIComponent(line)).join('%0A');
  return `https://wa.me/${ADMIN_WA}?text=${encodedText}`;
}

/**
 * Buka link WhatsApp Admin dengan pesan cepat
 */
function openQuickWhatsApp(customIntro) {
  const lines = [
    'Halo Admin *Pondok Sakinah* 👋',
    customIntro || 'Saya ingin menanyakan informasi ketersediaan kamar dan jadwal survei lokasi di Jl. Sungai Bulete No.22, Siengkang.',
    '',
    'Terima kasih!',
  ];
  const url = buildWhatsAppUrl(lines);
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll(
      'main section > div > div, #kamar article, #fasilitas .grid > div, #faq .faq-item'
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((element) => {
      element.setAttribute('data-scroll-reveal', '');
      revealObserver.observe(element);
    });
    document.documentElement.classList.add('scroll-reveal-ready');
  }

  // --------------------------------------------------------------------------
  // 1. THEME TOGGLE (LIGHT & DARK MODE WITH LOCALSTORAGE & SYSTEM DETECTION)
  // --------------------------------------------------------------------------
  const THEME_STORAGE_KEY = 'kosan-elisa-theme';
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      htmlEl.classList.add('dark');
    } else {
      htmlEl.classList.remove('dark');
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
    }
  }

  themeToggleBtn?.addEventListener('click', () => {
    const isDarkNow = htmlEl.classList.contains('dark');
    const nextTheme = isDarkNow ? 'light' : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (e) {
      // Abaikan jika penyimpanan dibatasi browser
    }
  });

  // Dengarkan perubahan tema sistem jika user belum memilih tema secara manual
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (event) => {
      try {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      } catch (e) {
        applyTheme(event.matches ? 'dark' : 'light');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. MOBILE NAVIGATION MENU
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    menuIconOpen?.classList.toggle('hidden', isOpen);
    menuIconClose?.classList.toggle('hidden', !isOpen);
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isCurrentlyHidden = mobileMenu?.classList.contains('hidden');
    setMobileMenuOpen(Boolean(isCurrentlyHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  // --------------------------------------------------------------------------
  // 3. TOMBOL WHATSAPP CEPAT (HERO, FOOTER, FLOATING MOBILE)
  // --------------------------------------------------------------------------
  document.getElementById('hero-wa-btn')?.addEventListener('click', () => {
    openQuickWhatsApp('Saya melihat website Pondok Sakinah dan ingin bertanya mengenai kamar yang tersedia bulan ini.');
  });

  document.getElementById('footer-wa-btn')?.addEventListener('click', () => {
    openQuickWhatsApp('Saya ingin bertanya informasi sewa kamar atau menjadwalkan survei di Pondok Sakinah.');
  });

  document.getElementById('mobile-wa-fab')?.addEventListener('click', () => {
    openQuickWhatsApp('Halo Admin, saya ingin tanya ketersediaan kamar di Pondok Sakinah.');
  });

  // --------------------------------------------------------------------------
  // 4. PILIH KAMAR & AUTO-SCROLL KE FORMULIR REGISTRASI
  // --------------------------------------------------------------------------
  const regRoomSelect = document.getElementById('reg-room');
  const regDurationSelect = document.getElementById('reg-duration');
  const regNotesInput = document.getElementById('reg-notes');
  const registrationSection = document.getElementById('registrasi');

  function selectRoomAndScroll(roomName) {
    if (regRoomSelect) {
      regRoomSelect.value = roomName;
      clearFieldError('reg-room', 'err-room');
      regRoomSelect.classList.remove('ring-pulse-highlight');
      // Paksa reflow agar animasi highlight berjalan ulang setiap kali dipilih
      void regRoomSelect.offsetWidth;
      regRoomSelect.classList.add('ring-pulse-highlight');
    }

    // Sinkronkan pilihan tipe kamar pada kalkulator
    const calcRoomSelect = document.getElementById('calc-room');
    if (calcRoomSelect) {
      calcRoomSelect.value = roomName;
      updateCalculator();
    }

    registrationSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('reg-name')?.focus({ preventScroll: true });
    }, 550);
  }

  document.querySelectorAll('.select-room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const roomName = btn.getAttribute('data-select-room');
      if (roomName) selectRoomAndScroll(roomName);
    });
  });

  // --------------------------------------------------------------------------
  // 5. LIGHTBOX GALERI MODAL (FOTO KAMAR & KAMAR MANDI)
  // --------------------------------------------------------------------------
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxThumbs = document.getElementById('lightbox-thumbs');
  const lightboxSelectBtn = document.getElementById('lightbox-select-btn');

  let activeRoomKey = 'standar';
  let activePhotoIdx = 0;

  function renderLightbox() {
    const room = ROOMS_DATA[activeRoomKey];
    if (!room) return;
    const photo = room.photos[activePhotoIdx] || room.photos[0];

    if (lightboxTitle) lightboxTitle.textContent = `Galeri ${room.name}`;
    if (lightboxCaption) lightboxCaption.textContent = photo.caption;
    if (lightboxImg) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.caption;
    }

    if (lightboxThumbs) {
      lightboxThumbs.innerHTML = '';
      room.photos.forEach((item, index) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.setAttribute('aria-label', `Tampilkan foto ${index + 1}`);
        thumbBtn.className = `w-16 h-11 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
          index === activePhotoIdx
            ? 'border-emerald-500 ring-2 ring-emerald-500/40'
            : 'border-transparent opacity-65 hover:opacity-100'
        }`;
        const thumbImg = document.createElement('img');
        thumbImg.src = item.src;
        thumbImg.alt = item.caption;
        thumbImg.className = 'w-full h-full object-cover';
        thumbBtn.appendChild(thumbImg);
        thumbBtn.addEventListener('click', () => {
          activePhotoIdx = index;
          renderLightbox();
        });
        lightboxThumbs.appendChild(thumbBtn);
      });
    }
  }

  function openLightbox(roomKey, startIndex = 0) {
    if (!ROOMS_DATA[roomKey] || !lightboxModal) return;
    activeRoomKey = roomKey;
    activePhotoIdx = startIndex;
    renderLightbox();
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('lightbox-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('lightbox-open');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    const room = ROOMS_DATA[activeRoomKey];
    if (!room) return;
    const total = room.photos.length;
    activePhotoIdx = (activePhotoIdx + delta + total) % total;
    renderLightbox();
  }

  document.querySelectorAll('.lightbox-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const roomKey = trigger.getAttribute('data-room-id');
      if (roomKey) openLightbox(roomKey, 0);
    });
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const roomKey = trigger.getAttribute('data-room-id');
        if (roomKey) openLightbox(roomKey, 0);
      }
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => stepLightbox(1));

  lightboxModal?.addEventListener('click', (event) => {
    if (event.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (lightboxModal?.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });

  lightboxSelectBtn?.addEventListener('click', () => {
    const room = ROOMS_DATA[activeRoomKey];
    closeLightbox();
    if (room) selectRoomAndScroll(room.name);
  });

  // --------------------------------------------------------------------------
  // 6. KALKULATOR SIMULASI ESTIMASI BIAYA SEWA
  // --------------------------------------------------------------------------
  const calcRoomSelect = document.getElementById('calc-room');
  const calcDurationBtns = document.querySelectorAll('.calc-duration-btn');

  let selectedDuration = { unit: 'month', count: 6 };

  function styleDurationButtons() {
    calcDurationBtns.forEach((btn) => {
      const unit = btn.getAttribute('data-unit');
      const count = Number(btn.getAttribute('data-count'));
      const isActive = unit === selectedDuration.unit && count === selectedDuration.count;
      if (isActive) {
        btn.classList.add(
          'border-emerald-500',
          'bg-emerald-50',
          'dark:bg-emerald-500/15',
          'text-[#064E3B]',
          'dark:text-emerald-400'
        );
        btn.classList.remove(
          'border-[#E2E8F0]',
          'dark:border-[#1E352B]',
          'bg-[#F8FAFC]',
          'dark:bg-[#090D0B]',
          'text-[#0F172A]',
          'dark:text-[#F1F5F9]'
        );
      } else {
        btn.classList.remove(
          'border-emerald-500',
          'bg-emerald-50',
          'dark:bg-emerald-500/15',
          'text-[#064E3B]',
          'dark:text-emerald-400'
        );
        btn.classList.add(
          'border-[#E2E8F0]',
          'dark:border-[#1E352B]',
          'bg-[#F8FAFC]',
          'dark:bg-[#090D0B]',
          'text-[#0F172A]',
          'dark:text-[#F1F5F9]'
        );
      }
    });
  }

  function updateCalculator() {
    if (!calcRoomSelect) return;
    const selectedOption = calcRoomSelect.options[calcRoomSelect.selectedIndex];
    const roomName = selectedOption.value;
    const monthlyRoomPrice = Number(selectedOption.getAttribute('data-price')) || 0;
    const dailyRoomPrice = Number(selectedOption.getAttribute('data-daily-price')) || 0;
    const { unit, count } = selectedDuration;
    const duration = unit === 'day' ? `${count} Hari` : `${count} Bulan`;
    const baseTotal = unit === 'day' ? dailyRoomPrice * count : monthlyRoomPrice * count;
    const grandTotal = baseTotal;
    const unitRate =
      unit === 'day'
        ? `${formatRupiah(dailyRoomPrice)} / hari`
        : `${formatRupiah(monthlyRoomPrice)} / bulan`;

    const setElText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setElText('calc-summary-room', roomName);
    setElText('calc-summary-duration', unit === 'month' && count === 12 ? '1 Tahun (12 Bulan)' : duration);
    setElText('calc-summary-base', formatRupiah(baseTotal));
    setElText('calc-summary-total', formatRupiah(grandTotal));
    setElText('calc-summary-unit-rate', `Tarif ${unitRate}`);

    return { roomName, duration, grandTotal };
  }

  calcDurationBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDuration = {
        unit: btn.getAttribute('data-unit') || 'month',
        count: Number(btn.getAttribute('data-count')) || 1,
      };
      styleDurationButtons();
      updateCalculator();
    });
  });

  calcRoomSelect?.addEventListener('change', updateCalculator);
  document.getElementById('apply-calc-btn')?.addEventListener('click', () => {
    const summary = updateCalculator();
    if (!summary) return;

    if (regDurationSelect) {
      regDurationSelect.value = summary.duration;
    }
    if (regNotesInput) {
      regNotesInput.value = `Estimasi biaya sewa ${summary.duration}: ${formatRupiah(summary.grandTotal)}. Mohon konfirmasi harga, diskon, dan fasilitas tambahan kepada admin.`;
    }
    selectRoomAndScroll(summary.roomName);
  });

  styleDurationButtons();
  updateCalculator();

  // --------------------------------------------------------------------------
  // 7. SALIN ALAMAT & NOMOR REKENING (COPY TO CLIPBOARD)
  // --------------------------------------------------------------------------
  /**
   * Pasang event klik salin teks ke clipboard dengan fallback dan umpan balik label.
   */
  function setupCopyButton(buttonId, labelId, textToCopy, successLabel) {
    const btn = document.getElementById(buttonId);
    const labelEl = document.getElementById(labelId);
    if (!btn || !labelEl) return;

    const defaultLabel = labelEl.textContent;
    let timeoutId = null;

    btn.addEventListener('click', async () => {
      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(textToCopy);
          copied = true;
        } catch (e) {
          copied = false;
        }
      }

      if (!copied) {
        const tempArea = document.createElement('textarea');
        tempArea.value = textToCopy;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        document.body.appendChild(tempArea);
        tempArea.select();
        try {
          copied = document.execCommand('copy');
        } catch (e) {
          copied = false;
        }
        document.body.removeChild(tempArea);
      }

      if (copied) {
        labelEl.textContent = successLabel;
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          labelEl.textContent = defaultLabel;
        }, 2500);
      }
    });
  }

  setupCopyButton('copy-address-btn', 'copy-address-label', FULL_ADDRESS, 'Alamat Tersalin ✓');

  // --------------------------------------------------------------------------
  // 8. FAQ ACCORDION (SMOOTH OPEN/CLOSE)
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('#faq-accordion .faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';

      // Tutup item lain agar tampilan tetap rapi
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.setAttribute('data-open', 'false');
          otherItem.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });

      const nextState = !isOpen;
      item.setAttribute('data-open', String(nextState));
      trigger.setAttribute('aria-expanded', String(nextState));
    });
  });

  // --------------------------------------------------------------------------
  // 9. FORMULIR REGISTRASI & INTEGRASI WHATSAPP
  // --------------------------------------------------------------------------
  const regForm = document.getElementById('registration-form');
  const regDateInput = document.getElementById('reg-date');
  const formFeedback = document.getElementById('form-feedback');
  const waFallbackLink = document.getElementById('wa-fallback-link');

  // Atur tanggal minimum hari ini agar user tidak memilih tanggal lampau
  if (regDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    regDateInput.min = todayStr;
    if (!regDateInput.value) {
      regDateInput.value = todayStr;
    }
  }

  function showFieldError(inputId, errorId, message) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.add('border-rose-500', 'dark:border-rose-500');
    }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  function clearFieldError(inputId, errorId) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.remove('border-rose-500', 'dark:border-rose-500');
    }
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  const requiredFieldMap = [
    { id: 'reg-name', err: 'err-name', label: 'Nama Lengkap' },
    { id: 'reg-phone', err: 'err-phone', label: 'Nomor HP / WhatsApp' },
    { id: 'reg-status', err: 'err-status', label: 'Status Penghuni' },
    { id: 'reg-room', err: 'err-room', label: 'Pilihan Tipe Kamar' },
    { id: 'reg-purpose', err: 'err-purpose', label: 'Keperluan' },
    { id: 'reg-date', err: 'err-date', label: 'Tanggal Masuk / Survei' },
    { id: 'reg-duration', err: 'err-duration', label: 'Durasi Sewa' },
  ];

  // Bersihkan error secara otomatis saat user mengisi ulang field
  requiredFieldMap.forEach(({ id, err }) => {
    const el = document.getElementById(id);
    const eventName = el?.tagName === 'SELECT' || el?.type === 'date' ? 'change' : 'input';
    el?.addEventListener(eventName, () => clearFieldError(id, err));
  });

  function formatTanggalIndonesia(isoDate) {
    if (!isoDate) return '-';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    const monthIndex = Number(parts[1]) - 1;
    const monthName = months[monthIndex] || parts[1];
    return `${Number(parts[2])} ${monthName} ${parts[0]}`;
  }

  regForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidEl = null;
    let hasError = false;

    requiredFieldMap.forEach(({ id, err, label }) => {
      const el = document.getElementById(id);
      const val = (el?.value || '').trim();
      clearFieldError(id, err);

      if (!val) {
        showFieldError(id, err, `${label} wajib diisi.`);
        if (!firstInvalidEl) firstInvalidEl = el;
        hasError = true;
      } else if (id === 'reg-phone') {
        const digitsOnly = val.replace(/\D/g, '');
        if (digitsOnly.length < 9 || digitsOnly.length > 15) {
          showFieldError(id, err, 'Masukkan nomor HP / WhatsApp yang valid (9–15 digit).');
          if (!firstInvalidEl) firstInvalidEl = el;
          hasError = true;
        }
      }
    });

    if (hasError) {
      firstInvalidEl?.focus();
      return;
    }

    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const status = document.getElementById('reg-status').value;
    const room = document.getElementById('reg-room').value;
    const purpose = document.getElementById('reg-purpose').value;
    const rawDate = document.getElementById('reg-date').value;
    const formattedDate = formatTanggalIndonesia(rawDate);
    const duration = document.getElementById('reg-duration').value;
    const notes = (document.getElementById('reg-notes')?.value || '').trim();

    const messageLines = [
      'Halo Admin *Pondok Sakinah*,',
      'Saya ingin mengajukan pendaftaran / konfirmasi kamar melalui website resmi:',
      '',
      `*Nama Lengkap:* ${name}`,
      `*No. HP / WhatsApp:* ${phone}`,
      `*Status:* ${status}`,
      `*Pilihan Tipe Kamar:* ${room}`,
      `*Keperluan:* ${purpose}`,
      `*Rencana Tanggal:* ${formattedDate}`,
      `*Durasi Sewa:* ${duration}`,
      `*Catatan Tambahan:* ${notes || '-'}`,
      '',
      'Mohon informasi ketersediaan & arahan selanjutnya. Terima kasih!',
    ];

    const waUrl = buildWhatsAppUrl(messageLines);

    if (waFallbackLink) waFallbackLink.href = waUrl;
    formFeedback?.classList.remove('hidden');

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  // Tahun dinamis di footer
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
});
