<template>
  <!-- Left Navigation Sidebar -->
  <aside class="app-sidebar">
    <!-- Top Menu Links -->
    <div class="sidebar-top">
      <div class="sidebar-title">NAVIGATION</div>
      <ul class="sidebar-menu">
        <li>
          <router-link to="/clients" class="sidebar-link" active-class="active">
            <i class="fas fa-users"></i>
            <span>Client Management</span>
          </router-link>
        </li>
        <li class="mt-2">
          <router-link to="/client-reports" class="sidebar-link" active-class="active">
            <i class="fas fa-file-invoice-dollar"></i>
            <span>Client Reports</span>
          </router-link>
        </li>
      </ul>
    </div>

    <!-- Bottom Logout Action -->
    <div class="sidebar-bottom">
      <button class="logout-btn" @click="handleLogout">
        <i class="fas fa-sign-out-alt"></i>
        <span>Logout</span>
      </button>
    </div>
  </aside>
</template>

<script>
/**
 * SideBar
 * Renders the primary module navigation and bottom Logout button.
 */
export default {
  name: 'SideBar',
  methods: {
    /**
     * Handles logout action with user confirmation.
     */
    handleLogout() {
      const confirmed = window.confirm('Are you sure you want to log out?')
      if (confirmed) {
        localStorage.removeItem('token')
        this.$router.push('/clients')
      }
    },
  },
}
</script>
