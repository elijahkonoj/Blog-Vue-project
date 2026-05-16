<script setup>
import ErrorBoundary from "./components/ErrorBoundary.vue";
import Loader from "./components/Loader.vue";
</script>

<template>
  <ErrorBoundary>
    <Suspense>
      <template #default>
        <RouterView />
      </template>

      <template #fallback>
        <Loader />
      </template>
    </Suspense>
  </ErrorBoundary>
</template>
