<template>
  <section class="menu-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-4 mb-10 mt-10">
    <MenuCardOrder 
      v-for="item in items" 
      :key="item.id" 
      :item="item"
    
      @add-to-cart="$emit('add-to-cart', item)" 
    />
  </section>
</template>

<script setup>
import MenuCardOrder from "../OrdersComponents/MenuCardOrder.vue";
defineProps({ items: Array })
defineEmits(["add-to-cart"])
</script>
