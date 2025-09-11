<template>
    <div class="max-w-3xl w-full bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4 text-center">Análisis general del Sentimiento</h2>
        <div v-if="!payload.hasError && !payload.isLoading && payload.Respuesta.length > 0" class="bg-gray-100 p-4 rounded-lg">
            <h3 class="text-xl font-semibold mb-2">Resultado del Análisis</h3>
            <p><strong>Sentimiento General:</strong> {{ sentimientoGeneral }}</p>
            <p><strong>Indificador:</strong> {{ payload.Indificador }}</p>
            <p><strong>Respuesta:</strong> {{ payload.Respuesta }}</p>
            <p><strong>Sentimientos Identificados:</strong> {{ payload.sentimientos.join(', ') }}</p>
            <p><strong>Explicacion:</strong> {{ payload.explicacion }}</p>
        </div>
        <div v-else-if="payload.isLoading && !payload.hasError" class="text-center text-gray-500">
            {{ payload.loadingMessage }}
        </div>
        <div v-else-if="payload.hasError && !payload.isLoading" class="text-center text-red-500">
            {{ payload.errorMessage }}
        </div>
        <div v-else class="text-center text-gray-500">
        Realiza una consulta para ver el análisis de sentimientos.
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, defineProps } from 'vue'
import type { props } from '@/types/data'
const props = defineProps<{ payload: props }>()
const SENTIMIENTOGENERAL = {
    "POSITIVE":"Positivo",
    "NEGATIVE": "Negativo",
    "NEUTRAL": "Neutral",
    "MIXED": "Mixto"
}
const sentimientoGeneral = ref<string>(props.payload ? SENTIMIENTOGENERAL[props.payload.sentimientoGeneral as keyof typeof SENTIMIENTOGENERAL] : '')

</script>