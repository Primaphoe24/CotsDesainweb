<template>
 <div class="page-wrapper">  
    <!-- Page Content -->
    <div>
      <div class="w-screen">
        <div class="max-w-7xl mx-auto px-4">

          <!-- Top Area -->
          <div class="flex items-center justify-center gap-5 mx-auto px-4 mt-8 w-full">
            <button @click="showLogin = true" class="w-32 bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 
            shadow-xl font-medium text-black py-2 px-3 rounded-lg text-center cursor-pointer 
           transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl 
           animate-[float_4s_ease-in-out_infinite]">
              Log in
            </button>

            <input v-model="searchQuery" type="text" placeholder="What would you like to eat?"
              class="w-full bg-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400">
          </div>

          <!-- Hero -->
          <div class="mx-auto px-4">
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
                  :class="i === currentSlide ? 'bg-white' : 'bg-white/40'">
                </span>
              </div>
            </section>
          </div>

          <!-- Title -->
          <div class="flex flex-col mx-auto px-4 mt-10 w-full h-14">
            <div class="flex items-center justify-center gap-10 px-4 mt-1 text-lg font-semibold">
              All food list!
            </div>
            <div class="w-full h-1 flex justify-center">
              <div class="w-36 h-1 bg-orange-500 rounded-full"></div>
            </div>
          </div>

          <!-- Menu Grid -->
          <MenuGridOrder :items="filteredMenu" @add-to-cart="openAddPopup" />

        </div>
      </div>
    </div>

    <!-- Pop Ups -->
    <LoginPopup :show="showLogin" @close="showLogin = false" />

    <!-- CART OVERLAY -->
    <div v-if="showCart" @click="showCart = false" class="fixed inset-0 bg-black/40 z-40"></div>

  
    <!-- Side Bar -->
<div
  class="fixed top-16 right-1 sm:w-[200px] lg:w-[370px] bg-white rounded-xl shadow-xl z-50 
  p-5 transition-all duration-300"
  :class="showCart ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0 pointer-events-none'"
>
  <h2 class="text-xl font-bold mb-4">Your Cart</h2>

  <!-- Location Selector -->
  <div class="mb-4">
    <label class="block font-semibold text-gray-700">Delivery Location</label>
    <select v-model="selectedLocation" class="w-full bg-gray-200 p-2 rounded-lg mt-1">
      <option disabled value="">-- Select Location --</option>
      <option value="Home">Home</option>
      <option value="Campus">Campus</option>
      <option value="Office">Office</option>
    </select>
  </div>

  <!-- Cart List -->
  <div v-if="cart.length > 0" class="space-y-3 mb-4">
    <div v-for="item in cart" :key="item.id" class="flex justify-between items-center">
      <div>
        <p class="font-semibold">{{ item.title }}</p>
        <p class="text-sm text-gray-500">Qty: {{ item.qty }}</p>
      </div>
      <div class="text-right">
        <p>Rp {{ item.price * item.qty }}</p>
        <button
          class="text-red-500 text-sm hover:underline"
          @click="removeItem(item.id)"
        >
          Remove
        </button>
      </div>
    </div>
  </div>

  <!-- Empty -->
  <div v-else class="text-gray-500">Your cart is empty.</div>

  <!-- Footer Total -->
  <div v-if="cart.length > 0" class="border-t pt-3 mt-3">
    <div class="flex justify-between">
      <span>Subtotal:</span>
      <span>Rp {{ subtotal }}</span>
    </div>

    <div class="flex justify-between">
      <span>Delivery Fee:</span>
      <span>Rp {{ deliveryFee }}</span>
    </div>

    <div class="flex justify-between font-bold text-lg mt-2">
      <span>Total:</span>
      <span>Rp {{ total }}</span>
    </div>

    <button
      class="w-full mt-4 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
    >
      Checkout
    </button>
  </div>
</div>


    <!-- Floating Cart Button -->
    <button 
      @click="showCart = true"
      class="fixed bottom-5 right-5 bg-orange-500 text-white text-xl 
            p-4 rounded-full shadow-lg hover:bg-orange-600 transition z-50">
      ➤
    </button>

    <!-- Add to Cart -->
    <AddToCartPopup 
      v-if="showAddPopup && selectedItem" 
      :item="selectedItem" 
      @confirm="addToCart" 
      @cancel="showAddPopup = false" 
    />

  </div> 


</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import LoginPopup from "../components/LoginPopup.vue";
import MenuGridOrder from "../OrdersComponents/MenuGridOrder.vue";
import { menuItems as menuData } from "../data/menuItems.js";
import AddToCartPopup from "../OrdersComponents/AddToCartPopup.vue"

function addToCart(selected) {
  if (!selected || !selected.id) return;

  const qtyToAdd = selected.qty ?? 1;
//
  const item = { 
    ...selected,
    qty: qtyToAdd,
    price: Number(selected.price) || 0  
  };

  const exist = cart.value.find(i => i.id === item.id);

  if (exist) {
    exist.qty += item.qty;
  } else {
    cart.value.push(item);
  }

  showAddPopup.value = false;
}



// State
const showLogin = ref(false);
const showCart = ref(false);
const menuItems = ref(menuData);
const searchQuery = ref("");
const cart = ref([])
const selectedLocation = ref("");


function removeItem(id) {
  cart.value = cart.value.filter(i => i.id !== id)
}

const subtotal = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price * item.qty, 0)
)

const deliveryFee = computed(() => 9000)

const total = computed(() => subtotal.value + deliveryFee.value)

// Slide
const slides = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

const currentSlide = ref(0);
const slideAnimation = ref("opacity-0 translate-x-5");

let slideInterval = null;

const filteredMenu = computed(() => {
  return menuItems.value.filter(item =>
    item.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});



// Auto Play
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

const showAddPopup = ref(false)
const selectedItem = ref(null)

function openAddPopup(item) {
  selectedItem.value = item
  showAddPopup.value = true
}


</script>
