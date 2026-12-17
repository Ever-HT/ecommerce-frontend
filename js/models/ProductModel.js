export default class ProductModel {
    constructor(apiService) {
        this.apiService = apiService;
        this.products = [];
        this.filteredProducts = [];
    }

    async fetchProducts() {
        try {
            // Simulamos 
            this.products = await this.apiService.get('/products');
            this.filteredProducts = [...this.products]; // Copia inicial para los filtros
            return this.filteredProducts;
        } catch (error) {
            console.error("Error obteniendo el catálogo:", error);
            throw error;
        }
    }

    getProductById(id) {
        return this.products.find(product => String(product.id) === String(id));
    }

    // Preparado para controlador de filtros
    setFilteredProducts(products) {
        this.filteredProducts = products;
    }
}