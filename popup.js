/*
 * Coupon Popup Script
 *
 * This vanilla JavaScript module inserts a modal popup into any web page
 * prompting visitors to enter their email address in exchange for a 10%
 * discount code. The script reads configuration options from the
 * `data-api-url` and `data-site` attributes on the script tag itself. The
 * API endpoint is expected to accept a POST request with JSON containing
 * `email` and `website` fields and return a JSON response with a coupon
 * code.
 */

(function () {
  // Base URL for the centralized coupon API. Adjust this value to match your deployed backend.
  const API_URL = 'https://api.se7enincs.com/api/coupons/';
  /**
   * Builds and displays the popup modal.
   * @param {string} apiUrl - The URL of the coupon API endpoint.
   * @param {string} site - The website name to be sent along with the email.
   */
  function showPopup(apiUrl, site, options) {
    // Derive colours from options or fall back to sensible defaults
    var primaryColor = options.primaryColor || '#007bff';
    var backgroundColor = options.backgroundColor || '#ffffff';
    var textColor = options.textColor || '#333333';
    var overlayColor = options.overlayColor || 'rgba(0, 0, 0, 0.6)';

    // Create overlay
    var overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.backgroundColor = overlayColor;
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '9999';

    // Create modal container
    var modal = document.createElement('div');
    modal.style.backgroundColor = backgroundColor;
    modal.style.padding = '24px';
    modal.style.borderRadius = '8px';
    modal.style.maxWidth = '420px';
    modal.style.width = '90%';
    modal.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
    modal.style.position = 'relative';
    modal.style.color = textColor;

    // Close button
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.innerHTML = '&times;';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '8px';
    closeBtn.style.right = '8px';
    closeBtn.style.fontSize = '1.5rem';
    closeBtn.style.border = 'none';
    closeBtn.style.background = 'transparent';
    closeBtn.style.color = textColor;
    closeBtn.style.cursor = 'pointer';
    closeBtn.addEventListener('click', function () {
      document.body.removeChild(overlay);
    });

    // Content
    var title = document.createElement('h2');
    title.textContent = 'Get 10% Off!';
    title.style.marginTop = '0';
    title.style.color = primaryColor;

    var desc = document.createElement('p');
    desc.textContent =
      'Enter your email for exclusive promotions and discounts.';
    desc.style.color = textColor;

    // Form
    var form = document.createElement('form');
    form.style.display = 'flex';
    form.style.flexDirection = 'column';
    form.style.gap = '12px';

    var emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.placeholder = 'Your email address';
    emailInput.required = true;
    emailInput.style.padding = '10px';
    emailInput.style.border = '1px solid #ccc';
    emailInput.style.borderRadius = '4px';

    var submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.textContent = 'Get Coupon';
    submitBtn.style.padding = '10px';
    submitBtn.style.backgroundColor = primaryColor;
    submitBtn.style.color = '#ffffff';
    submitBtn.style.border = 'none';
    submitBtn.style.borderRadius = '4px';
    submitBtn.style.cursor = 'pointer';

    var messageP = document.createElement('p');
    messageP.style.fontWeight = 'bold';
    messageP.style.display = 'none';

    form.appendChild(emailInput);
    form.appendChild(submitBtn);
    form.appendChild(messageP);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Basic email validation: ensure an @ symbol exists
      var emailVal = emailInput.value.trim();
      if (!emailVal || emailVal.indexOf('@') === -1) {
        alert('Please enter a valid email address.');
        return;
      }
      // Disable form to prevent multiple submissions
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: emailVal, website: site }),
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(function () {
          messageP.style.display = 'block';
          messageP.style.color = primaryColor;
          messageP.textContent =
            'Thank you! Your coupon code has been sent to your email address.';
          submitBtn.style.display = 'none';
          emailInput.style.display = 'none';
        })
        .catch(function () {
          messageP.style.display = 'block';
          messageP.style.color = '#a94442';
          messageP.textContent =
            'There was an error submitting your request. Please try again later.';
          submitBtn.disabled = false;
          submitBtn.textContent = 'Get Coupon';
        });
    });

    // Assemble modal
    modal.appendChild(closeBtn);
    modal.appendChild(title);
    modal.appendChild(desc);
    modal.appendChild(form);
    overlay.appendChild(modal);
    // Insert into DOM
    document.body.appendChild(overlay);
  }

  // Wait until DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    var scriptTag = document.currentScript;
    // When executed as an external script, `document.currentScript` refers to this script tag.
    // Fallback in case of older browsers: select last script with src=popup.js
    if (!scriptTag) {
      var scripts = document.querySelectorAll('script[src$="popup.js"]');
      scriptTag = scripts[scripts.length - 1];
    }
    // Always use the central API URL; no need for data-api-url
    var apiUrl = API_URL;
    var site = scriptTag.getAttribute('data-site');
    // Theme and colour customisation
    var theme = scriptTag.getAttribute('data-theme') || 'light';
    // Accept data-color as an alias for data-primary-color for easier configuration
    var primaryColor =
      scriptTag.getAttribute('data-color') ||
      scriptTag.getAttribute('data-primary-color') ||
      null;
    var backgroundColor = scriptTag.getAttribute('data-background-color') || null;
    var textColor = scriptTag.getAttribute('data-text-color') || null;
    var overlayColor = scriptTag.getAttribute('data-overlay-color') || null;

    // Apply defaults based on theme if explicit colours aren't provided
    var options = {};
    if (theme === 'dark') {
      options.primaryColor = primaryColor || '#4da6ff';
      options.backgroundColor = backgroundColor || '#1f1f1f';
      options.textColor = textColor || '#f5f5f5';
      options.overlayColor = overlayColor || 'rgba(0, 0, 0, 0.8)';
    } else {
      // light theme
      options.primaryColor = primaryColor || '#007bff';
      options.backgroundColor = backgroundColor || '#ffffff';
      options.textColor = textColor || '#333333';
      options.overlayColor = overlayColor || 'rgba(0, 0, 0, 0.6)';
    }
    // Only show popup if both required attributes are provided
    if (!site) {
      console.warn(
        'Coupon popup: data-site attribute is required to identify which website is issuing the coupon.'
      );
      return;
    }
    // Delay popup appearance to avoid immediate interruption
    setTimeout(function () {
      showPopup(apiUrl, site, options);
    }, 3000);
  });
})();