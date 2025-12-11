<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import AboutHero from "../About'sComponents/AboutHero.vue";
import AboutVisi from "../About'sComponents/AboutVisi.vue";
import AboutMisi from "../About'sComponents/AboutMisi.vue";
import AboutWhy from "../About'sComponents/AboutWhy.vue";
import AboutStory from "../About'sComponents/AboutStory.vue";
import AboutBranches from "../About'sComponents/AboutBranches.vue";

defineOptions({
  directives: {
  },
});
</script>



<template>
  <div class="home-wrapper w-full min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">

    <Navbar />
<div class ="max-w-7xl mx-auto">
    <AboutHero />
    <AboutVisi />
    <AboutMisi />
    <AboutWhy />
    <AboutStory />
    <AboutBranches />
</div>

    <Footer />
    
  </div>
</template>
