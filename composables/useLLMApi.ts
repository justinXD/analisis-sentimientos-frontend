import type { llmResponse } from "@/types/data";
export const useLLMApi = () => {
    const callLLM = async (prompt: string): Promise<llmResponse | null> => {
        try {
            const response: llmResponse = await $fetch('/api/llmApi', {
                method: "POST",
                body: prompt
            })
            return response
        } catch (error) {
            console.error("Error calling LLM API:", error)
            return null
        }
    }
    return { callLLM }
}