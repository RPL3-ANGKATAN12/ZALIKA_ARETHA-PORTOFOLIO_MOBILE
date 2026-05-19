<template>
  <div class="pt-32 pb-20 container mx-auto px-6 max-w-3xl">
    <h1 class="section-title">Hubungi Saya</h1>
    <div class="card p-8">
      <form @submit.prevent="submitForm" class="space-y-6">
        <div>
          <label class="block text-gray-300 mb-2">Nama Lengkap</label>
          <input type="text" v-model="form.name" required class="w-full px-4 py-3 bg-[#1a1a1a] border border-red-900/50 rounded-lg text-white focus:outline-none focus:border-red-600 transition">
        </div>
        <div>
          <label class="block text-gray-300 mb-2">Email</label>
          <input type="email" v-model="form.email" required class="w-full px-4 py-3 bg-[#1a1a1a] border border-red-900/50 rounded-lg text-white focus:outline-none focus:border-red-600 transition">
        </div>
        <div>
          <label class="block text-gray-300 mb-2">Pesan</label>
          <textarea v-model="form.message" rows="5" required class="w-full px-4 py-3 bg-[#1a1a1a] border border-red-900/50 rounded-lg text-white focus:outline-none focus:border-red-600 transition"></textarea>
        </div>
        <button type="submit" class="btn-primary w-full">Kirim Pesan</button>
      </form>
      
      <div class="mt-10 text-center border-t border-red-900/30 pt-8">
        <p class="text-gray-400 mb-4">Atau temukan saya di:</p>
        <div class="flex justify-center gap-6 text-2xl">
          <a href="#" class="text-gray-400 hover:text-red-500 transition">📧</a>
          <a href="#" class="text-gray-400 hover:text-red-500 transition">💼</a>
          <a href="#" class="text-gray-400 hover:text-red-500 transition">🐙</a>
          <a href="#" class="text-gray-400 hover:text-red-500 transition">📱</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
const form = reactive({ name: '', email: '', message: '' })
const submitForm = () => {
  alert(`Terima kasih ${form.name}, pesan Anda telah terkirim!`)
  form.name = ''; form.email = ''; form.message = ''
}
</script>