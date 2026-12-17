import CartItem from '../components/CartItem.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default class CartView {
    constructor() {
        this.cartSidebar = document.getElementById('cart-sidebar');
        this.cartOverlay = document.getElementById('cart-overlay');
        this.closeCartBtn = document.getElementById('close-cart');
        this.cartItemsContainer = document.getElementById('cart-items');
        this.cartTotal = document.getElementById('cart-total');
        this.btnEmptyCart = document.getElementById('btn-empty-cart');
        this.btnCheckout = document.getElementById('btn-checkout');
        this.cartCounter = document.getElementById('cart-counter');
        
        this.cartToggleBtn = document.getElementById('cart-toggle');
        
        this.bindEventsInternal();
    }

    bindEventsInternal() {
        if (this.cartToggleBtn) {
            this.cartToggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleCart(true);
            });
        }

        // Cerrar carrito
        if (this.closeCartBtn) {
            this.closeCartBtn.addEventListener('click', () => this.toggleCart(false));
        }

        if (this.cartOverlay) {
            this.cartOverlay.addEventListener('click', () => this.toggleCart(false));
        }
    }

    toggleCart(forceOpen = null) {
        if (!this.cartSidebar || !this.cartOverlay) return;
        
        const shouldOpen = forceOpen !== null ? forceOpen : this.cartSidebar.classList.contains('hidden');
        
        if (shouldOpen) {
            this.cartSidebar.classList.remove('hidden');
            this.cartOverlay.classList.remove('hidden');
        } else {
            this.cartSidebar.classList.add('hidden');
            this.cartOverlay.classList.add('hidden');
        }
    }

    bindRemoveItem(handler) {
        if (!this.cartItemsContainer) return;
        this.cartItemsContainer.addEventListener('click', (e) => {
            const btnRemove = e.target.closest('.btn-remove');
            if (btnRemove) {
                const id = parseInt(btnRemove.dataset.id);
                if (!isNaN(id)) handler(id);
            }
        });
    }

    bindEmptyCart(handler) {
        if (!this.btnEmptyCart) return;
        this.btnEmptyCart.addEventListener('click', () => {
            if (confirm('¿Deseas vaciar todos los componentes del carrito?')) {
                handler();
            }
        });
    }

    bindCheckout(handler) {
        if (!this.btnCheckout) return;
        this.btnCheckout.addEventListener('click', () => {
            handler(); // Le avisa al controlador que queremos pagar
        });
    }

    render(cartState) {
        if (!this.cartItemsContainer || !this.cartTotal) return;

        // Actualizar total
        this.cartTotal.textContent = formatCurrency(cartState.total);

        // Actualizar badge 
        if (this.cartCounter) {
            const totalCount = cartState.items.reduce((acc, item) => acc + item.quantity, 0);
            this.cartCounter.textContent = totalCount;
        }

        if (cartState.items.length === 0) {
            this.cartItemsContainer.innerHTML = '<p class="empty-cart-msg" style="text-align: center; color: var(--text-muted); padding: 1.5rem 0;">Tu carrito está vacío</p>';
            if (this.btnCheckout) this.btnCheckout.disabled = true;
            return;
        }

        if (this.btnCheckout) this.btnCheckout.disabled = false;
        this.cartItemsContainer.innerHTML = cartState.items.map(item => CartItem(item)).join('');
    }
}