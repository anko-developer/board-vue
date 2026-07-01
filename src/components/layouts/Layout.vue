<script setup lang="ts">
import Header from './Header.vue';
</script>

<template>
  <div>
    <Header />
    <div class="pt-[80px] pb-[24px] px-4 max-w-screen-xl mx-auto">
      <RouterView />
    </div>
  </div>
</template>
