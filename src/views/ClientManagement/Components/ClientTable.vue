<template>
  <!-- Client Search & Report Table Section -->
  <div class="client-table-section">
    <div class="table-toolbar mb-4">
      <!-- Numeric-Only Search Client by Phone -->
      <div class="search-box">
        <v-text-field
          :model-value="searchPhone"
          variant="outlined"
          density="compact"
          bg-color="surface"
          hide-details
          inputmode="numeric"
          placeholder="Search by phone number (digits only)..."
          prepend-inner-icon="mdi-phone-search"
          @keydown="allowOnlyNumbers"
          @update:model-value="sanitizePhoneInput"
          @keyup.enter="triggerSearch"
        />
        <v-btn color="primary" variant="flat" class="ml-2" @click="triggerSearch">
          Search
        </v-btn>
        <v-btn
          color="secondary"
          variant="flat"
          class="ml-2"
          @click="resetSearch"
        >
          Reset
        </v-btn>
      </div>
    </div>

    <!-- Vuetify Data Table -->
    <v-card class="modern-table table-card" elevation="1" rounded="lg">
      <v-data-table :headers="headers" :items="clients" item-value="id">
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

        <template v-slot:item.action="{ item }">
          <div class="action-icons">
            <i
              class="fas fa-pen edit-icon"
              title="Edit Client"
              @click="$emit('edit', item)"
            ></i>
            <i
              class="fas fa-trash delete-icon"
              title="Delete Client"
              @click="$emit('delete', item.id)"
            ></i>
          </div>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script>
/**
 * ClientTable Component
 */
export default {
  name: "ClientTable",
  props: {
    clients: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      searchPhone: "",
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
        { title: "Actions", key: "action", sortable: false, align: "center" },
      ],
    };
  },
  methods: {
    /**
     * Formats numeric values to 2 decimal places.
     */
    formatAmount(value) {
      return Number(value || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },

    /**
     * Blocks non-numeric keys.
     */
    allowOnlyNumbers(event) {
      const allowedKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "Enter",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
      ];

      if (
        allowedKeys.includes(event.key) ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      if (!/^[0-9]$/.test(event.key)) {
        event.preventDefault();
      }
    },

    /**
     * Strips any non-digit characters.
     */
    sanitizePhoneInput(value) {
      this.searchPhone = String(value || "").replace(/\D/g, "");
    },

    /**
     * Emits the numeric phone query to the parent component.
     */
    triggerSearch() {
      this.$emit("search", this.searchPhone.trim());
    },

    /**
     * Clears the search input and reloads the full client list.
     */
    resetSearch() {
      this.searchPhone = "";
      this.$emit("search", "");
    },
  },
};
</script>