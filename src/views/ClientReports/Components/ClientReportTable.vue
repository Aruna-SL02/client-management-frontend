<template>
  <!-- Selectable Client Report Data Table -->
  <v-card class="modern-table table-card" elevation="1" rounded="lg">
    <div class="selection-bar pa-3 d-flex justify-space-between align-center">
      <span class="selection-info">
        <i class="fas fa-check-square mr-2 text-primary"></i>
        <strong>{{ selectedIds.length }}</strong> of <strong>{{ clients.length }}</strong>
        client(s) selected for printing
      </span>

      <v-btn
        v-if="selectedIds.length > 0"
        size="small"
        variant="text"
        color="secondary"
        @click="$emit('update:selectedIds', [])"
      >
        Clear Selection
      </v-btn>
    </div>

    <v-divider />

    <v-data-table
      :model-value="selectedIds"
      :headers="headers"
      :items="clients"
      item-value="id"
      show-select
      :items-per-page="25"
      @update:model-value="$emit('update:selectedIds', $event)"
    >
      <template v-slot:item.project_budget="{ item }">
        {{ formatAmount(item.project_budget) }}
      </template>

      <template v-slot:item.service_charge="{ item }">
        {{ formatAmount(item.service_charge) }}
      </template>

      <template v-slot:item.discount_value="{ item }">
        {{ formatAmount(item.discount_value) }}
      </template>

      <template v-slot:item.final_project_value="{ item }">
        <strong>{{ formatAmount(item.final_project_value) }}</strong>
      </template>
    </v-data-table>
  </v-card>
</template>

<script>
/**
 * ClientReportTable Component
 */

export default {
  name: "ClientReportTable",
  props: {
    clients: {
      type: Array,
      required: true,
    },
    selectedIds: {
      type: Array,
      default: () => [],
    },
  },
  emits: ["update:selectedIds"],
  data() {
    return {
      headers: [
        { title: "Name", key: "name" },
        { title: "Email", key: "email" },
        { title: "Phone", key: "phone" },
        { title: "Company", key: "company" },
        { title: "Address", key: "address" },
        { title: "Project Budget", key: "project_budget", align: "end" },
        { title: "Service Charge", key: "service_charge", align: "end" },
        { title: "Discount Value", key: "discount_value", align: "end" },
        { title: "Final Project Value", key: "final_project_value", align: "end" },
      ],
    };
  },
  methods: {
    
    formatAmount(value) {
      return Number(value || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
  },
};
</script>