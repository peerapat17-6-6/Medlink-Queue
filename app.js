
"use strict";

// Google Apps Script ของ MedLinkQueue
const CLOUD_URL =
  "https://script.google.com/macros/s/AKfycbzirF2opuT9jKnwrLmzvrVG--qsmijjwd_kMyB_zPqTRnKOCKEMxc6jkLtOgYS_3lZe/exec";

const pages = [
  ["index.html", "หน้าหลัก"],
  ["services.html", "บริการออนไลน์"],
  ["departments.html", "แผนกบริการ"],
  ["howto.html", "วิธีใช้งาน"],
  ["about.html", "ข้อมูลโครงการ"],
  ["portal.html", "เข้าสู่ระบบ"]
];

const filename =
  location.pathname.split("/").pop() || "index.html";

const header = document.getElementById("siteHeader");
const footer = document.getElementById("siteFooter");

if (header) {
  header.innerHTML = `
    <div class="topbar">
      <div class="container">
        <span>MedLinkQueue | ระบบต้นแบบเพื่อการศึกษา</span>
        <span>ไม่ใช่เว็บไซต์ทางการของโรงพยาบาล</span>
      </div>
    </div>

    <header class="header">
      <div class="container header-inner">

        <a class="brand" href="index.html">
          <span class="brand-icon">+</span>
          <span>
            <strong>MedLinkQueue</strong>
            <small>ระบบบริหารคิวบริการทางการแพทย์ต้นแบบ</small>
          </span>
        </a>

        <button
          class="menu-button"
          id="menuButton"
          type="button"
          aria-label="เปิดเมนู"
          aria-expanded="false">
          ☰
        </button>

        <nav class="nav" id="mainNav">
          ${pages.map(([url,label])=>`
            <a href="${url}"
               class="${filename===url?"active":""}
                 ${url==="portal.html"?"nav-portal":""}"
               ${filename===url?'aria-current="page"':""}>
              ${label}
            </a>
          `).join("")}
        </nav>

      </div>
    </header>
  `;
}

if (footer) {
  footer.innerHTML = `
    <footer class="footer">
      <div class="container">
        <strong>MedLinkQueue</strong>
        <div>
          โครงงานต้นแบบระบบจองคิวบริการทางการแพทย์
        </div>

        <div class="footer-links">
          ${pages.map(([url,label])=>`
            <a href="${url}">${label}</a>
          `).join("")}
        </div>

        <div class="footer-note">
          © ${new Date().getFullYear()} MedLinkQueue
          | Educational Prototype
          | ไม่ใช่ระบบจองคิวโรงพยาบาลจริง
        </div>
      </div>
    </footer>
  `;
}

// เมนูมือถือ
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click",()=>{
    const open = mainNav.classList.toggle("open");
    menuButton.textContent = open ? "×" : "☰";
    menuButton.setAttribute(
      "aria-expanded",
      String(open)
    );
  });
}

// ลิงก์สำรองเปิด Apps Script โดยตรง
document.querySelectorAll("[data-cloud-direct]")
  .forEach(link=>{
    link.href = CLOUD_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

// ฝัง Apps Script ในหน้า portal.html
const frame = document.getElementById("cloudFrame");

if (frame) {
  frame.src = CLOUD_URL;
}
