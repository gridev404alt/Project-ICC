import "./bootstrap";
import "../css/app.css";
import { createElement } from "react";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";

const appName = import.meta.env.VITE_APP_NAME || "Indonesia Coffee Center";

createInertiaApp({
  title: (title) => `${title} — ${appName}`,
  resolve: (name) => {
    const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });

    return pages[`./${name}.jsx`];
  },
  setup({ el, App, props }) {
    createRoot(el).render(createElement(App, props));
  },
});
