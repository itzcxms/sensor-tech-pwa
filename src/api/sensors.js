import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 8000,
});

/**
 * Récupère la liste de toutes les sondes.
 * @async
 * @returns {Promise<Object>} La réponse de l'API contenant la liste des sondes.
 */
export async function fetchSondes() {
    const { data } = await api.get("/api/sondes");
    return data;
}

/**
 * Récupère les détails d'une sonde spécifique par son ID.
 * @async
 * @param {string} id - L'identifiant unique de la sonde.
 * @returns {Promise<Object>} La réponse de l'API contenant les détails de la sonde.
 */
export async function fetchSonde(id) {
    const { data } = await api.get(`/api/sondes/${id}`);
    return data;
}

/**
 * Récupère la liste de toutes les toilettes.
 * @async
 * @returns {Promise<Object>} La réponse de l'API contenant la liste des toilettes.
 */
export async function fetchToilettes() {
    const { data } = await api.get("/api/toilettes");
    return data;
}

/**
 * Récupère les détails d'une toilette spécifique par son ID.
 * @async
 * @param {string} id - L'identifiant unique de la toilette.
 * @returns {Promise<Object>} La réponse de l'API contenant les détails de la toilette.
 */
export async function fetchToilette(id) {
    const { data } = await api.get(`/api/toilettes/${id}`);
    return data;
}