<template>
  <div 
    class="bg-white rounded-xl shadow-lg p-3 cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]"
    @click="$emit('add-to-cart', item)"
  >
    <div class="relative">
      <img :src="item.img" class="rounded-xl w-full aspect-4/3 object-cover" />
    </div>

    <h3 class="mt-3 font-semibold text-sm">{{ item.title }}</h3>

    <div class="flex justify-between items-center mt-1">
      <p class="text-xs text-gray-500">{{ item.category }}</p>
      <p class="font-bold">Rp {{ item.price }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({ item: Object })
defineEmits(["add-to-cart"])
</script>
