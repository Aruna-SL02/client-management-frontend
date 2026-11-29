<template>
  <!-- Summary KPI Cards Row -->
  <div class="top-cards-grid">
    <v-card class="stat-card" elevation="1" rounded="lg">
      <div class="stat-icon blue">
        <i class="fas fa-users"></i>
      </div>
      <div class="stat-info">
        <span class="stat-label">Total Clients</span>
        <h3 class="stat-value">{{ clients.length }}</h3>
      </div>
    </v-card>

    <v-card class="stat-card" elevation="1" rounded="lg">
      <div class="stat-icon indigo">
        <i class="fas fa-wallet"></i>
      </div>
      <div class="stat-info">
        <span class="stat-label">Total Project Budget</span>
        <h3 class="stat-value">{{ formatAmount(totalBudget) }}</h3>
      </div>
    </v-card>

    <v-card class="stat-card" elevation="1" rounded="lg">
      <div class="stat-icon amber">
        <i class="fas fa-percent"></i>
      </div>
      <div class="stat-info">
        <span class="stat-label">Total Discounts</span>
        <h3 class="stat-value">{{ formatAmount(totalDiscount) }}</h3>
      </div>
    </v-card>

    <v-card class="stat-card" elevation="1" rounded="lg">
      <div class="stat-icon green">
        <i class="fas fa-chart-line"></i>
      </div>
      <div class="stat-info">
        <span class="stat-label">Total Final Value</span>
        <h3 class="stat-value">{{ formatAmount(totalFinalValue) }}</h3>
      </div>
    </v-card>
  </div>
</template>

<script>
/**
 * ClientTopCards Component
 */
export default {
  name: "ClientTopCards",
  props: {
    clients: {
      type: Array,
      required: true,
    },
  },
  computed: {
    totalBudget() {
      return this.clients.reduce((sum, c) => sum + Number(c.project_budget || 0), 0);
    },
    totalDiscount() {
      return this.clients.reduce((sum, c) => sum + Number(c.discount_value || 0), 0);
    },
    totalFinalValue() {
      return this.clients.reduce((sum, c) => sum + Number(c.final_project_value || 0), 0);
    },
  },
  methods: {
   
    formatAmount(val) {
      return Number(val || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
  },
};
</script>