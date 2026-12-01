// 三個網頁的網址(要換的話改這裡)
const pages = {
  p1: "https://pickone-alpha.vercel.app/",
  p2: "https://flexboxnc.vercel.app/",
  p3: "https://flexbox-vertical.vercel.app/"
};

const home = document.getElementById("home");
const navLinks = document.querySelectorAll("[data-nav]");

function show() {
  const key = location.hash.slice(1);
  const id = pages[key] ? key : "home";   // 沒指定頁面時,顯示首頁

  home.classList.toggle("active", id === "home");
  Object.keys(pages).forEach(k => {
    const f = document.getElementById(k);
    if (k === id) {
      if (!f.getAttribute("src")) f.src = pages[k];  // 第一次點到才載入
      f.classList.add("active");
    } else {
      f.classList.remove("active");                  // 其他頁只隱藏,不重新載入
    }
  });

  navLinks.forEach(a => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

window.addEventListener("hashchange", show);
show();