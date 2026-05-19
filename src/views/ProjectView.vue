<template>
  <div class="pt-32 pb-20 container mx-auto px-6">
    <h1 class="section-title">Project Portfolio</h1>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="project in projects" :key="project.title" class="card overflow-hidden group">
        <div class="relative overflow-hidden h-48">
          <img :src="project.image" :alt="project.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-white mb-2">{{ project.title }}</h3>
          <p class="text-gray-400 mb-4">{{ project.desc }}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tech in project.tech" :key="tech" class="px-2 py-1 text-xs rounded-full bg-red-950 text-red-400 border border-red-800">{{ tech }}</span>
          </div>
          <a :href="project.link" class="text-red-400 font-medium hover:text-red-300 inline-flex items-center gap-1">Lihat Detail →</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const projects = [
  {
    title: 'Sistem Informasi Perpustakaan',
    desc: 'Aplikasi manajemen perpustakaan berbasis web dengan fitur peminjaman dan pengembalian.',
    tech: ['Vue', 'Laravel', 'MySQL'],
    image: 'https://placehold.co/600x400/1a1a1a/dc2626?text=Library+App',
    link: '#'
  },
  {
    title: 'E-Commerce UMKM',
    desc: 'Platform jual beli untuk usaha mikro dengan sistem keranjang dan payment gateway.',
    tech: ['Vue', 'Pinia', 'Tailwind'],
    image: 'https://placehold.co/600x400/1a1a1a/dc2626?text=E-Commerce',
    link: '#'
  },
  {
    title: 'Portfolio Zalika',
    desc: 'Website portofolio profesional dengan tema merah-hitam mewah.',
    tech: ['Vue 3', 'Tailwind', 'Vite'],
    image: 'https://placehold.co/600x400/1a1a1a/dc2626?text=Portfolio',
    link: '#'
  }
]
</script>