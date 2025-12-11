<template>
  <div class="w-full max-w-7xl mx-auto px-4 mt-4">
<div class="text-center text-4xl font-semibold ">Contact Us</div>
    <div class="flex justify-center sm:flex-row sm:items-center gap-3 mt-8">
      <label class="w-full sm:w-32 font-medium bg-orange-500 text-white py-2 px-3 rounded-lg text-center sm:text-center">
        Nama
      </label>
      <input type="text" placeholder="Masukkan nama anda..." class="flex-1 bg-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400">
    </div>

    <div class="flex justify-center sm:flex-row sm:items-center gap-3 mt-6">
      <label class="w-full sm:w-32 font-medium bg-orange-500 text-white py-2 px-3 rounded-lg text-center sm:text-center">
        Email
      </label>
      <input type="email" placeholder="Masukkan Email anda..." class="flex-1 bg-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400">
    </div>

    <div class="flex justify-center sm:flex-row sm:items-center gap-3 mt-6">
      <label class="w-full sm:w-32 font-medium bg-orange-500 text-white py-2 px-3 rounded-lg text-center sm:text-center">
        No. Telpon
      </label>
      <input type="text" placeholder="Masukkan nomor telpon anda..." class="flex-1 bg-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400">
    </div>

    <div class="flex flex-col sm:flex-row sm:items-start gap-3 mt-6">
      <label class="w-full sm:w-32 font-medium bg-orange-500 text-white py-2 px-3 rounded-lg text-center sm:text-center">
        Pesan
      </label>
      <textarea rows="4" placeholder="Masukkan pesan yang anda ingin sampaikan..." class="flex-1 bg-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400"></textarea>
    </div>

    <div class="flex justify-center mt-6">
      <button class="bg-orange-500 hover:bg-orange-600 text-white font-medium px-12 py-2 rounded-lg transition mb-10">
        Kirim
      </button>
    </div>

  </div>
</template>

<script setup>
</script>
