<template>
    <div class="flex justify-center">
  <section class="w-full menu-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-4 mb-10 mt-10">
    <MenuCardMenu 
      v-for="item in items" 
      :key="item.id" 
      :item="item"
    />
  </section>
    </div>
</template>

<script setup>
import MenuCardMenu from "../Menu'sComponents/MenuCardMenu.vue";

defineProps({
  items: Array
});
</script>
