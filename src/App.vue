<template>
  <div class="min-h-screen bg-slate-50 max-w-md mx-auto shadow-2xl relative pb-10 font-sans border-x border-gray-100">
    
   <header class="bg-white sticky top-0 z-30 shadow-sm border-t-8 border-menta">
  <div class="p-6 text-center">
    <h1 class="text-2xl font-extrabold text-slate-800 tracking-tight">{{ nombreTienda }}</h1>
    <div class="flex justify-center items-center gap-2 mt-1">
      <span class="h-px w-6 bg-menta"></span>
      <p class="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">Catálogo Digital</p>
      <span class="h-px w-6 bg-menta"></span>
    </div>
  </div>

  <div class="relative w-full overflow-hidden">
    <div class="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white via-white/40 to-transparent z-10 pointer-events-none"></div>
    
    <div class="flex overflow-x-auto hide-scrollbar gap-3 px-6 pb-6 pt-1 scroll-smooth">
      <button
        v-for="cat in categoriasUnicas"
        :key="cat"
        @click="categoriaActiva = cat"
        :class="[
          'whitespace-nowrap px-6 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 border-2 flex-shrink-0',
          categoriaActiva === cat 
            ? 'bg-menta text-slate-800 border-menta shadow-lg shadow-menta/40 scale-105' 
            : 'bg-white text-slate-500 border-slate-100 hover:border-menta/50 active:bg-slate-50'
        ]"
      >
        {{ cat }}
      </button>
      
      <div class="flex-shrink-0 w-6"></div>
    </div>
  </div>
</header>

    <main class="p-5">
      <div v-if="productosFiltrados.length > 0" class="grid grid-cols-2 gap-5">
        <div 
          v-for="(p, index) in productosFiltrados" 
          :key="index"
          class="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:translate-y-[-4px] transition-all duration-300"
        >
          <div class="relative aspect-square p-2 bg-slate-50">
            <img 
              :src="p.foto" 
              class="w-full h-full object-cover rounded-[1.6rem] bg-white"
              loading="lazy"
              alt="producto"
            />
          </div>
          
          <div class="px-4 pb-4 pt-2 flex flex-col flex-grow justify-between">
            <div>
              <h2 class="text-[13px] font-bold text-slate-700 line-clamp-2 leading-snug min-h-[2.5rem]">{{ p.nombre }}</h2>
              <span class="inline-block bg-menta/30 px-2 py-0.5 rounded-lg text-sm font-black text-slate-800 mt-2">
                {{ p.precio }}
              </span>
            </div>
            
            <button 
              @click="pedirPorWA(p)"
              class="mt-4 w-full bg-menta hover:bg-menta-dark text-slate-800 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.406c0 6.555-5.332 11.887-11.887 11.887-2.018 0-4.003-.513-5.767-1.485l-6.318 1.709zm6.29-4.128c1.611.953 3.39 1.454 5.215 1.454 5.728 0 10.387-4.66 10.387-10.388 0-2.776-1.082-5.385-3.048-7.352-1.965-1.966-4.572-3.048-7.339-3.048-5.729 0-10.388 4.659-10.388 10.388 0 1.838.485 3.634 1.403 5.234l-1.018 3.715 3.788-1.023z"/>
              </svg>
              Consultar
            </button>
          </div>
        </div>
      </div>
      
      <div v-else class="flex flex-col items-center justify-center mt-32 space-y-4">
        <div class="w-12 h-12 border-4 border-slate-100 border-t-menta rounded-full animate-spin"></div>
        <p class="text-slate-400 font-bold animate-pulse tracking-widest text-xs">Sincronizando...</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const nombreTienda = "Ypvariedadess"; 
const FOTO_DEFAULT = import.meta.env.VITE_FOTO_DEFAULT || 'https://via.placeholder.com/400/bcf4d4/334155?text=Sin+Imagen';
const SHEET_URL = import.meta.env.VITE_URL_SHEET;
const PHONE = import.meta.env.VITE_PHONE
const productos = ref([]);
const categoriaActiva = ref('Todas');

const categoriasUnicas = computed(() => {
  const categorias = productos.value.map(p => p.categoria).filter(Boolean);
  const unicas = [...new Set(categorias)];
  return ['Todas', ...unicas];
});

const productosFiltrados = computed(() => {
  if (categoriaActiva.value === 'Todas') return productos.value;
  return productos.value.filter(p => p.categoria === categoriaActiva.value);
});

onMounted(async () => {
  try {
    const response = await fetch(SHEET_URL);
    const text = await response.text();
    const filas = text.split('\n').slice(1);
    productos.value = filas
      .filter(fila => fila.trim() !== '')
      .map(fila => {
        const columnas = fila.split(',');
        return {
          nombre: columnas[0]?.trim(),
          categoria: columnas[1]?.trim() || 'General',
          precio: columnas[2]?.trim(),
          foto: columnas[3]?.trim() || FOTO_DEFAULT
        };
      });
  } catch (error) { console.error(error); }
});

const pedirPorWA = (p) => {
  const miTelefono = PHONE; 
  const mensaje = `¡Hola! Me interesa: *${p.nombre}* (${p.precio})`;
  window.open(`https://wa.me/${miTelefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
};
</script>

<style>
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>