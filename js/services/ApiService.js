export default class ApiService {
    constructor(baseURL = '/api/v1') {
        this.baseURL = baseURL;
        this.isMocking = true; // Simulación activada para desarrollo sin backend
    }

    async get(endpoint) {
        if (this.isMocking) {
            // Importamos el catálogo de hardware simulado
            const { products } = await import('../data/products.js');
            return new Promise(resolve => setTimeout(() => resolve(products), 500));
        }
        
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`);
            if (!response.ok) throw new Error('Error en la red al obtener datos');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
}