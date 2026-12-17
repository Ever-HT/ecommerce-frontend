// js/controllers/CartController.js

export default class CartController {
    constructor(cartModel, cartView, pubSub) {
        this.model = cartModel;
        this.view = cartView;
        this.pubSub = pubSub;

        // RESTAURAMOS CONEXIONES
        this.view.bindRemoveItem(this.handleRemoveItem.bind(this));
        this.view.bindEmptyCart(this.handleEmptyCart.bind(this));
        this.view.bindCheckout(this.handleCheckout.bind(this));

        this.init();
    }

    init() {
        // Escucha cuando se agrega un producto
        this.pubSub.subscribe('ADD_TO_CART', (product) => {
            this.model.addItem(product);
        });

        // Escucha cuando el modelo se actualiza 
        this.pubSub.subscribe('CART_UPDATED', (cartState) => {
            this.view.render(cartState);
        });

        // Estado inicial
        this.view.render(this.model.getState());
    }

    handleRemoveItem(productId) {
        this.model.removeItem(productId);
    }

    handleEmptyCart() {
        this.model.emptyCart();
    }

    handleCheckout() {
        // Redirige el navegador a la pantalla de pago
        window.location.href = 'checkout.html';
    }
}