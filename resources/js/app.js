import "./bootstrap";
import "../css/app.css";
import { createElement } from "react";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import { LaravelReactI18nProvider } from "laravel-react-i18n";
import { getSavedLocale } from "./i18n";

const appName = import.meta.env.VITE_APP_NAME || "Indonesia Coffee Center";

createInertiaApp({
  title: (title) => `${title} — ${appName}`,
  resolve: (name) => {
    const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });

    return pages[`./${name}.jsx`];
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      createElement(
        LaravelReactI18nProvider,
        {
          locale: getSavedLocale(),
          fallbackLocale: "en",
          files: import.meta.glob("/resources/js/i18n/locales/*.json", { eager: true }),
        },
        createElement(App, props)
      )
    );
  },
});
