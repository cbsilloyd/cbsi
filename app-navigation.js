(() => {
  const items = [
    { label: "Dashboard", icon: "⌂", href: "index.html", page: "index.html" },
    { label: "Pipeline", icon: "▤", href: "index.html#pipelinePanel", section: "pipelinePanel" },
    { label: "Sales Itinerary", icon: "◷", href: "index.html#itineraryPanel", section: "itineraryPanel" },
    { label: "Sales Report", icon: "▥", href: "index.html#reportsPanel", section: "reportsPanel" },
    { label: "Lead Outreach", icon: "◎", href: "school-tracker.html", page: "school-tracker.html" },
    { label: "Task Checklist", icon: "✓", href: "task-checklist.html", page: "task-checklist.html" },
    { label: "Clasen Calendar", icon: "▦", href: "public-calendar.html", page: "public-calendar.html" },
    { label: "Proposal Report", icon: "▧", href: "proposal-report.html", page: "proposal-report.html" },
    { label: "Account Settings", icon: "⚙", href: "account-settings.html", page: "account-settings.html" },
    { label: "Register User", icon: "＋", href: "register-user.html", page: "register-user.html", adminOnly: true }
  ];
  const page = window.location.pathname.split(/[\\/]/).pop().toLowerCase() || "index.html";
  const dashboardViews = ["salesDashboard", "pipelinePanel", "reportsPanel", "itineraryPanel"];
  const activeItem = items.find(item => item.section === window.location.hash.slice(1))
    || items.find(item => item.page === page);
  let activeDashboardView = null;
  const sidebar = document.createElement("aside");
  sidebar.className = "app-sidebar";
  sidebar.innerHTML = `<a class="app-sidebar-brand" href="index.html">
      <img src="img/k.png" alt="CBSI">
    <span class="app-sidebar-brand-text">Clasen Business Solutions, Inc.</span>
    </a>
    <button class="app-nav-toggle" type="button" aria-expanded="true" aria-label="Collapse navigation" title="Collapse navigation">
      <span class="app-nav-toggle-icon" aria-hidden="true">‹</span>
      <span class="app-nav-toggle-label">Collapse navigation</span>
    </button>
    <nav class="app-nav" aria-label="Main navigation">
      ${items.map(item => `<a href="${item.href}" title="${item.label}" aria-label="${item.label}"${item.adminOnly ? ` id="registerUserButton"${page === "register-user.html" ? "" : " hidden"}` : ""}${item === activeItem ? ' aria-current="page"' : ""}><span class="app-nav-icon" aria-hidden="true">${item.icon}</span><span class="app-nav-label">${item.label}</span></a>`).join("")}
    </nav>
    ${page === "public-calendar.html" ? "" : `<button class="app-nav-logout" id="logoutButton" type="button" aria-label="Sign out" title="Sign out" hidden><span class="app-nav-icon" aria-hidden="true">⇥</span><span class="app-nav-label">Sign out</span></button>`}`;
  document.body.prepend(sidebar);
  const toggleButton = sidebar.querySelector(".app-nav-toggle");
  const toggleIcon = sidebar.querySelector(".app-nav-toggle-icon");
  const toggleLabel = sidebar.querySelector(".app-nav-toggle-label");
  let isCollapsed = false;
  try {
    isCollapsed = localStorage.getItem("cbsiSidebarCollapsed") === "true";
  } catch (error) {
    console.warn("Could not restore navigation preference:", error);
  }
  function setCollapsed(collapsed) {
    isCollapsed = collapsed;
    document.body.classList.toggle("app-sidebar-collapsed", collapsed);
    toggleButton.setAttribute("aria-expanded", String(!collapsed));
    toggleButton.setAttribute("aria-label", collapsed ? "Expand navigation" : "Collapse navigation");
    toggleButton.title = collapsed ? "Expand navigation" : "Collapse navigation";
    toggleIcon.textContent = collapsed ? "›" : "‹";
    toggleLabel.textContent = collapsed ? "Expand navigation" : "Collapse navigation";
  }
  setCollapsed(isCollapsed);
  toggleButton.addEventListener("click", () => {
    setCollapsed(!isCollapsed);
    try {
      localStorage.setItem("cbsiSidebarCollapsed", String(isCollapsed));
    } catch (error) {
      console.warn("Could not save navigation preference:", error);
    }
  });
  function updateNavigation() {
    const currentItem = items.find(item => item.section === window.location.hash.slice(1))
      || items.find(item => item.page === page);
    sidebar.querySelectorAll(".app-nav a").forEach((link, index) => {
      if (items[index] === currentItem) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (page === "index.html") {
      const requestedView = dashboardViews.includes(window.location.hash.slice(1))
        ? window.location.hash.slice(1)
        : "salesDashboard";
      if (activeDashboardView && activeDashboardView !== requestedView) {
        document.querySelectorAll(".modal-backdrop.open").forEach(modal => modal.classList.remove("open"));
        document.body.style.overflow = "";
      }
      activeDashboardView = requestedView;
      dashboardViews.forEach(id => {
        const view = document.getElementById(id);
        if (view) view.hidden = id !== requestedView;
      });
      const pageTitle = document.getElementById("dashboardPageTitle");
      if (pageTitle) {
        pageTitle.textContent = {
          salesDashboard: "Dashboard",
          pipelinePanel: "Pipeline",
          reportsPanel: "Sales Report",
          itineraryPanel: "Sales Itinerary"
        }[requestedView];
      }
    }
  }
  updateNavigation();
  window.addEventListener("hashchange", updateNavigation);

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.title = "Back to top";
  backToTop.textContent = "↑";
  document.body.append(backToTop);
  const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 280);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  updateBackToTop();
})();
