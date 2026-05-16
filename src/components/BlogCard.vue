<script setup>
const props = defineProps({
  post: Object,
})
</script>

<template>
  <div class="card">
    <h2>{{ props.post?.name || "untitled post" }}</h2>

    <p>
      {{ props.post?.description?.slice(0, 100) || "No description available" }}...
    </p>

    <RouterLink :to="`/tasks/${props.post?.id}`">
      Read More
    </RouterLink>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
</style>