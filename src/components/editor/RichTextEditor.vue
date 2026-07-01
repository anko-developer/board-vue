<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { Image } from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { watch } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    editable?: boolean;
  }>(),
  { editable: true }
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const editor = useEditor({
  content: props.modelValue,
  editable: props.editable,
  extensions: [StarterKit, Underline, Image, Table, TableRow, TableCell, TableHeader],
  onUpdate: ({ editor }) => {
    emit('update:modelValue', editor.getHTML());
  },
});

watch(
  () => props.modelValue,
  (newValue) => {
    if (editor.value && editor.value.getHTML() !== newValue) {
      editor.value.commands.setContent(newValue);
    }
  }
);

watch(
  () => props.editable,
  (val) => {
    editor.value?.setEditable(val);
  }
);
</script>

<template>
  <div class="border border-gray-300 rounded">
    <div
      v-if="editable && editor"
      class="flex flex-wrap gap-1 p-2 border-b border-gray-200 bg-gray-50"
    >
      <button
        type="button"
        class="px-2 py-1 text-sm rounded hover:bg-gray-200"
        :class="{ 'bg-gray-300': editor.isActive('bold') }"
        @click="editor.chain().focus().toggleBold().run()"
      >
        B
      </button>
      <button
        type="button"
        class="px-2 py-1 text-sm italic rounded hover:bg-gray-200"
        :class="{ 'bg-gray-300': editor.isActive('italic') }"
        @click="editor.chain().focus().toggleItalic().run()"
      >
        I
      </button>
      <button
        type="button"
        class="px-2 py-1 text-sm underline rounded hover:bg-gray-200"
        :class="{ 'bg-gray-300': editor.isActive('underline') }"
        @click="editor.chain().focus().toggleUnderline().run()"
      >
        U
      </button>
      <span class="w-px bg-gray-300 mx-1" />
      <button
        type="button"
        class="px-2 py-1 text-sm rounded hover:bg-gray-200"
        :class="{ 'bg-gray-300': editor.isActive('bulletList') }"
        @click="editor.chain().focus().toggleBulletList().run()"
      >
        ≡
      </button>
      <button
        type="button"
        class="px-2 py-1 text-sm rounded hover:bg-gray-200"
        :class="{ 'bg-gray-300': editor.isActive('orderedList') }"
        @click="editor.chain().focus().toggleOrderedList().run()"
      >
        1.
      </button>
    </div>
    <EditorContent
      :editor="editor"
      class="min-h-[250px] p-4 prose prose-sm max-w-none focus:outline-none"
    />
  </div>
</template>
