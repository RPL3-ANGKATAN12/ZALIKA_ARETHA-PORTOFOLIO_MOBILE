<template>
  <header class="fixed top-0 w-full bg-black/90 backdrop-blur-md border-b border-red-900/50 z-50">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
      <router-link to="/" class="text-2xl font-bold tracking-tight">
        <span class="text-red-600">-</span>
        <span class="text-white">.dev</span>
      </router-link>
      <div class="hidden md:flex space-x-8">
        <router-link to="/" class="hover:text-red-500 transition">Home</router-link>
        <router-link to="/projects" class="hover:text-red-500 transition">Projects</router-link>
        <router-link to="/contact" class="hover:text-red-500 transition">Contact</router-link>
      </div>
      <button class="md:hidden text-2xl text-white" @click="mobileMenuOpen = !mobileMenuOpen">☰</button>
    </nav>
    <div v-if="mobileMenuOpen" class="md:hidden bg-black/95 border-t border-red-900/50 py-4 flex flex-col items-center space-y-4">
      <router-link to="/" @click="mobileMenuOpen = false" class="hover:text-red-500">Home</router-link>
      <router-link to="/projects" @click="mobileMenuOpen = false" class="hover:text-red-500">Projects</router-link>
      <router-link to="/contact" @click="mobileMenuOpen = false" class="hover:text-red-500">Contact</router-link>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
const mobileMenuOpen = ref(false)
</script>