/**
 * AdImpulse - Elegant Automatic Ad Modal Library
 * A lightweight, highly customizable JavaScript library to display beautiful popup ads.
 */

class AdImpulse {
  constructor(options = {}) {
    this.options = Object.assign({
      delay: 5000,                  // Delay in ms before showing (5 seconds default)
      frequency: 'always',          // 'always', 'once_per_session', 'once_per_day'
      theme: 'light',               // 'light', 'dark', 'glass'
      animation: 'scale',           // 'scale', 'slide-up', 'fade'
      autoClose: null,              // Automatically close after N ms (null = disable)
      closeOnOverlayClick: true,    // Close modal when clicking on the blurred background
      
      // Template Settings
      template: 'newsletter',       // 'newsletter', 'promo', 'banner', 'custom'
      title: 'Join Our Newsletter!',
      description: 'Subscribe to get exclusive updates, high-quality content, and special weekly offers delivered directly to your inbox.',
      ctaText: 'Subscribe Now',
      ctaUrl: '',                   // Redirection URL for CTA
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80', // Default gorgeous gaming image
      couponCode: 'WELCOME25',      // Promo code for coupon template
      customHtml: '',               // Fully custom HTML if template is 'custom'
      
      // Callback Hooks
      onShow: () => {},
      onClose: () => {},
      onAction: () => {}
    }, options);

    this.overlayId = `ad-modal-overlay-${Math.random().toString(36).substring(2, 9)}`;
    this.storageKey = 'ad_impulse_last_shown';
    this.timer = null;
    this.autoCloseTimer = null;
    
    this.init();
  }

  init() {
    // Check if we should display the modal according to the frequency capping
    if (!this.shouldShow()) {
      console.log('AdImpulse: Modal suppressed due to frequency capping configuration.');
      return;
    }

    // Schedule the ad display
    this.timer = setTimeout(() => {
      this.show();
    }, this.options.delay);
  }

  shouldShow() {
    if (this.options.frequency === 'always') return true;

    if (this.options.frequency === 'once_per_session') {
      const shown = sessionStorage.getItem(this.storageKey);
      return !shown;
    }

    if (this.options.frequency === 'once_per_day') {
      const lastShown = localStorage.getItem(this.storageKey);
      if (!lastShown) return true;

      // Check if 24 hours have passed
      const diff = Date.now() - parseInt(lastShown, 10);
      return diff > 24 * 60 * 60 * 1000;
    }

    return true;
  }

  setFrequencyState() {
    if (this.options.frequency === 'once_per_session') {
      sessionStorage.setItem(this.storageKey, 'true');
    } else if (this.options.frequency === 'once_per_day') {
      localStorage.setItem(this.storageKey, Date.now().toString());
    }
  }

  buildTemplate() {
    if (this.options.template === 'custom') {
      return this.options.customHtml;
    }

    switch (this.options.template) {
      case 'newsletter':
        return `
          <div class="ad-newsletter-layout">
            <div class="ad-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <h3>${this.options.title}</h3>
            <p>${this.options.description}</p>
            <div class="ad-input-group">
              <input type="email" placeholder="Enter your email address" id="ad-email-input" required />
            </div>
            <button class="ad-btn ad-btn-primary" id="ad-cta-btn">${this.options.ctaText}</button>
          </div>
        `;
      
      case 'promo':
        return `
          <div class="ad-promo-layout">
            <h4>Exclusive Offer</h4>
            <h3>${this.options.title}</h3>
            <p>${this.options.description}</p>
            <div class="ad-coupon-box">
              <span class="ad-coupon-code">${this.options.couponCode}</span>
              <button class="ad-coupon-copy-btn" id="ad-copy-btn">Copy</button>
            </div>
            <button class="ad-btn ad-btn-primary" id="ad-cta-btn">${this.options.ctaText}</button>
          </div>
        `;

      case 'banner':
      default:
        return `
          <div class="ad-banner-layout">
            <div class="ad-banner-image-wrapper" style="background-image: url('${this.options.imageUrl}')">
              <div class="ad-banner-badge">Featured</div>
            </div>
            <h3>${this.options.title}</h3>
            <p>${this.options.description}</p>
            <button class="ad-btn ad-btn-primary" id="ad-cta-btn">${this.options.ctaText}</button>
          </div>
        `;
    }
  }

  show() {
    // Avoid building duplicate overlay if already active
    if (document.getElementById(this.overlayId)) return;

    // Build overall modal frame structures
    const overlay = document.createElement('div');
    overlay.id = this.overlayId;
    overlay.className = `ad-modal-overlay ad-modal-anim-${this.options.animation}`;

    const container = document.createElement('div');
    container.className = 'ad-modal-container';
    
    // Apply styling variations
    if (this.options.theme === 'dark') {
      container.classList.add('ad-modal-theme-dark');
    } else if (this.options.theme === 'glass') {
      container.classList.add('ad-modal-theme-glass');
    } else if (this.options.theme === 'dark-glass') {
      container.classList.add('ad-modal-theme-dark', 'ad-modal-theme-glass');
    }

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'ad-modal-close-btn';
    closeBtn.ariaLabel = 'Close modal';
    closeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
    closeBtn.addEventListener('click', () => this.close());

    // Body container
    const body = document.createElement('div');
    body.className = 'ad-modal-body';
    body.innerHTML = this.buildTemplate();

    container.appendChild(closeBtn);
    container.appendChild(body);
    overlay.appendChild(container);
    document.body.appendChild(overlay);

    // Fade-in trigger via next paint frame
    requestAnimationFrame(() => {
      overlay.classList.add('ad-modal-visible');
    });

    // Save state according to frequency policy
    this.setFrequencyState();

    // Setup action element event bindings
    this.bindEvents(overlay);

    // Fire lifecycle callback
    this.options.onShow();

    // Setup auto-close timer if specified
    if (this.options.autoClose) {
      this.autoCloseTimer = setTimeout(() => {
        this.close();
      }, this.options.autoClose);
    }
  }

  bindEvents(overlay) {
    // Close on clicking backdrop/overlay outer area
    if (this.options.closeOnOverlayClick) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.close();
        }
      });
    }

    // Call to Action (CTA) event listener
    const ctaBtn = overlay.querySelector('#ad-cta-btn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', (e) => this.handleAction(e));
    }

    // Promo code Copy event listener
    const copyBtn = overlay.querySelector('#ad-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => this.handleCopy(e));
    }
  }

  handleAction(e) {
    let emailValue = null;
    const emailInput = document.getElementById('ad-email-input');
    if (emailInput) {
      emailValue = emailInput.value;
      if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
      }
    }

    // Callback event payload
    const actionPayload = {
      event: e,
      email: emailValue,
      template: this.options.template,
      timestamp: Date.now()
    };

    this.options.onAction(actionPayload);

    // Auto redirection if ctaUrl is set
    if (this.options.ctaUrl) {
      setTimeout(() => {
        window.location.href = this.options.ctaUrl;
      }, 300);
    }

    // Auto-close modal after successful CTA click, unless template handles inputs
    if (this.options.template !== 'newsletter') {
      this.close();
    } else {
      // For newsletters, change button to status check
      const ctaBtn = document.getElementById('ad-cta-btn');
      if (ctaBtn) {
        ctaBtn.innerText = 'Thank you!';
        ctaBtn.style.background = 'var(--ad-success)';
        ctaBtn.disabled = true;
      }
      if (emailInput) {
        emailInput.disabled = true;
      }
      setTimeout(() => this.close(), 1500);
    }
  }

  handleCopy(e) {
    const copyBtn = e.currentTarget;
    const couponCode = this.options.couponCode;

    navigator.clipboard.writeText(couponCode).then(() => {
      copyBtn.innerText = 'Copied!';
      copyBtn.classList.add('copied');
      
      setTimeout(() => {
        copyBtn.innerText = 'Copy';
        copyBtn.classList.remove('copied');
      }, 2000);
    }).catch(err => {
      console.error('AdImpulse: Could not copy coupon code: ', err);
    });
  }

  close() {
    const overlay = document.getElementById(this.overlayId);
    if (!overlay) return;

    // Remove visible class to trigger CSS transitions
    overlay.classList.remove('ad-modal-visible');

    // Clear auto-close active timer
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
      this.autoCloseTimer = null;
    }

    // Wait for the transition to finish before removing from DOM
    setTimeout(() => {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      this.options.onClose();
    }, parseFloat(getComputedStyle(overlay).transitionDuration) * 1000 || 350);
  }

  destroy() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.close();
  }

  // Static helper to reset all frequency limits easily in testing
  static resetFrequency() {
    sessionStorage.removeItem('ad_impulse_last_shown');
    localStorage.removeItem('ad_impulse_last_shown');
    console.log('AdImpulse: Frequency capping settings successfully reset.');
  }

  // Static helper to create a sidebar widget matching the company info UI
  static createWidget(containerSelector, options = {}) {
    const opts = Object.assign({
      title: 'JAIINFO TECH',
      subtitle: 'Software Service',
      linkText: 'Visit Site',
      linkUrl: '#',
      iconHtml: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M3 12h3L9 3l6 18 3-9h3" />
        </svg>
      ` // Beautiful pulse line graph SVG
    }, options);

    const container = typeof containerSelector === 'string' 
      ? document.querySelector(containerSelector) 
      : containerSelector;

    if (!container) {
      console.error('AdImpulse: Widget container element not found for selector:', containerSelector);
      return null;
    }

    const widget = document.createElement('div');
    widget.className = 'ad-widget-card';
    widget.innerHTML = `
      <div class="ad-widget-icon">
        ${opts.iconHtml}
      </div>
      <div class="ad-widget-info">
        <h5 class="ad-widget-title">${opts.title}</h5>
        <p class="ad-widget-subtitle-container">
          ${opts.subtitle}
          <a href="${opts.linkUrl}" class="ad-widget-link" target="_blank" rel="noopener noreferrer">${opts.linkText}</a>
        </p>
      </div>
    `;

    container.appendChild(widget);
    return widget;
  }
}

// Attach to window so it is accessible globally
window.AdImpulse = AdImpulse;
