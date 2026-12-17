export default class CartModel {
    constructor(pubSub) {
        this.pubSub = pubSub;
        this.storageKey = 'evertech_cart';
        
        // leemos la base de datos local 
        const stored = localStorage.getItem(this.storageKey);
        this.items = stored ? JSON.parse(stored) : [];
    }

    // función para obtener los datos 
    getState() {
        return {
            items: this.items,
            total: this.calculateTotal()
        };
    }

    calculateTotal() {
        return this.items.reduce((total, item) => {
            const finalPrice = item.discount > 0 ? item.price - (item.price * (item.discount / 100)) : item.price;
            return total + (finalPrice * item.quantity);
        }, 0);
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.updateAndNotify();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updateAndNotify();
    }

    emptyCart() {
        this.items = [];
        this.updateAndNotify();
    }

    // Función interna para guardar datos 
    updateAndNotify() {
        // Guardamos permanentemente en el navegador
        localStorage.setItem(this.storageKey, JSON.stringify(this.items));
        // Emitimos el evento con el nuevo estado
        this.pubSub.publish('CART_UPDATED', this.getState());
    }
}