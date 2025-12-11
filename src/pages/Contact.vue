<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import ContactForm from "../Contact'sComponents/ContactForm.vue"; 
</script>

<template>
  <div class="home-wrapper w-full min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">
    <Navbar />

    <ContactForm />

    <Footer />
  </div>
</template>
