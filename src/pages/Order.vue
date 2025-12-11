<script setup>

import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import Order from "../OrdersComponents/OrderComp.vue"; 


</script>

<template>
  <div class="home-wrapper w-full min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">
    <Navbar />

    <Order />
      

  <Footer />
  </div>
</template>