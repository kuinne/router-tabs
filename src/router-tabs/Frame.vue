<template>
  <iframe
    :src="src"
    frameborder="0"
    style="width: 100%; height: 100%; border: none;"
  />
</template>

<script setup lang="ts">
defineProps<{ src: string }>()
</script>
