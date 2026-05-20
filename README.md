# AdImpulse - Elegant Automatic Ad Modal Library

**AdImpulse** is a lightweight, highly customizable JavaScript and CSS library for showing responsive ad popups (like promotional banners, newsletter forms, or voucher codes) automatically after a specified time delay.

---

## 📦 Installation & Setup

### Option 1: Standard Website (HTML)
Copy `ad-modal.css` and `ad-modal.js` into your project's assets folder, and link them directly in your HTML:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Awesome Website</title>
  
  <!-- 1. Link the library CSS -->
  <link rel="stylesheet" href="path/to/ad-modal.css">
</head>
<body>

  <!-- Your website content here -->

  <!-- 2. Import the library JS -->
  <script src="path/to/ad-modal.js"></script>
  
  <!-- 3. Call the function to show the modal -->
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      new AdImpulse({
        delay: 5000, // Show automatically after 5 seconds
        theme: 'light',
        template: 'banner',
        title: 'Workstation Upgrades!',
        description: 'Explore custom products designed to improve visual speed and efficiency.'
      });
    });
  </script>
</body>
</html>
```

---

### Option 2: Laravel Integration (Blade Views)
For Laravel applications, store the assets inside the public directory and reference them in your blade views:

1. Save the stylesheet to: `public/css/ad-modal.css`
2. Save the script to: `public/js/ad-modal.js`
3. Load them inside your Laravel template (e.g., `layouts/app.blade.php`):

```html
<!-- Inside the <head> -->
<link rel="stylesheet" href="{{ asset('css/ad-modal.css') }}">

<!-- Near the end of <body> -->
<script src="{{ asset('js/ad-modal.js') }}"></script>
<script>
  document.addEventListener('DOMContentLoaded', () => {
    new AdImpulse({
      delay: 5000,
      theme: 'light',
      template: 'newsletter',
      title: 'Join Our Newsletter',
      description: 'Subscribe to get special weekly offers delivered directly to your inbox.',
      ctaText: 'Subscribe Now'
    });
  });
</script>
```

---

## ⚙️ Configuration Properties

When instantiating `new AdImpulse({...})`, you can pass these properties:

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `delay` | `Number` | `5000` | Delay in milliseconds before showing the modal. |
| `theme` | `String` | `'light'` | Theme styling: `'light'`, `'dark'`, `'glass'`, or `'dark-glass'`. |
| `template` | `String` | `'newsletter'` | Template layout structure: `'newsletter'`, `'promo'`, `'banner'`, or `'custom'`. |
| `frequency` | `String` | `'always'` | Control popup repetition: `'always'`, `'once_per_session'`, or `'once_per_day'`. |
| `animation` | `String` | `'scale'` | Intro transitions: `'scale'`, `'slide-up'`, or `'fade'`. |
| `autoClose` | `Number` | `null` | Automatically close the modal after N milliseconds (if set). |
| `title` | `String` | `'Join...'` | Main header text. |
| `description` | `String` | `'Sub...'` | Secondary text or description. |
| `ctaText` | `String` | `'Subscribe'` | Text on the main Call-to-Action button. |
| `ctaUrl` | `String` | `''` | Redirect URL for CTA button (if empty, redirects are skipped). |
| `imageUrl` | `String` | *Preset* | Banner image URL (used when template is `'banner'`). |
| `couponCode` | `String` | `'WELCOME25'` | Code string (used when template is `'promo'`). |
| `customHtml` | `String` | `''` | Custom HTML markup (used when template is `'custom'`). |

### 🔄 Event Callbacks
```javascript
new AdImpulse({
  onShow: () => {
    console.log('Popup is now displayed on the screen!');
  },
  onClose: () => {
    console.log('Popup was closed by the user.');
  },
  onAction: (data) => {
    console.log('User clicked the action CTA!', data);
    // data.email will contain the user email if using the newsletter template
  }
});
```

---

## 💡 Templates Examples

### 📧 1. Newsletter Form
```javascript
new AdImpulse({
  delay: 3000,
  theme: 'glass',
  template: 'newsletter',
  title: 'Join Our Newsletter!',
  description: 'Enter your email to receive periodic high-quality developer resources.',
  ctaText: 'Sign Up',
  onAction: (data) => {
    // Send data.email to your mail server via fetch or AJAX
    console.log('Email registered:', data.email);
  }
});
```

### 🎟️ 2. Special Promo Voucher
```javascript
new AdImpulse({
  delay: 5000,
  theme: 'dark',
  template: 'promo',
  title: 'Exclusive Offer!',
  description: 'Get an extra 35% discount on all courses. Copy this code and checkout now.',
  couponCode: 'SAVE35NOW',
  ctaText: 'Claim Discount Now',
  ctaUrl: 'https://example.com/checkout'
});
```

---

## 📌 Sidebar Card / Widget Function
You can easily create a beautiful **Company Info Widget** matching your sidebar UI using the `AdImpulse.createWidget` method. This will dynamically insert the card into any sidebar menu or box container:

### How to use:
```javascript
AdImpulse.createWidget('#your-sidebar-bottom-container', {
  title: 'JAIINFO TECH',
  subtitle: 'Software Service',
  linkText: 'Visit Site',
  linkUrl: 'https://jaiinfotech.com',
  // Optional custom SVG icon
  iconHtml: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  `
});
```

