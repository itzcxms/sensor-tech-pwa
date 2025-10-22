import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 8000,
});

// GET /api/sondes — Liste toutes les sondes
export async function fetchSondes() {
    const { data } = await api.get("/api/sondes");
    return data;
}

// GET /api/sondes — Détails sonde (par id)
export async function fetchSonde(id) {
    const { data } = await api.get(`/api/sondes/${id}`);
    return data;
}

// GET /api/toilettes - Liste toilettes
export async function fetchToilettes() {
    const { data } = await api.get("/api/toilettes");
    return data;
}

// GET /api/toilettes/:id - Détails toilette (par id)
export async function fetchToilette(id) {
    const { data } = await api.get(`/api/toilettes/${id}`);
    return data;
}