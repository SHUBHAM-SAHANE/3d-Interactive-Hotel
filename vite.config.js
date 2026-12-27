import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App.jsx";
import * as pages from "./src/server-pages.js";
import { routes } from "./src/routes.js";

// Send complete React markup so the entrance and responsive image requests
// can start as soon as the browser parses the document.
function renderPage(template, path) {
  const { name, title, description, bodyClass } = routes[path];
  return template
    .replace("__TITLE__", title.replaceAll("&", "&amp;"))
    .replace("__DESCRIPTION__", description)
    .replace("__ROUTE__", path)
    .replace("__BODY_CLASS__", bodyClass)
    .replace(/\s*<!--app-->\s*/, () =>
      renderToString(createElement(App, { path, Page: pages[name] })),
    );
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "react-pages",
      enforce: "post",
      transformIndexHtml(html, context) {
        if (!context.server) return html;
        const { pathname } = new URL(
          context.originalUrl || context.path,
          "http://localhost",
        );
        const path =
          pathname.replace(/(?:index\.html)?\/?$/, "").replace(/\/$/, "") + "/";
        return renderPage(html, routes[path] ? path : "/");
      },
      generateBundle: {
        order: "post",
        handler(_, bundle) {
          const entry = bundle["index.html"];
          if (!entry) return;
          const template = entry.source;
          for (const path of Object.keys(routes)) {
            const source = renderPage(template, path);
            if (path === "/") entry.source = source;
            else
              this.emitFile({
                type: "asset",
                fileName: path.slice(1) + "index.html",
                source,
              });
          }
        },
      },
    },
  ],
});
