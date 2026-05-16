<script setup>
import { ref, onMounted } from "vue";
import BlogCard from "../components/BlogCard.vue";
import Loader from "../components/Loader.vue";
import { getPosts } from "../services/api";

const tasks = ref([]);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    tasks.value = await getPosts();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <h1>Blog Posts</h1>

    <p v-if="error">{{ error }}</p>

    <Loader v-if="loading" />

    <BlogCard
      v-for="task in tasks"
      :key="task.id"
      :post="task"
    />
  </div>
</template>