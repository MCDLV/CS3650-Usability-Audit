// js/nav.js
const headerTarget = document.getElementById("site-header");
if (headerTarget) {
  headerTarget.innerHTML = `
    <header class="top-bar">
        <div class="top-bar__inner">
            <a href="/" class="logo-box" aria-label="Home"><img class="logo-box__img" src="../images/Brand_Logo.png"
                    alt=""></a>


            <nav class="main-nav" aria-label="Primary Navigation">
                <ul class="nav-list">
                    <li class="nav-item has-dropdown">
                        <a href="#" class="nav-link">APPAREL</a>
                        <ul class="dropdown-menu">
                            <li><a href="/apparel/men.html">Men's Apparel</a></li>
                            <li><a href="/apparel/women.html">Women's Apparel</a></li>
                            <li><a href="/apparel/kidsnbabys.html">Kids &amp; Baby</a></li>
                            <li><a href="/apparel/shoesnaccessories.html">Shoes &amp; Accessories</a></li>
                            <li><a href="/apparel/newarrivals.html">New Arrivals/Collections</a></li>
                            <li><a href="/apparel/sales.html">Special Prices/Sales</a></li>
                        </ul>
                    </li>

                    <li class="nav-item has-dropdown">
                        <a href="#" class="nav-link">USER ACCOUNT</a>
                        <ul class="dropdown-menu">
                            <li><a href="/account/orders.html">Order Tracking &amp; History</a></li>
                            <li><a href="/account/profile.html">User Profile &amp; Settings</a></li>
                            <li><a href="/account/wishlist.html">Wishlist/Favorites</a></li>
                        </ul>
                    </li>

                    <li class="nav-item has-dropdown">
                        <a href="#" class="nav-link">CUSTOMER CARE/SUPPORT</a>
                        <ul class="dropdown-menu">
                            <li><a href="/support/contact.html">Customer Service/Contact Us</a></li>
                            <li><a href="/support/returns.html">Returns &amp; Exchanges</a></li>
                            <li><a href="/support/stores.html">Store Locator</a></li>
                            <li><a href="/support/about.html">Store Sustainability/About Us</a></li>
                        </ul>
                    </li>
                </ul>
            </nav>

            <div class="top-bar__actions">
                <form class="nav-search" action="/search" method="get" role="search">
                    <label for="nav-search-input" class="sr-only">Search</label>
                    <input id="nav-search-input" name="q" type="search" placeholder="Search">
                </form>

                <a href="/sign-in.html" class="utility-link">
                    <span>LOG IN</span>
                    <i class="fa-regular fa-user" aria-hidden="true"></i>
                </a>

                <a href="../help/help.html" class="utility-link">
                    <span>HELP</span>
                    <i class="fa-regular fa-circle-question" aria-hidden="true"></i>
                </a>

                <a href="/account/wishlist.html" class="utility-link">
                    <span>FAVORITES</span>
                    <i class="fa-regular fa-heart" aria-hidden="true"></i>
                </a>

                <a href="/bag.html" class="utility-link">
                    <span>BAG</span>
                    <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                </a>
            </div>
        </div>
    </header>
  `;
}

const footerTarget = document.getElementById("siteFooter");
if (footerTarget) {
  footerTarget.innerHTML = `
    <footer class="site-footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4 class="footer-col__heading">Customer Care</h4>
                    <ul class="footer-links">
                        <li><a href="/support/about.html">About Us</a></li>
                        <li><a href="/support/contact.html">Contact Us</a></li>
                        <li><a href="/support/contact.html">Customer Service</a></li>
                        <li><a href="/support/stores.html">Store Locator</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2026</p>
            </div>
        </div>
    </footer>
  `;
}

(() => {
  const routes = [
    { keywords: ["women", "woman"], target: "/apparel/women.html" },
    { keywords: ["men", "man"], target: "/apparel/men.html" },
    { keywords: ["baby", "babys", "kid", "kids"], target: "/apparel/kidsnbabys.html" },
    { keywords: ["shoes", "shoe"], target: "/apparel/shoesnaccessories.html" },
    { keywords: ["accessories", "accessory"], target: "/apparel/shoesnaccessories.html" }
  ];

  const defaultTarget = "/apparel/women.html";

  function resolveTarget(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return defaultTarget;
    }

    for (const rule of routes) {
      if (rule.keywords.some((word) => normalized.includes(word))) {
        return rule.target;
      }
    }

    return defaultTarget;
  }

  document.addEventListener("submit", (event) => {
    const form = event.target.closest(".nav-search");
    if (!form) return;

    event.preventDefault();
    const input = form.querySelector("#nav-search-input, input[name='q'], input[type='search']");
    const query = input ? input.value : "";
    window.location.href = resolveTarget(query);
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".nav-search button, .nav-search [type='submit'], .nav-search .search-btn");
    if (!trigger) return;

    const form = trigger.closest("form");
    if (!form) return;

    event.preventDefault();
    const input = form.querySelector("#nav-search-input, input[name='q'], input[type='search']");
    const query = input ? input.value : "";
    window.location.href = resolveTarget(query);
  });
})();