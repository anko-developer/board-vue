<script setup lang="ts">
defineEmits<{
  clickDialog: [];
}>();
</script>

<template>
  <header class="flex justify-end mb-[16px]">
    <button
      class="px-6 py-3 border border-gray-400 rounded text-sm hover:bg-gray-50 active:bg-gray-100"
      @click="$emit('clickDialog')"
    >
      글작성
    </button>
  </header>
</template>
