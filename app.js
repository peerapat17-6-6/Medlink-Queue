
"use strict";

// ======================================
// MEDLINKQUEUE CLOUD
// ======================================

const CLOUD_URL =
"https://script.google.com/macros/s/AKfycbzirF2opuT9jKnwrLmzvrVG--qsmijjwd_kMyB_zPqTRnKOCKEMxc6jkLtOgYS_3lZe/exec";

// ======================================
// SHARED NAVIGATION
// ======================================

const pages = [
  {
    id:"home",
    name:"หน้าหลัก",
    url:"index.html"
  },
  {
    id:"services",
    name:"บริการออนไลน์",
    url:"services.html"
  },
  {
    id:"departments",
    name:"แผนกบริการ",
    url:"departments.html"
  },
  {
    id:"howto",
    name:"วิธีใช้งาน",
    url:"howto.html"
  },
  {
    id:"about",
    name:"ข้อมูลโครงการ",
    url:"about.html"
  }
];

const activePage =
  document.body.dataset.page || "home";

const header =
  document.getElementById("site-header");

const footer =
  document.getElementById("site-footer");

header.innerHTML = `
  <div class="topbar">
    <div class="container topbar-inner">
      <span>
        <span class="status-dot"></span>
        MedLinkQueue | ระบบต้นแบบเพื่อการศึกษา
      </span>
      <span>
        ไม่ใช่เว็บไซต์ทางการของโรงพยาบาล
      </span>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">

      <a class="brand" href="index.html">
        <div class="brand-icon" aria-hidden="true">
          +
        </div>

        <div>
          <div class="brand-name">
            MedLinkQueue
          </div>
          <div class="brand-sub">
            ระบบบริหารการนัดหมายและคิวบริการต้นแบบ
          </div>
        </div>
      </a>

      <button
        id="menuButton"
        class="menu-button"
        type="button"
        aria-label="เปิดเมนู"
        aria-expanded="false"
        aria-controls="mainNav">
        ☰
      </button>

      <nav id="mainNav"
        class="site-nav"
        aria-label="เมนูหลัก">

        ${pages.map(page => `
          <a
            href="${page.url}"
            ${activePage === page.id
              ? 'aria-current="page"'
              : ""}>
            ${page.name}
          </a>
        `).join("")}

        <a class="nav-portal"
          href="${CLOUD_URL}">
          เข้าสู่ระบบ
        </a>

      </nav>
    </div>
  </header>
`;

footer.innerHTML = `
  <footer class="site-footer">
    <div class="container">

      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            MedLinkQueue
          </div>

          <div class="footer-text">
            ระบบต้นแบบเพื่อศึกษาแนวทางการจองคิว
            และบริหารสถานะคิวบริการทางการแพทย์
            โดยไม่มีความเกี่ยวข้องกับ
            การให้บริการนัดหมายจริงของโรงพยาบาล
          </div>
        </div>

        <div>
          <div style="font-weight:700;margin-bottom:12px">
            ทางลัด
          </div>

          <div class="footer-links">
            <a href="index.html">หน้าหลัก</a>
            <a href="services.html">บริการออนไลน์</a>
            <a href="departments.html">แผนกบริการ</a>
            <a href="howto.html">วิธีใช้งาน</a>
            <a href="about.html">ข้อมูลโครงการ</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        © ${new Date().getFullYear()}
        MedLinkQueue — Educational Prototype
      </div>

    </div>
  </footer>
`;

// ======================================
// CLOUD LINKS
// ======================================

document.querySelectorAll("[data-cloud]")
  .forEach(link => {
    link.href = CLOUD_URL;
  });

// ======================================
// MOBILE MENU
// ======================================

const menuButton =
  document.getElementById("menuButton");

const mainNav =
  document.getElementById("mainNav");

menuButton.addEventListener("click", () => {
  const open =
    mainNav.classList.toggle("open");

  menuButton.setAttribute(
    "aria-expanded",
    String(open)
  );

  menuButton.textContent = open ? "×" : "☰";
});

document.addEventListener("keydown", event => {
  if(event.key === "Escape") {
    mainNav.classList.remove("open");
    menuButton.setAttribute(
      "aria-expanded","false"
    );
    menuButton.textContent = "☰";
  }
});
