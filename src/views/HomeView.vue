<template>
  <div>
    <!-- Hero Section -->
    <section class="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-black via-red-950/30 to-black"></div>
      <div class="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full blur-[120px] opacity-20"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-red-800 rounded-full blur-[150px] opacity-20"></div>
      
      <div class="container mx-auto px-6 text-center relative z-10 pt-20">
        <div class="inline-block px-4 py-1 rounded-full bg-red-950/60 border border-red-800 text-red-400 text-sm mb-6 backdrop-blur-sm">
          ✦ RPL Developer ✦
        </div>
        <h1 class="text-5xl md:text-7xl font-bold mb-4">
          <span class="text-white">Zalika</span>
          <span class="text-red-600"> Aretha</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-300 mb-4">Rekayasa Perangkat Lunak | Frontend Enthusiast</p>
        <p class="max-w-2xl mx-auto text-gray-400 mb-8">
          Membangun aplikasi web modern dengan kode yang bersih, elegan, dan fungsional.
        </p>
        <div class="flex justify-center gap-4">
          <router-link to="/contact" class="btn-primary">Hubungi Saya</router-link>
          <router-link to="/projects" class="btn-outline">Lihat Karya</router-link>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-20 bg-[#0a0a0a]">
      <div class="container mx-auto px-6">
        <h2 class="section-title">Tentang Saya</h2>
        <div class="flex flex-col md:flex-row items-center gap-12">
          <div class="md:w-1/2">
            <div class="relative">
              <div class="absolute -inset-1 bg-gradient-to-r from-red-600 to-black rounded-2xl blur opacity-30"></div>
              <img src="https://placehold.co/400x400/1a1a1a/dc2626?text=Zalika" alt="Zalika" class="relative rounded-2xl shadow-2xl w-full max-w-sm mx-auto border border-red-900/50">
            </div>
          </div>
          <div class="md:w-1/2 space-y-4">
            <p class="text-gray-300">Halo! Saya <span class="text-red-400 font-semibold">Zalika Aretha</span>, mahasiswa jurusan <span class="text-red-400">Rekayasa Perangkat Lunak (RPL)</span> yang sangat antusias dalam dunia pengembangan web.</p>
            <p class="text-gray-300">Saya menguasai Vue.js, Tailwind CSS, dan Capacitor untuk membangun aplikasi hybrid. Saya percaya bahwa kode yang rapi dan desain yang elegan dapat menciptakan pengalaman digital yang luar biasa.</p>
            <div class="pt-4 border-t border-red-900/30">
              <div class="flex items-center gap-3">
                <span class="text-red-400 text-lg">✉️</span>
                <a href="mailto:zalika@example.com" class="text-gray-300 hover:text-red-400">zalika@example.com</a>
              </div>
              <div class="flex items-center gap-3 mt-2">
                <span class="text-red-400 text-lg">📍</span>
                <span class="text-gray-300">Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section class="py-20 bg-black">
      <div class="container mx-auto px-6">
        <h2 class="section-title">Tech Stack</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div class="card p-6">
            <div class="text-4xl mb-3">🟢</div>
            <h3 class="font-semibold text-white">Vue.js</h3>
          </div>
          <div class="card p-6">
            <div class="text-4xl mb-3">🟨</div>
            <h3 class="font-semibold text-white">JavaScript</h3>
          </div>
          <div class="card p-6">
            <div class="text-4xl mb-3">🎨</div>
            <h3 class="font-semibold text-white">Tailwind CSS</h3>
          </div>
          <div class="card p-6">
            <div class="text-4xl mb-3">⚡</div>
            <h3 class="font-semibold text-white">Capacitor</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>