/**
 * Vuetify Plugin Configuration
 * Defines custom Light and Dark themes
 */
import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

const savedTheme = localStorage.getItem("app-theme") || "light";

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: savedTheme,
    themes: {
      light: {
        dark: false,
        colors: {
          background: "#f1f5f9",
          surface: "#ffffff",
          primary: "#2563eb",
        },
      },
      dark: {
        dark: true,
        colors: {
          background: "#0f172a",
          surface: "#1e293b",
          primary: "#3b82f6",
        },
      },
    },
  },
});