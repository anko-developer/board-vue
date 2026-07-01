<script setup lang="ts">
import { ref } from 'vue';
import { SEARCH_OPTIONS, type SearchOption } from '@/constants/search';

const emit = defineEmits<{
  clickSearch: [searchInfo: { type: SearchOption; search: string }];
}>();

const searchInfo = ref<{ type: SearchOption; search: string }>({
  type: 'All',
  search: '',
});
</script>

<template>
  <div class="flex gap-2 items-center justify-center mt-[20px]">
    <select
      v-model="searchInfo.type"
      class="min-w-[120px] px-3 py-4 border border-gray-300 rounded text-sm"
    >
      <option
        v-for="(label, key) in SEARCH_OPTIONS"
        :key="key"
        :value="key"
      >
        {{ label }}
      </option>
    </select>
    <input
      v-model="searchInfo.search"
      type="text"
      placeholder="검색어를 입력해주세요."
      class="min-w-[300px] px-3 py-4 border border-gray-300 rounded text-sm"
    />
    <button
      class="px-6 py-4 border border-gray-400 rounded text-sm hover:bg-gray-50"
      @click="emit('clickSearch', searchInfo)"
    >
      검색
    </button>
  </div>
</template>
