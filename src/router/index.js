import { createRouter, createWebHistory } from "vue-router";

const HomeView = () => import("../views/HomeViews.vue");
const PostDetailView = () => import("../views/PostDetailView.vue");
const NotFoundView = () => import("../views/NotFoundView.vue");

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },

    {
      path: "/tasks/:id",
      name: "task-detail",
      component: PostDetailView,
      props: true,
    },

    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: NotFoundView,
    },
  ],
});

export default router;