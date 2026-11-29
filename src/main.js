/**
 * main.js
 * Bootstraps Vuetify, Router, and SCSS styles 
 */
import { createApp } from "vue";
import App from "./App.vue";
import { registerPlugins } from "@/plugins";

import "@/assets/scss/global_styles.scss"; // Global Styles
import "@/assets/scss/clients.scss"; // Client Management Styles
import "@/assets/scss/reports.scss"; // Client Reports Styles

const app = createApp(App);

registerPlugins(app);

app.mount("#app");