<template>
  <div class="layout-wrapper">
    <HeaderComponent />
    <div class="layout-body">
      <SideBar />
      <main class="layout-content">
        <router-view />
      </main>
    </div>
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from "@/components/HeaderComponent.vue";
import SideBar from "@/components/SideBar.vue";
import FooterComponent from "@/components/FooterComponent.vue";

export default {
  name: "DefaultLayout",
  components: {
    HeaderComponent,
    SideBar,
    FooterComponent,
  },
};
</script>