<template>
  <div 
    class="bg-white rounded-xl shadow-lg p-3 cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]"
  >
    <div class="border relative">
      <img :src="item.img" class="rounded-xl w-full aspect-4/3 object-cover" />
      <span class="absolute top-2 right-2 bg-white p-1 rounded-full shadow">❤️</span>
    </div>

    <h3 class="mt-3 font-semibold text-sm">{{ item.title }}</h3>

    <div class="flex justify-between items-center mt-1">
      <p class="text-xs text-gray-500">{{ item.category }}</p>
      <p class="font-bold">&{{ item.price }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: Object
});
</script>
