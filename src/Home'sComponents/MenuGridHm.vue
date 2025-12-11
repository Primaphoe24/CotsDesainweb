<template>
  <div class="w-full flex justify-center">
  <section class="menu-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mt-10 px-4 lg:w-[2000px] mb-10">
    <MenuCard 
      v-for="item in items" 
      :key="item.id" 
      :item="item"
    />
  </section>
  </div>
</template>

<script setup>
import MenuCard from "../Home'sComponents/MenuCardHm.vue";

defineProps({
  items: Array
});
</script>
