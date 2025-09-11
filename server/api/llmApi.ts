export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig()
    const body = await readBody(event)
    const url: string = config.apiUrl
    const response = await $fetch(url, {
        method: "POST",
        headers: {
            "Content-type": "application/json",
            "x-api-key": config.apiKey
        },
        body: body
    })

  return response
})
