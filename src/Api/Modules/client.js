import { api } from "../index";

export default {
  /**
   * Fetch all clients (Report & Table).
   */
  async getClients() {
    return await api.get("/client-management/get-clients");
  },

  /**
   * Fetch a single client by ID.
   */
  async getSingleClient(id) {
    return await api.get(`/client-management/get-client/${id}`);
  },

  /**
   * Search clients by phone number.
   */
  async searchClientByPhone(phone) {
    return await api.get("/client-management/search-client", {
      params: { phone },
    });
  },

  /**
   * Create a new client.
   */
  async addClient(payload) {
    return await api.post("/client-management/create-client", payload);
  },

  /**
   * Update client phone, address, and project budget.
   */
  async updateClient(payload) {
    return await api.put("/client-management/update-client", payload);
  },

  /**
   * Delete a client by ID.
   */
  async deleteClient(id) {
    return await api.delete(`/client-management/delete-client/${id}`);
  },
};