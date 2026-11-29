<template>
  <!-- Vuetify Dialog for Adding and Editing Clients -->
  <v-dialog
    :model-value="show"
    max-width="640"
    persistent
    @update:model-value="handleDialogClose"
  >
    <v-card rounded="lg">
      <!-- Dialog Header -->
      <v-card-title class="d-flex justify-space-between align-center pa-4 border-b">
        <span class="text-h6 font-weight-bold">
          {{ form.id ? "Edit Client" : "Add New Client" }}
        </span>
        <v-btn icon variant="text" size="small" @click="$emit('closeModal')">
          <i class="fas fa-times"></i>
        </v-btn>
      </v-card-title>

      <!-- Vuetify Form Body -->
      <v-card-text class="pa-5">
        <v-form ref="clientForm" v-model="isFormValid" @submit.prevent="storeClient">
          <v-row dense>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.name"
                label="Client Name *"
                variant="outlined"
                density="comfortable"
                :disabled="Boolean(form.id)"
                :rules="[required]"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.email"
                label="Email Address *"
                type="email"
                variant="outlined"
                density="comfortable"
                :disabled="Boolean(form.id)"
                :rules="[required, validEmail]"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.phone"
                label="Phone Number *"
                variant="outlined"
                density="comfortable"
                :rules="[required]"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.company"
                label="Company Name *"
                variant="outlined"
                density="comfortable"
                :disabled="Boolean(form.id)"
                :rules="[required]"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.employee_count"
                label="Company Employees (Discount)"
                hint=">100 = 5%, <100 = 2%, blank = 0%"
                persistent-hint
                type="number"
                min="0"
                variant="outlined"
                density="comfortable"
                :disabled="Boolean(form.id)"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.project_budget"
                label="Project Budget *"
                type="number"
                min="0"
                step="0.01"
                variant="outlined"
                density="comfortable"
                :rules="[required, positiveNumber]"
              />
            </v-col>

            <v-col cols="12" class="mt-2">
              <v-textarea
                v-model="form.address"
                label="Address *"
                rows="2"
                variant="outlined"
                density="comfortable"
                :rules="[required]"
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <!-- Dialog Footer Actions -->
      <v-card-actions class="pa-4 pt-0">
        <v-spacer />
        <v-btn variant="text" @click="$emit('closeModal')">Cancel</v-btn>
        <v-btn
          color="primary"
          variant="flat"
          :disabled="!isFormValid"
          @click="storeClient"
        >
          {{ form.id ? "Save Changes" : "Add Client" }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
/**
 * AddClient Component
 */
export default {
  name: "AddClient",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    editData: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      isFormValid: false,
      form: {
        name: "",
        email: "",
        phone: "",
        company: "",
        employee_count: "",
        address: "",
        project_budget: "",
      },
    };
  },
  watch: {
    /**
     * Populates form fields when opening in Edit mode or resets them for Add mode.
     */
    show(isOpen) {
      if (isOpen) {
        if (this.editData) {
          this.form = { ...this.editData };
        } else {
          this.form = {
            name: "",
            email: "",
            phone: "",
            company: "",
            employee_count: "",
            address: "",
            project_budget: "",
          };
        }
      }
    },
  },
  methods: {
    /**
     * Emits close event when dialog backdrop or close button is triggered.
     */
    handleDialogClose(val) {
      if (!val) this.$emit("closeModal");
    },

    /**
     * Validation rule: ensures field is not empty.
     */
    required(v) {
      return (v !== null && v !== undefined && String(v).trim() !== "") || "This field is required";
    },

    /**
     * Validation rule: ensures a valid email format.
     */
    validEmail(v) {
      return /.+@.+\..+/.test(v) || "Email must be valid";
    },

    /**
     * Validation rule: ensures numeric budget is non-negative.
     */
    positiveNumber(v) {
      return Number(v) >= 0 || "Must be 0 or greater";
    },

    /**
     * Validates the form and emits the payload to the parent index.vue.
     */
    async storeClient() {
      const { valid } = await this.$refs.clientForm.validate();
      if (valid) {
        this.$emit("save", { ...this.form });
      }
    },
  },
};
</script>