<template>
  <div class="main-content-wrapper">
    <!-- Screen-Only Report Controls & Table -->
    <div class="no-print">
      <!-- Compact Header -->
      <div class="page-header-compact">
        <div>
          <h2 class="page-title">Client Reports</h2>
          <p class="page-subtitle">
            Select specific client records or print the complete financial report
          </p>
        </div>

        <div class="report-actions">
          <v-btn
            color="primary"
            variant="flat"
            prepend-icon="mdi-printer-check"
            :disabled="selectedIds.length === 0"
            @click="printSelected"
          >
            Print Selected ({{ selectedIds.length }})
          </v-btn>

          <v-btn
            color="secondary"
            variant="flat"
            prepend-icon="mdi-printer"
            :disabled="clientsList.length === 0"
            @click="printAll"
          >
            Print All
          </v-btn>
        </div>
      </div>

      <!-- Loading Skeleton -->
      <v-skeleton-loader
        v-if="loading"
        class="mx-auto"
        style="width: 100%; border-radius: 12px;"
        :loading="loading"
        type="table-heading, list-item-two-line, table-tfoot"
      ></v-skeleton-loader>

      <!-- Selectable Report Table Component -->
      <ClientReportTable
        v-else
        v-model:selectedIds="selectedIds"
        :clients="clientsList"
      />
    </div>

    <!-- Print-Only Custom Document Component -->
    <ClientPrintTemplate
      :clients="clientsToPrint"
      :generatedAt="generatedAt"
    />
  </div>
</template>

<script>
import ClientReportTable from "./Components/ClientReportTable.vue";
import ClientPrintTemplate from "./Components/ClientPrintTemplate.vue";
import clientApi from "@/Api/Modules/client";

/**
 * ClientReportsIndex
 * Coordinates fetching report records, row selection, and triggering the custom print view.
 */
export default {
  name: "ClientReportsIndex",
  components: {
    ClientReportTable,
    ClientPrintTemplate,
  },
  data() {
    return {
      clientsList: [],
      selectedIds: [],
      clientsToPrint: [],
      generatedAt: "",
      loading: true,
    };
  },
  mounted() {
    this.fetchReportData();
  },
  methods: {
    /**
     * Fetches all client records from the backend API.
     */
    async fetchReportData() {
      this.loading = true;
      try {
        const response = await clientApi.getClients();
        this.clientsList = response.data.data || [];
      } catch (error) {
        console.error("Error loading client report:", error);
      } finally {
        this.loading = false;
      }
    },

    /**
     * Prints only the clients checked in the table.
     */
    printSelected() {
      this.clientsToPrint = this.clientsList.filter((client) =>
        this.selectedIds.includes(client.id),
      );
      this.triggerPrint();
    },

    /**
     * Prints all registered clients regardless of checkbox selection.
     */
    printAll() {
      this.clientsToPrint = [...this.clientsList];
      this.triggerPrint();
    },

    /**
     * Updates the report timestamp, waits for DOM render, and opens the browser print dialog.
     */
    triggerPrint() {
      this.generatedAt = new Date().toLocaleString();
      this.$nextTick(() => {
        window.print();
      });
    },
  },
};
</script>