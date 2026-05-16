<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import Loader from "../components/Loader.vue";
import { getPost } from "../services/api";

const route = useRoute();
const router = useRouter();

const task = ref(null);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    task.value = await getPost(route.params.id);

    if (!task.value) {
      router.push("/404");
    }
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

function goBack() {
  router.back();
}
</script>

<template>
  <div>
    <button @click="goBack">
      Go Back
    </button>

    <RouterLink to="/">
      Home
    </RouterLink>

    <Loader v-if="loading" />

    <p v-if="error">{{ error }}</p>

    <div v-if="task">
      <h1>{{ task.name }}</h1>

      <p>{{ task.description || "No description available" }}</p>
    </div>
  </div>
</template>

<style scoped>
button {
  margin-right: 1rem;
}
</style>