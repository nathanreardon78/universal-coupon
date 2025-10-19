# Coupon Popup Frontend

This directory contains a lightweight vanilla JavaScript implementation of a
modal popup that collects visitors' email addresses in exchange for a 10%
discount coupon. The script is designed to be embedded into any website via
a simple `<script>` tag. It sends the visitor's email and the current site
name to a backend API, which returns or generates a coupon code and emails
it to the user.

## Files

* `index.html` – A demonstration page showing how to embed the popup. You can
  open this file in a browser to see the popup in action.
* `popup.js` – The self-contained script that builds the popup, handles form
  submission, and integrates with the backend API. The script reads
  configuration from its own `data-*` attributes.
* `style.css` – Basic page styles used by the demo. The popup styles are
  inlined within `popup.js` to simplify reuse across different sites.

## Usage

1. **Host the script**

   Place `popup.js` on a publicly accessible server or CDN. For example,
   suppose you host it at `https://cdn.example.com/popup.js`.

2. **Embed the script on your website**

   Insert the following HTML into the pages where you want the popup to
   appear:

   ```html
   <script
     src="https://cdn.example.com/popup.js"
     data-site="yourdomain.com"
     data-color="#007bff"
     data-theme="light"
   ></script>
   ```

   The script contains the API endpoint internally; you only need to specify
   the `data-site` attribute to identify the current website. Optional
   customisation attributes (`data-color` or `data-theme`) let you adjust
   colours or themes. The popup will show automatically a few seconds
   after the page loads.

3. **Customize** (optional)

   The popup supports custom themes and colours via additional `data-*`
   attributes on the `<script>` tag. You can override the default light
   scheme or switch to a dark scheme and fine‑tune individual colours. For
   example:

   ```html
   <script
     src="https://cdn.example.com/popup.js"
     data-site="yourdomain.com"
     data-theme="dark"
     data-color="#e63946"
     data-background-color="#2b2d42"
     data-text-color="#f5f5f5"
     data-overlay-color="rgba(0,0,0,0.85)"
   ></script>
   ```

   The following attributes are recognised:

   * `data-theme` – `'light'` (default) or `'dark'`. Sets baseline colours if
     specific colours aren't provided.
   * `data-primary-color` or `data-color` – The accent colour used for the button and title. `data-color` is a simpler alias.
   * `data-background-color` – The modal's background colour.
   * `data-text-color` – The primary text colour inside the modal.
   * `data-overlay-color` – The semi‑transparent background covering the page.

   If any of these are omitted, sensible defaults based on the selected
   theme will be used.

## Development Notes

* The popup uses the Fetch API to POST JSON data. Ensure your backend
  supports CORS for the domains where the script will be used.
* The script performs very basic email validation (checking for an `@`)
  before submitting. You can enhance this check if needed.
* After successfully submitting the email, the form is replaced with a
  thank-you message. Errors are communicated back to the user in a simple
  message. For production, consider improving the error handling and user
  experience.