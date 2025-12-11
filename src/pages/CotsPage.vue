<template>
<div>
    <div class="home-wrapper w-screen min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">
        <Navbar />
 
  <section class="grid md:grid-cols-2 gap-8 mx-auto py-16 px-6 items-center">
    <div class="text-center md:text-start lg:text-start">
      <h2 class="text-4xl font-semibold mb-3 ">Prima Hafidz Maulana</h2>
      <h2 class="text-2xl font-semibold mb-3">11241074-Informatika-Institute Teknologi Kalimantan</h2>
      <p class="text-gray-600 text-sm leading-relaxed mb-4">
        Saya adalah seorang mahasiswa Dari Institute Teknologi Kalimantan angkatan 2024. Saya mencoba untuk meningkatkan hard soft skill dan hard skil saya untuk ke jenjang ke depannya. 
      </p>
    </div>

    <img src="/images/Aku.jpg" class="hidden md:flex :flex lg:flex ounded-xl shadow-xl object-cover w-full h-80 cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]" />
  </section>

  <section class="mx-auto py-16 px-6">

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <div class="border bg-white shadow-lg rounded-xl p-6 text-center cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]">
        <img src="/images/Anime1.jpg" class="w-16 mx-auto mb-4 opacity-90" />
        <h3 class="font-semibold text-lg mb-2">Vibe Coder</h3>
        <p class="text-gray-600 text-sm">Using html + tailwind css.</p>
      </div>

      <div class="border bg-white shadow-lg rounded-xl p-6 text-center cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]">
        <img src="/images/Anime2.jpg" class="w-16 mx-auto mb-4 opacity-90" />
        <h3 class="font-semibold text-lg mb-2">Web Designer</h3>
        <p class="text-gray-600 text-sm">Designer - Website with figma.</p>
      </div>

      <div class="border bg-white shadow-lg rounded-xl p-6 text-center cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]">
        <img src="/images/Anime3.jpg" class="w-16 mx-auto mb-4 opacity-90" />
        <h3 class="font-semibold text-lg mb-2">Game Designer</h3>
        <p class="text-gray-600 text-sm">Designer - Game with godots and Unity.</p>
      </div>

    </div>
  </section>
 
            <Footer />
</div>

        </div>
</template>


<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import {ref} from "vue";


</script>