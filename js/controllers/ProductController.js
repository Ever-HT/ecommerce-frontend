export default class ProductController {
    
    /**
     * 
     * @param {Object} model - Instancia de ProductModel
     * @param {Object} view - Instancia de ProductView
     * @param {Object} pubSub - Instancia del motor de eventos PubSub
     */
    constructor(model, view, pubSub) {
        this.model = model;
        this.view = view;
        this.pubSub = pubSub;

        this.view.bindAddToCart(this.handleAddToCart.bind(this));
        this.view.bindViewDetails(this.handleViewDetails.bind(this));
    }

    async init() {
        
        this.view.renderLoading();
        
        try {
            // Solicitamos los productos al Modelo
            const products = await this.model.fetchProducts();
            
            //Ordena la Vista
            this.view.renderProducts(products);
        } catch (error) {
            console.error("Error en ProductController:", error);
            // Si falla la red, mostramos un mensaje amigable en la UI
            this.view.renderError("No pudimos cargar el catálogo. Intenta de nuevo más tarde.");
        }
    }

    /**
     * @param {string} productId - El ID del producto ('HW-001')
     */
    handleAddToCart(productId) {
        // Busca el producto completo en el Modelo
        const product = this.model.getProductById(productId);
        
        if (product) {
            // DESACOPLAMIENTO
            this.pubSub.publish('ADD_TO_CART', product);
            
            // Emite notificación de éxito
            this.pubSub.publish('TOAST_SUCCESS', `${product.name} añadido al carrito`);
        }
    }

    /**
     * 
     * @param {string} productId - El ID del producto clickeado
     */
    handleViewDetails(productId) {
        const product = this.model.getProductById(productId);
        if (product) {
            // Emitimos un evento 
            this.pubSub.publish('OPEN_PRODUCT_MODAL', product);
        }
    }
}