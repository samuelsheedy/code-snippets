/* Samuel Sheedy site nav + footer.
   Loaded from GitHub Pages via Squarespace Code Injection (Footer).
   Edit the HTML below, commit and push: the live site updates in a minute or two. */
(function () {

  var NAV = `
<input type="checkbox" id="ss-menu-toggle">

<div id="ss-nav-wrap">
  <div id="ss-nav-inner">
    <a href="/" class="ss-logo">Samuel <em>Sheedy</em></a>
    <ul id="ss-nav-links">
      <li><a href="/">Work</a></li>
      <li class="ss-has-drop">
        <a href="/astrophotography">Astrophotography</a>
        <ul class="ss-drop">
          <li><a href="/glendalough-astrophotography">Glendalough</a></li>
        </ul>
      </li>
      <li class="ss-has-drop">
        <a href="/wildlife">Wildlife</a>
        <ul class="ss-drop">
          <li><a href="/saltee-islands-puffins">Saltee Islands Puffins</a></li>
        </ul>
      </li>
      <li><a href="/macrophotography">Macro</a></li>
      <li><a href="/fungi">Fungi</a></li>
      <li><a href="/about">About</a></li>
    </ul>
    <label for="ss-menu-toggle" id="ss-nav-burger" aria-label="Menu">
      <span></span><span></span><span></span>
    </label>
    <!-- SHOP HIDDEN until prints are for sale. To re-enable, remove the comment markers:
    <a href="/shop" id="ss-nav-cta">Shop Prints</a>
    -->
  </div>
  <div id="ss-nav-drawer">
    <div id="ss-nav-drawer-inner">
      <a href="/">Work</a>
      <a href="/astrophotography">Astrophotography</a>
      <a href="/glendalough-astrophotography" class="ss-drawer-sub">Glendalough</a>
      <a href="/wildlife">Wildlife</a>
      <a href="/saltee-islands-puffins" class="ss-drawer-sub">Saltee Islands Puffins</a>
      <a href="/macrophotography">Macro</a>
      <a href="/fungi">Fungi</a>
      <a href="/about">About</a>
      <!-- SHOP HIDDEN: <a href="/shop">Shop Prints</a> -->
    </div>
  </div>
</div>
`;

  var FOOTER = `
<footer class="ss-footer-wrap">
  <div class="ss-footer-inner">
    <div class="ss-footer-grid">
      <div>
        <a href="/" class="ss-footer-logo">Samuel <em>Sheedy</em></a>
        <div class="ss-footer-tagline">Irish astrophotography &amp; nature photography. Leixlip, Co. Kildare.</div>
        <div class="ss-footer-social">
          <a href="https://instagram.com/samuel.sheedy" target="_blank" rel="noopener" class="ss-social-link" aria-label="Instagram">IG</a>
          <a href="mailto:samuel.sheedy@proton.me" class="ss-social-link" aria-label="Email">✉</a>
        </div>
      </div>
      <div class="ss-footer-col">
        <h4>Gallery</h4>
        <ul>
          <li><a href="/astrophotography">Astrophotography</a></li>
          <li><a href="/glendalough-astrophotography">Glendalough</a></li>
          <li><a href="/wildlife">Wildlife</a></li>
          <li><a href="/saltee-islands-puffins">Saltee Islands Puffins</a></li>
          <li><a href="/macrophotography">Macrophotography</a></li>
          <li><a href="/fungi">Fungi</a></li>
        </ul>
      </div>
      <!-- SHOP HIDDEN. To re-enable, remove the comment markers and change the
           footer grid back to 4 columns in site.css (.ss-footer-grid):
      <div class="ss-footer-col">
        <h4>Shop</h4>
        <ul>
          <li><a href="/shop">All Prints</a></li>
          <li><a href="/shop">Limited Editions</a></li>
        </ul>
      </div>
      -->
      <div class="ss-footer-col">
        <h4>Connect</h4>
        <ul>
          <li><a href="https://instagram.com/samuel.sheedy" target="_blank" rel="noopener">@samuel.sheedy</a></li>
          <li><a href="mailto:samuel.sheedy@proton.me">samuel.sheedy@proton.me</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </div>
    </div>
    <div class="ss-footer-base">
      <div class="ss-footer-copy">© <span id="ss-year">${new Date().getFullYear()}</span> Samuel Sheedy Photography. All rights reserved.</div>
      <div class="ss-footer-copy">Leixlip, Co. Kildare, Ireland</div>
    </div>
  </div>
</footer>
`;

  // Insert nav at the top of the page
  document.body.insertAdjacentHTML('afterbegin', NAV);

  // Insert footer after Squarespace's main page content (or at the end of the page)
  var page = document.querySelector('#page');
  if (page) page.insertAdjacentHTML('afterend', FOOTER);
  else document.body.insertAdjacentHTML('beforeend', FOOTER);

  // Highlight the nav link for the current page
  var here = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('#ss-nav-links a, #ss-nav-drawer a').forEach(function (a) {
    var p = new URL(a.href).pathname.replace(/\/$/, '') || '/';
    if (p === here) a.classList.add('active');
  });

})();
