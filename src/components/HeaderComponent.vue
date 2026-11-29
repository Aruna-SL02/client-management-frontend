<template>
  <!-- Top Application Header -->
  <header class="app-header">
    <div class="header-left">
      <i class="fas fa-briefcase brand-icon"></i>
      <span class="brand-title">Client Management System</span>
    </div>

    <!-- Admin Dropdown Menu with Theme Toggle -->
    <div class="header-right">
      <v-menu :close-on-content-click="false" location="bottom end">
        <template v-slot:activator="{ props }">
          <button v-bind="props" class="admin-menu-btn">
            <i class="fas fa-user-circle"></i>
            <span>Admin</span>
            <i class="fas fa-chevron-down chevron-icon"></i>
          </button>
        </template>

        <v-card min-width="230" class="pa-2">
          <v-list density="compact">
            <v-list-subheader>APPEARANCE</v-list-subheader>
            <v-list-item>
              <div class="theme-toggle-row">
                <div class="theme-label">
                  <i :class="isDark ? 'fas fa-moon' : 'fas fa-sun'"></i>
                  <span>{{ isDark ? "Dark Mode" : "Light Mode" }}</span>
                </div>
                <v-switch
                  :model-value="isDark"
                  color="primary"
                  density="compact"
                  hide-details
                  @update:model-value="toggleTheme"
                />
              </div>
            </v-list-item>
          </v-list>
        </v-card>
      </v-menu>
    </div>
  </header>
</template>

<script>
import { useTheme } from "vuetify";

/**
 * HeaderComponent
 * Displays the application brand and the Admin dropdown with Dark/Light theme control.
 */
export default {
  name: "HeaderComponent",
  setup() {
    const theme = useTheme();
    return { theme };
  },
  computed: {
    /**
     * Returns true when Vuetify's active theme is dark.
     */
    isDark() {
      return this.theme.global.current.value.dark;
    },
  },
  methods: {
    /**
     * Switches between Light and Dark themes and persists the choice in localStorage.
     */
    toggleTheme() {
      const nextTheme = this.isDark ? "light" : "dark";
      if (typeof this.theme.change === "function") {
        this.theme.change(nextTheme);
      } else {
        this.theme.global.name.value = nextTheme;
      }
      localStorage.setItem("app-theme", nextTheme);
    },
  },
};
</script>