/**
 * main.js
 * Bootstraps Vuetify, Router, FontAwesome, and SCSS styles 
 */
import { createApp } from "vue";
import App from "./App.vue";
import { registerPlugins } from "@/plugins";

import "@/assets/scss/global_styles.scss";
import "@/assets/scss/clients.scss";

const app = createApp(App);

registerPlugins(app);

app.mount("#app");