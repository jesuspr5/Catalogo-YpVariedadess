<script setup>
import { ref } from 'vue'

defineProps({
  msg: String,
})

const count = ref(0)
const productos = [ /* Tu lista de productos aquí */ ];

const consultarWhatsApp = (prod) => {
  const telefono = "584120000000"; // Tu número con código de país
  const mensaje = `Hola, me interesa el producto: ${prod.nombre} (Precio: $${prod.precio})`;
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank');
};
</script>

<template>
  <div class="p-4 bg-gray-50 min-h-screen">
    <h1 class="text-2xl font-bold text-center mb-6">Mi Catálogo</h1>
    
    <div class="grid grid-cols-2 gap-4">
      <div v-for="item in productos" :key="item.id" class="bg-white rounded-lg shadow p-3">
        <img :src="item.imagen" class="w-full h-32 object-cover rounded-md mb-2">
        <h2 class="font-semibold text-sm">{{ item.nombre }}</h2>
        <p class="text-green-600 font-bold">${{ item.precio }}</p>
        
        <button 
          @click="consultarWhatsApp(item)"
          class="mt-2 w-full bg-green-500 text-white text-xs py-2 rounded hover:bg-green-600 transition"
        >
          Consultar
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
