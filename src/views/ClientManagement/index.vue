<template>
  <div class="main-content-wrapper">
    <!-- Toast Notification -->
    <div v-if="toast.show" :class="['toast-message', toast.color]">
      {{ toast.text }}
    </div>

    <!-- Compact Page Header-->
    <div class="page-header-compact">
      <div>
        <h2 class="page-title">Client Management</h2>
        <p class="page-subtitle">
          Manage client records, project budgets, and automatic financial reports
        </p>
      </div>
      <v-btn color="primary" variant="flat" prepend-icon="mdi-plus" @click="openAddModal">
        Add Client
      </v-btn>
    </div>

    <!-- Summary KPI Cards -->
    <ClientTopCards :clients="clientsList" />

    <!-- Main Table Content -->
    <div class="client-content">
      <v-skeleton-loader
        v-if="loading"
        class="mx-auto"
        style="width: 100%; border-radius: 12px;"
        :loading="loading"
        type="table-heading, list-item-two-line, table-tfoot"
      ></v-skeleton-loader>

      <ClientTable
        v-else
        :clients="clientsList"
        @edit="openEditModal"
        @delete="openDeleteDialog"
        @search="searchClients"
      />
    </div>

    <!-- Add / Edit Client Vuetify Dialog -->
    <AddClient
      :show="showModal"
      :editData="editingClient"
      @closeModal="closeModal"
      @save="saveClient"
    />

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card rounded="lg">
        <v-card-title class="font-weight-bold">Delete Client</v-card-title>
        <v-card-text>Are you sure you want to delete this client?</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn color="red" variant="flat" @click="deleteClient">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import ClientTopCards from "./Components/ClientTopCards.vue";
import AddClient from "./Components/AddClient.vue";
import ClientTable from "./Components/ClientTable.vue";
import clientApi from "@/Api/Modules/client";

/**
 * ClientManagementIndex
 */
export default {
  name: "ClientManagementIndex",
  components: {
    ClientTopCards,
    AddClient,
    ClientTable,
  },
  data() {
    return {
      showModal: false,
      showDeleteDialog: false,
      clientToDelete: null,
      editingClient: null,
      toast: { show: false, text: "", color: "" },
      clientsList: [],
      loading: true,
    };
  },

  mounted() {
    this.fetchClients();
  },

  methods: {
    
    async fetchClients() {
      this.loading = true;
      try {
        const response = await clientApi.getClients();
        this.clientsList = response.data.data || [];
      } catch (error) {
        console.error("Error fetching clients:", error);
        this.triggerToast("Failed to load client data", "toast-red");
      } finally {
        this.loading = false;
      }
    },

    /**
     * Filters clients by phone number via the backend search endpoint.
     */
    async searchClients(phone) {
      this.loading = true;
      try {
        const response = phone
          ? await clientApi.searchClientByPhone(phone)
          : await clientApi.getClients();

        this.clientsList = response.data.data || [];
      } catch (error) {
        console.error("Error searching clients:", error);
        this.triggerToast("Failed to search clients", "toast-red");
      } finally {
        this.loading = false;
      }
    },

    /* --- Modal & Dialog Controls --- */
    openAddModal() {
      this.editingClient = null;
      this.showModal = true;
    },

    openEditModal(client) {
      this.editingClient = { ...client };
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
      this.editingClient = null;
    },

    openDeleteDialog(clientId) {
      this.clientToDelete = clientId;
      this.showDeleteDialog = true;
    },

    /**
     * Saves a new client or updates an existing client's phone, address, and project budget.
     */
    async saveClient(formData) {
      try {
        if (formData.id) {
          const updatePayload = {
            id: formData.id,
            phone: String(formData.phone).trim(),
            address: String(formData.address).trim(),
            project_budget: Number(formData.project_budget),
          };
          await clientApi.updateClient(updatePayload);
          this.triggerToast("Client updated successfully", "toast-yellow");
        } else {
          const createPayload = {
            name: String(formData.name).trim(),
            email: String(formData.email).trim(),
            phone: String(formData.phone).trim(),
            company: String(formData.company).trim(),
            employee_count:
              formData.employee_count === "" || formData.employee_count === null
                ? null
                : Number(formData.employee_count),
            address: String(formData.address).trim(),
            project_budget: Number(formData.project_budget),
          };
          await clientApi.addClient(createPayload);
          this.triggerToast("Client added successfully", "toast-green");
        }

        this.closeModal();
        this.fetchClients();
      } catch (error) {
        if (error.response && error.response.status === 422) {
          const validationErrors = error.response.data.errors;
          const firstErrorMessage = Object.values(validationErrors)[0][0];
          this.triggerToast(firstErrorMessage, "toast-red");
        } else {
          console.error("Error saving client:", error);
          this.triggerToast("Error saving data. Check console.", "toast-red");
        }
      }
    },

    /**
     * Deletes the selected client and refreshes the table.
     */
    async deleteClient() {
      try {
        await clientApi.deleteClient(this.clientToDelete);
        this.showDeleteDialog = false;
        this.clientToDelete = null;
        this.triggerToast("Client deleted successfully", "toast-red");
        this.fetchClients();
      } catch (error) {
        console.error("Error deleting client:", error);
        this.triggerToast("Failed to delete client", "toast-red");
      }
    },

    /**
     * Displays a temporary toast banner in the top-right corner.
     */
    triggerToast(message, colorClass) {
      this.toast = { show: true, text: message, color: colorClass };
      setTimeout(() => {
        this.toast.show = false;
      }, 3000);
    },
  },
};
</script>