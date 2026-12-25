/**
 * GENIE UNISEX SALON — Interactive UI & WhatsApp Automation Engine
 */

const SALON_CONFIG = {
  brandName: 'Genie Unisex Salon (जीनी यूनिसेक्स सैलून)',
  whatsappNumber: '919598869886',
  displayPhone: '+91 95988 69886',
  address: '5/3, Vipul Khand 4, Near SRS Mall, Gomti Nagar, Lucknow, UP 226010',
  mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0x399be3d27d47b627:0x9241bd7af34cf770?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
  hours: 'Mon – Sun: 10:00 AM – 10:00 PM',
};

const SERVICE_CATALOG = {
  'Facial & Skin Care': {
    tagline: 'Radiant, balanced & deeply cleansed skin',
    highlights: [
      'Signature Glow & Gold / Diamond Facials',
      'Deep Pore Cleanup & De-Tan Rituals',
      'Hydrating & Anti-Aging Skin Therapies (Men & Women)',
    ],
  },
  'Hair Styling & Cuts': {
    tagline: 'Precision unisex cuts, color & silky smooth texture',
    highlights: [
      'Custom Haircuts, Blow-Dry & Occasion Styling',
      'Global Hair Color, Balayage & Highlights',
      'Keratin, Hair Botox & Deep Nourishing Hair Spa',
    ],
  },
  'Bridal & Party Makeup': {
    tagline: 'Camera-ready elegance tailored to your features',
    highlights: [
      'HD & Airbrush Bridal Makeup + Draping',
      'Engagement, Reception & Sangeet Glam',
      'Groom Makeover & Party Makeup Packages',
    ],
  },
  'Manicure & Pedicure': {
    tagline: 'Relaxing hand & foot care with sanitized tools',
    highlights: [
      'Classic & Luxury Spa Manicure / Pedicure',
      'Heel Repair & Aromatherapy Foot Soak',
      'Long-Wear Gel Polish & Nail Art',
    ],
  },
  'Spa & Wellness Rituals': {
    tagline: 'Calm your body and restore inner balance',
    highlights: [
      'De-Stress Aromatherapy & Relaxing Body Spa',
      'Head, Neck & Shoulder Tension Relief',
      'Pre-Bridal & Couple Wellness Sessions',
    ],
  },
  'Cosmetology & Grooming': {
    tagline: 'Everyday polish & precision grooming for all',
    highlights: [
      'Precision Eyebrow Threading & Gentle Waxing',
      'Beard Shaping, Trim & Express Men’s Facials',
      'Customized Skin Rejuvenation Consultations',
    ],
  },
};

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBookingDateDefault();
  initGalleryCarousel();
  initServiceCards();
  initOffersModal();
  initBookingForm();
  initWhatsAppConcierge();
});

/* ==========================================================================
   Navigation & Smooth Dropdowns
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const dropdown = document.getElementById('servicesDropdown');
  const dropdownBtn = dropdown?.querySelector('.nav-dropdown-btn');

  mobileToggle?.addEventListener('click', () => {
    header.classList.toggle('mobile-open');
  });

  dropdownBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    dropdownBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', () => {
    dropdown?.classList.remove('open');
    dropdownBtn?.setAttribute('aria-expanded', 'false');
  });

  // Pre-select service when clicking from dropdown
  document.querySelectorAll('[data-service-select]').forEach((link) => {
    link.addEventListener('click', () => {
      const svc = link.getAttribute('data-service-select');
      const selectEl = document.getElementById('serviceSelect');
      if (selectEl && svc) selectEl.value = svc;
      header.classList.remove('mobile-open');
      dropdown?.classList.remove('open');
    });
  });

  document.querySelectorAll('.nav-links a').forEach((a) => {
    a.addEventListener('click', () => header.classList.remove('mobile-open'));
  });

  document.getElementById('heroWhatsappBtn')?.addEventListener('click', () => {
    openWhatsAppConciergeWithIntent('book');
  });
}

/* ==========================================================================
   Gallery Carousel
   ========================================================================== */
function initGalleryCarousel() {
  const track = document.getElementById('galleryTrack');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const dotsWrap = document.getElementById('galleryDots');
  if (!track || !dotsWrap) return;

  const items = Array.from(track.children);
  let index = 0;

  function visibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 920) return 2;
    if (window.innerWidth <= 1120) return 3;
    return 4;
  }

  function maxIndex() {
    return Math.max(0, items.length - visibleCount());
  }

  function renderDots() {
    const pages = maxIndex() + 1;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `gallery-dot ${i === index ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Gallery view ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goTo(newIndex) {
    const max = maxIndex();
    index = Math.max(0, Math.min(newIndex, max));
    const itemWidth = items[0].getBoundingClientRect().width;
    const gap = 16;
    track.style.transform = `translateX(-${index * (itemWidth + gap)}px)`;
    renderDots();
  }

  prevBtn?.addEventListener('click', () => {
    goTo(index <= 0 ? maxIndex() : index - 1);
  });

  nextBtn?.addEventListener('click', () => {
    goTo(index >= maxIndex() ? 0 : index + 1);
  });

  window.addEventListener('resize', () => goTo(index));
  renderDots();
}

/* ==========================================================================
   Modal Helpers
   ========================================================================== */
function openModal(title, bodyHtml) {
  const modal = document.getElementById('appModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  modal.classList.add('open');
}

function closeModal() {
  document.getElementById('appModal')?.classList.remove('open');
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('appModal');
  if (e.target === modal || e.target.closest('#modalCloseBtn')) {
    closeModal();
  }
});

/* ==========================================================================
   Service Cards -> Details + Instant WhatsApp Quick-Book
   ========================================================================== */
function initServiceCards() {
  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
      const serviceName = card.getAttribute('data-service');
      const details = SERVICE_CATALOG[serviceName];
      if (!details) return;

      const listHtml = details.highlights.map((item) => `<li>✓ ${escapeHtml(item)}</li>`).join('');
      const waMsg = `Namaste Genie Unisex Salon! ✨\nI would like to book or inquire about *${serviceName}*.\nPlease share available slots and pricing details.`;
      const waUrl = buildWhatsAppUrl(waMsg);

      openModal(
        serviceName,
        `
          <p style="color:#5A4554;font-size:0.9rem;margin-bottom:12px;">${escapeHtml(details.tagline)}</p>
          <ul style="list-style:none;display:grid;gap:8px;margin-bottom:18px;font-size:0.87rem;color:#2A1926;">
            ${listHtml}
          </ul>
          <div class="modal-actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa">
              Book on WhatsApp →
            </a>
            <button type="button" class="btn-gold" id="modalPreFillFormBtn">
              Fill Appointment Form
            </button>
          </div>
        `
      );

      document.getElementById('modalPreFillFormBtn')?.addEventListener('click', () => {
        const selectEl = document.getElementById('serviceSelect');
        if (selectEl) selectEl.value = serviceName;
        closeModal();
        document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('clientName')?.focus();
      });
    });
  });
}

/* ==========================================================================
   Special Offers & Gift Certificates Modal
   ========================================================================== */
function initOffersModal() {
  document.getElementById('exploreOffersBtn')?.addEventListener('click', () => {
    const tiers = [
      {
        title: 'Genie Gift Certificate',
        desc: 'Customizable salon & spa gift voucher for birthdays, anniversaries & festivals.',
        intent: 'I want to purchase a Genie Unisex Salon Gift Certificate.',
      },
      {
        title: 'Bridal & Groom Luxury Package',
        desc: 'Complete pre-bridal skin, hair spa, HD/Airbrush makeup & groom styling.',
        intent: 'Please share details for your Bridal & Groom Luxury Packages.',
      },
      {
        title: 'VIP Glow Membership',
        desc: 'Priority slots & exclusive seasonal privileges on monthly hair and skin care.',
        intent: 'I want to know more about the Genie VIP Glow Membership.',
      },
    ];

    const html = tiers
      .map((t) => {
        const url = buildWhatsAppUrl(`Namaste Genie Unisex Salon! 🎁\n${t.intent}`);
        return `
          <div class="offer-tier">
            <div>
              <h4>${escapeHtml(t.title)}</h4>
              <p>${escapeHtml(t.desc)}</p>
            </div>
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-wa" style="padding:9px 14px;font-size:0.78rem;flex-shrink:0;">
              Claim on WhatsApp
            </a>
          </div>
        `;
      })
      .join('');

    openModal('Gift Certificates & VIP Offers', html);
  });
}

/* ==========================================================================
   Appointment Form -> Automated WhatsApp Dispatch
   ========================================================================== */
function initBookingDateDefault() {
  const dateInput = document.getElementById('preferredDate');
  if (!dateInput) return;
  const today = new Date();
  const iso = today.toISOString().split('T')[0];
  dateInput.min = iso;
  dateInput.value = iso;
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const errorBox = document.getElementById('formError');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.style.display = 'none';

    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const date = document.getElementById('preferredDate').value;
    const time = document.getElementById('preferredTime').value;
    const note = document.getElementById('clientPreference').value.trim();

    if (!name || phone.replace(/\D/g, '').length < 10 || !service || !date) {
      errorBox.textContent = 'Please enter your name, a valid 10-digit phone number, service, and preferred date.';
      errorBox.style.display = 'block';
      return;
    }

    const refId = `GNY-${Math.floor(1000 + Math.random() * 9000)}`;
    const waMessage = [
      `*NEW APPOINTMENT REQUEST — ${SALON_CONFIG.brandName}*`,
      `Booking Ref: *${refId}*`,
      `--------------------------------`,
      `👤 *Client Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      `💆 *Service:* ${service}`,
      `📅 *Preferred Date:* ${date}`,
      `⏰ *Preferred Time:* ${time}`,
      note ? `📝 *Note:* ${note}` : null,
      `--------------------------------`,
      `📍 Branch: 5/3 Vipul Khand 4, Near SRS Mall, Gomti Nagar, Lucknow`,
      `Please confirm my slot. Thank you!`,
    ]
      .filter(Boolean)
      .join('\n');

    // Persist locally for convenience
    try {
      const history = JSON.parse(localStorage.getItem('genie_bookings') || '[]');
      history.unshift({ refId, name, phone, service, date, time, createdAt: new Date().toISOString() });
      localStorage.setItem('genie_bookings', JSON.stringify(history.slice(0, 5)));
    } catch (_) {
      // Ignore storage failures
    }

    const waUrl = buildWhatsAppUrl(waMessage);

    openModal(
      `Booking Ticket ${refId} Ready`,
      `
        <p style="font-size:0.88rem;color:#5A4554;">
          Your appointment message is formatted and ready to send directly to <strong>Genie Unisex Salon</strong> on WhatsApp (<strong>${SALON_CONFIG.displayPhone}</strong>):
        </p>
        <div class="wa-preview-box">${escapeHtml(waMessage)}</div>
        <div class="modal-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa">
            Send on WhatsApp Now →
          </a>
          <button type="button" class="btn-copy" id="copyBookingMsgBtn">
            Copy Message
          </button>
        </div>
        <p id="copyFeedback" style="font-size:0.78rem;color:#15803D;margin-top:10px;display:none;">
          ✓ Message copied! Paste it directly in WhatsApp if needed.
        </p>
      `
    );

    document.getElementById('copyBookingMsgBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(waMessage);
        const fb = document.getElementById('copyFeedback');
        if (fb) fb.style.display = 'block';
      } catch (_) {
        // Clipboard fallback ignored
      }
    });
  });
}

/* ==========================================================================
   Floating WhatsApp Concierge Automation Widget
   ========================================================================== */
function initWhatsAppConcierge() {
  const fab = document.getElementById('waFabBtn');
  const panel = document.getElementById('waChatPanel');
  const closeBtn = document.getElementById('waCloseBtn');
  const chatBody = document.getElementById('waChatBody');
  const customInput = document.getElementById('waCustomInput');
  const customSend = document.getElementById('waSendCustomBtn');

  if (!fab || !panel || !chatBody) return;

  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
  });

  closeBtn?.addEventListener('click', () => {
    panel.classList.remove('open');
  });

  chatBody.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-wa-intent]');
    if (!chip) return;
    handleConciergeIntent(chip.getAttribute('data-wa-intent'));
  });

  function sendCustomText() {
    const text = customInput?.value.trim();
    if (!text) return;
    customInput.value = '';
    appendMsg(text, 'user');
    const url = buildWhatsAppUrl(`Namaste Genie Unisex Salon! ✨\n${text}`);
    appendBotLaunchCard('Ready! Tap below to send this directly on WhatsApp:', url);
  }

  customSend?.addEventListener('click', sendCustomText);
  customInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendCustomText();
    }
  });
}

function openWhatsAppConciergeWithIntent(intent) {
  const panel = document.getElementById('waChatPanel');
  if (panel) panel.classList.add('open');
  handleConciergeIntent(intent);
}

function appendMsg(text, sender = 'bot') {
  const chatBody = document.getElementById('waChatBody');
  if (!chatBody) return;
  const div = document.createElement('div');
  div.className = `wa-msg ${sender === 'user' ? 'wa-msg-user' : 'wa-msg-bot'}`;
  div.innerHTML = escapeHtml(text).replace(/\n/g, '<br>');
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function appendBotLaunchCard(caption, waUrl, extraBtnHtml = '') {
  const chatBody = document.getElementById('waChatBody');
  if (!chatBody) return;
  const div = document.createElement('div');
  div.className = 'wa-msg wa-msg-bot';
  div.innerHTML = `
    <div style="margin-bottom:8px;">${escapeHtml(caption)}</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa" style="padding:8px 14px;font-size:0.78rem;">
        Continue to WhatsApp →
      </a>
      ${extraBtnHtml}
    </div>
  `;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function handleConciergeIntent(intent) {
  const map = {
    book: {
      user: '📅 I want to book an appointment',
      reply: 'Great! You can either fill your details in our booking form or launch WhatsApp right now to pick Today / Tomorrow slot.',
      wa: 'Namaste Genie Unisex Salon! 📅\nI would like to book an appointment.\nPreferred Day: Today / Tomorrow\nPlease share available time slots.',
    },
    bridal: {
      user: '👰 Bridal / Party Makeup inquiry',
      reply: 'Our Bridal & Party Makeup team specializes in HD & Airbrush looks! Tap below to get bridal package quotes on WhatsApp.',
      wa: 'Namaste Genie Unisex Salon! 👰\nI am inquiring about Bridal / Party Makeup packages and availability.',
    },
    hair: {
      user: '✂️ Hair & Keratin Quote',
      reply: 'We offer precision unisex cuts, global color, highlights & keratin spa. Message us on WhatsApp for tailored pricing:',
      wa: 'Namaste Genie Unisex Salon! ✂️\nCould you share pricing for Hair Cut, Hair Color & Keratin / Hair Spa?',
    },
    offers: {
      user: '🎁 Gift Cards & Offers',
      reply: 'Gift vouchers & VIP packages are available all week! Connect on WhatsApp to customize yours:',
      wa: 'Namaste Genie Unisex Salon! 🎁\nI would like to know about your current Offers, Gift Certificates & Membership plans.',
    },
    location: {
      user: '📍 Location & Timings',
      reply: `We are at 5/3, Vipul Khand 4, Near SRS Mall, Gomti Nagar, Lucknow (Open 10 AM – 10 PM daily).`,
      wa: 'Namaste Genie Unisex Salon! 📍\nI am planning to visit your Vipul Khand 4, Gomti Nagar branch today. Are slots open?',
      extra: `<a href="${SALON_CONFIG.mapsUrl}" target="_blank" rel="noopener noreferrer" class="wa-chip" style="text-decoration:none;">Open Google Maps</a>`,
    },
  };

  const item = map[intent];
  if (!item) return;

  appendMsg(item.user, 'user');
  appendBotLaunchCard(item.reply, buildWhatsAppUrl(item.wa), item.extra || '');
}
