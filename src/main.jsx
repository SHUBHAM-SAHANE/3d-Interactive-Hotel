import React, { useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { routes } from "./routes.js";

function staticNavigation() {
  window.showStaticPage();
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#site-menu");
  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () =>
    setOpen(!menu.classList.contains("is-open")),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

const path = document.body.dataset.route;
const pageModules = import.meta.glob("./pages/*.jsx");
const loadPage = pageModules[`./pages/${routes[path].name}.jsx`];

function startMotion() {
  if (document.getElementById("lavida-js-module")) return;
  const script = document.createElement("script");
  script.type = "module";
  script.id = "lavida-js-module";
  script.src = "/media/assets/motion.js";
  script.onerror = staticNavigation;
  document.head.append(script);
}

function Site({ Page }) {
  // The theme measures and pins the DOM after React commits.
  useEffect(startMotion, []);
  return <App path={path} Page={Page} />;
}

// Legal pages are complete HTML. The same markup is available as a fallback
// if the current page's JS chunk fails to load.
async function boot() {
  if (!loadPage) return startMotion();
  let page;
  try {
    page = await loadPage();
  } catch (error) {
    console.warn("Using the server-rendered page", error);
    return startMotion();
  }
  hydrateRoot(document.body, <Site Page={page.default} />);
}

boot();
