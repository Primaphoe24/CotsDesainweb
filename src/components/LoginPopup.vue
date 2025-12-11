<template>
  <teleport to="body">
    <div 
      v-if="show" 
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="border h-[560px] w-[350px] rounded-4xl bg-white flex flex-col items-center justify-center gap-6 overflow-x-hidden">

        <div class="h-[282px] w-[280px] font-mono">
          <p class="text-2xl font-bold">Log in</p>
          <input type="text" placeholder="Masukkan akun anda..." class="shadow-2xl flex-1 p-3 bg-gray-200 w-full h-10 rounded-lg mt-4 outline-none focus:ring-2 focus:ring-orange-400">
          <input type="text" placeholder="Masukkan password..." class="shadow-2xl flex-1 p-3 bg-gray-200 w-full h-10 rounded-lg mt-6 outline-none focus:ring-2 focus:ring-orange-400">
          <div class="flex items-center justify-center bg-linear-to-br from-orange-400 to-orange-500 w-full h-10 mt-10 rounded-lg">Submit</div>

          <p class="mt-2 text-sm text-gray-600 cursor-pointer">Lupa Password?</p>

          <div class="gap-2 flex items-center justify-center mt-4">
            <div class="border border-gray-400 w-[110px]"></div>
            <p>atau</p>
            <div class="border border-gray-400 w-[110px]"></div>
          </div>
        </div>

        <div class="h-10 w-[400px] gap-6 flex justify-center">
          <div class="h-full w-[150px] bg-gray-200 flex items-center justify-center">
            <p>Google</p>
          </div>
          <div class="h-full w-[150px] flex items-center justify-center bg-gray-200">
            <p>Facebook</p>
          </div>
        </div>

        <p class="cursor-pointer text-orange-600 hover:underline">
          Baru di ChezzyBite? Daftar
        </p>

        <!-- Tombol tutup -->
        <button @click="close" class="text-sm mt-2 text-gray-500 hover:text-black">
          Close
        </button>
      </div>
    </div>
  </teleport>
</template>

<script setup>

defineProps(["show"]);
const emit = defineEmits(["close"]);

function close() {
  emit("close");
}
</script>
