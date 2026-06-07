<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<template>
  <RouterView />
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background: #f5f5f5;
  color: #333;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: inherit;
}

input, select, textarea {
  font-family: inherit;
}

/* Vue Router link styles */
.router-link-active {
  color: #667eea !important;
}

.router-link-exact-active {
  color: #5a67d8 !important;
}
</style>