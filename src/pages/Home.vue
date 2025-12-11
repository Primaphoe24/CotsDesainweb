<script setup>
import { ref } from "vue";
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import HeroSlider from "../Home'sComponents/HeroSlider.vue";
import MenuGrid from "../Home'sComponents/MenuGridHm.vue";
import { menuItems as menuData } from "../data/menuItems.js";
const menuItems = ref(menuData);
</script>


<template>
  <div class="home-wrapper w-screen min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">

    <Navbar />

    <div class="home-container w-full max-w-7xl mx-auto px-4">
    
        <HeroSlider />

      <div class="mt-10 text-center text-lg font-semibold">Our Favorite Menu</div>
      <div class="flex justify-center mt-1">
        <div class="w-40 h-1 bg-orange-500 rounded-full"></div>
      </div>

      <MenuGrid :items="menuItems" />
    </div>

    <Footer />
  </div>
</template>