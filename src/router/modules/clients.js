/**
 * Client Management & Reports Routes
 */
export default [
  {
    path: "/",
    component: () => import("@/layouts/default.vue"),
    children: [
      {
        path: "",
        redirect: "/clients",
      },
      {
        path: "/clients",
        name: "clients",
        component: () => import("@/views/ClientManagement/index.vue"),
      },
      {
        path: "/client-reports",
        name: "client-reports",
        component: () => import("@/views/ClientReports/index.vue"),
      },
    ],
  },
];