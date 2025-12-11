<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white p-5 rounded-xl shadow-xl w-72">

      <h2 class="text-lg font-bold mb-2">Tambah ke keranjang?</h2>

      <p class="text-gray-700">{{ props.item.title }}</p>
      <p class="font-bold mt-2">Rp {{ props.item.price.toLocaleString("id-ID") }}</p>

      <div class="flex justify-end gap-2 mt-4">
        <button @click="$emit('cancel')" class="px-3 py-1 bg-gray-200 rounded-lg">Batal</button>

        <button 
          @click="$emit('confirm', props.item)" 
          class="px-3 py-1 bg-orange-500 text-white rounded-lg"
        >
          Tambah
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object
})
</script>
