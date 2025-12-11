<template>
  <div>
    <div class="home-wrapper w-full min-h-screen bg-linear-to-b from-orange-100 via-orange-50 to-white">
      <Navbar />
      <div class="w-full">
        <div class="max-w-7xl mx-auto px-4">

          <section class="hero relative w-full rounded-4xl overflow-hidden mt-8 h-35 md:h-72 cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]">
            <div class="absolute inset-0 w-full h-full transition-all duration-700" :class="slideAnimation">
              <img :src="slides[currentSlide]" class="w-full h-full object-cover" />
            </div>

            <div class="absolute top-0 left-0 h-full w-[50%] sm:w-[45%] 
             md:w-[35%] lg:max-w-[500px] bg-linear-to-r bg-orange-500 hover:bg-orange-600
             flex flex-col justify-center p-6 rounded-r-xl text-white">
              <h1 class="text-3xl font-bold leading-tight">Nikmati<br />lezatnya</h1>
              <router-link to="/Order" class="hover:text-yellow-200 transition">Pesan sekarang</router-link>
            </div>

            <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              <span v-for="(s, i) in slides" :key="i" class="w-3 h-3 rounded-full"
                :class="i === currentSlide ? 'bg-white' : 'bg-white/40'"></span>
            </div>
          </section>
          <div class="flex flex-col mx-auto px-4 mt-10 w-full h-14 overflow-hidden">
            <div class="flex items-center gap-10 px-4 mt-1 text-lg font-semibold">

              <button @click="selectedCategory = 'Pizza'"
                :class="selectedCategory === 'Pizza' ? 'text-orange-500 font-bold' : ''">Pizza</button>

              <button @click="selectedCategory = 'Burger'"
                :class="selectedCategory === 'Burger' ? 'text-orange-500 font-bold' : ''">Burger</button>

              <button @click="selectedCategory = 'Kebab'"
                :class="selectedCategory === 'Kebab' ? 'text-orange-500 font-bold' : ''">Kebab</button>

            </div>

            <div class="w-full h-1 px-4 bg-orange-400 mt-1"></div>
          </div>


          <MenuGridMenu :items="filteredItems" />

        </div>
      </div>
      <Footer />
    </div>
  </div>

</template>

<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import MenuGridMenu from "../Menu'sComponents/MenuGridMenu.vue";
import { menuItems as menuData } from "../data/menuItems.js";
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
const selectedCategory = ref("Pizza");
const filteredItems = computed(() => {
  return menuData.filter(item => item.category === selectedCategory.value);
});
const slides = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

const currentSlide = ref(0);
const slideAnimation = ref("opacity-0 translate-x-5");

let slideInterval = null;

onMounted(() => {
  setTimeout(() => slideAnimation.value = "opacity-100 translate-x-0", 50);

  slideInterval = setInterval(() => {
    slideAnimation.value = "opacity-0 -translate-x-5";
    setTimeout(() => {
      currentSlide.value = (currentSlide.value + 1) % slides.length;
      slideAnimation.value = "opacity-100 translate-x-0";
    }, 300);
  }, 3000);
});

onBeforeUnmount(() => clearInterval(slideInterval));
</script>
