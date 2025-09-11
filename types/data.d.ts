export interface headers {
    "Access-Control-Allow-Headers": string,
    "Access-Control-Allow-Origin": string
}

export interface llmResponse {
    statusCode: number,
    body: string,
    headers: headers
}

export interface llmBodyResponse {
    sentimientoGeneral: string,
    Indificador: string,
    Respuesta: string,
    sentimientos: string[],
    explicacion: string
}

export interface requestSchema {
    Indificador: string,
    Respuesta: string
}

export interface props extends llmBodyResponse {
    isLoading: boolean,
    loadingMessage: string,
    hasError: boolean,
    errorMessage: string
}