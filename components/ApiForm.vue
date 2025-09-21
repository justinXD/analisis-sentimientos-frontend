<template>
  <div class="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl space-y-4">
    <!-- Select de indicadores -->
    <select
      v-model="indicadorSeleccionado"
      class="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="" disabled>Selecciona un indificador</option>
      <option v-for="(indicador, index) in INDICADORES" :key="index" :value="indicador">
        {{ indicador }}
      </option>
    </select>

    <!-- Textarea -->
    <textarea
      v-model="input"
      placeholder="Escribe tu respuesta aquí..."
      class="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      rows="5"
    ></textarea>

    <!-- Botón -->
    <button
      @click="handleSubmit"
      class="w-full bg-blue-600 hover:bg-blue-700 cursor-pointer text-white font-semibold py-2 px-4 rounded-lg transition :diabled:opacity-50 :disabled:cursor-not-allowed"
    >
      Enviar respuesta
    </button>

    <!-- Respuesta -->
    <llmResponse :payload="responsePayload" />
    <!-- <div v-if="response" class="mt-4 p-4 bg-gray-100 rounded-lg overflow-x-auto">
      <pre class="text-sm text-gray-800 whitespace-pre-wrap">{{ response }}</pre>
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLLMApi } from '@/composables/useLLMApi'
import type { llmResponse, llmBodyResponse, requestSchema, props } from '@/types/data'

const INDICADORES = [
  'Calidad de Vida y Trabajo',
  'Compensación y Beneficios',
  'Comunicación',
  'Confianza en la Organización',
  'Desarrollo Profesional',
  'Efectividad de Liderazgo',
  'Entorno Físico de Trabajo',
  'Espíritu de Equipo y Colaboración',
  'Identidad y Compromiso',
  'Reconocimiento',
  'Satisfacción en el Puesto'
]

const indicadorSeleccionado = ref<string>("")

const input = ref<string>('')
const response = ref<string>('')
const validPayload = ref<boolean>(false)
const responsePayload = ref<props>({
    sentimientoGeneral: "",
    Indificador: "",
    sentimientos: [],
    explicacion: "",
    Respuesta: "",
    isLoading: false,
    loadingMessage: "Cargando...",
    hasError: false,
    errorMessage: ""
    })

const { callLLM } = useLLMApi()

async function handleSubmit() {
    const payload: requestSchema = {
        "Indificador": indicadorSeleccionado.value,
        "Respuesta": input.value
    }
    validPayload.value = validateRequestSchema(payload)
  if (!validPayload.value) {
      responsePayload.value.errorMessage = 'Error: Debes seleccionar un indicador y escribir una respuesta.'
      responsePayload.value.hasError = true
      return
    }
    responsePayload.value.isLoading = true
    responsePayload.value.errorMessage = ""
    responsePayload.value.hasError = false
    // estructura que espera el backend
    
  try {
    const llmResponse: llmResponse | null = await callLLM(JSON.stringify(payload))
    // console.log("llmResponse: ", llmResponse)
    // console.log("typeof llmResponse: ", typeof llmResponse)
    if (llmResponse && llmResponse.body && llmResponse.statusCode === 200) {
        const bodyResponse: llmBodyResponse | props = JSON.parse(llmResponse.body)
        responsePayload.value.Indificador = bodyResponse.Indificador
        responsePayload.value.sentimientos = bodyResponse.sentimientos
        responsePayload.value.explicacion = bodyResponse.explicacion
        responsePayload.value.Respuesta = bodyResponse.Respuesta
        responsePayload.value.sentimientoGeneral = bodyResponse.sentimientoGeneral
        responsePayload.value.isLoading = false
        responsePayload.value.hasError = false
        responsePayload.value.errorMessage = ""
    }
    else if(llmResponse && llmResponse.statusCode != 200) {
        responsePayload.value.errorMessage = "Error: API did not return a valid response"
        responsePayload.value.hasError = true
        responsePayload.value.isLoading = false
    }
    else {
        responsePayload.value.errorMessage = 'Error: No se recibió respuesta válida del servidor.'
        responsePayload.value.hasError = true
        responsePayload.value.isLoading = false
    }
  } catch (error: any) {
      responsePayload.value.errorMessage = `Error: ${error.message || 'Ocurrió un error'}`
      responsePayload.value.hasError = true
      responsePayload.value.isLoading = false
  }
}

function validateRequestSchema(payload: requestSchema): boolean {
    if (!payload.Indificador || !payload.Respuesta) {
        return false
    }
    if(payload.Indificador.length === 0 || payload.Respuesta.length === 0) {
        return false
    }
    return true
}
</script>