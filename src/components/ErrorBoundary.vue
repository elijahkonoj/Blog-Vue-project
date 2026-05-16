<script setup>
import { ref, onErrorCaptured } from "vue";

const hasError = ref(false);
const errorMessage = ref("");

onErrorCaptured((error) => {
  hasError.value = true;
  errorMessage.value = error.message;

  return false;
});
</script>

<template>
  <div v-if="hasError">
    <h2>Error Occurred</h2>

    <p>{{ errorMessage }}</p>

    <RouterLink to="/">
      Return Home
    </RouterLink>
  </div>

  <slot v-else />
</template>