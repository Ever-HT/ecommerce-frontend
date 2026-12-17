import { formatCurrency } from '../utils/formatCurrency.js';

export default class ModalView {
    constructor(pubSub) {
        this.pubSub = pubSub;
        this.modalContainer = document.getElementById('modal-container');
        this.modalBody = document.getElementById('modal-body');
        this.closeBtn = document.getElementById('close-modal');
        
        this.currentProduct = null;

        this.bindEvents();

        this.pubSub.subscribe('OPEN_PRODUCT_MODAL', (product) => {
            this.render(product);
            this.open();
        });
    }

    bindEvents() {
        // Cerrar 
        this.closeBtn.addEventListener('click', () => this.close());

        this.modalContainer.addEventListener('click', (e) => {
            if (e.target === this.modalContainer) {
                this.close();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.modalContainer.classList.contains('hidden')) {
                this.close();
            }
        });

        this.modalBody.addEventListener('click', (e) => {
            const btnCart = e.target.closest('.btn-modal-cart');
            if (btnCart && this.currentProduct) {
                if (!btnCart.disabled) {
                    this.pubSub.publish('REQUEST_ADD_TO_CART', this.currentProduct);
                    this.pubSub.publish('TOAST_SUCCESS', `${this.currentProduct.name} añadido al carrito`);
                    this.close(); 
                }
            }
        });
    }

    open() {
        this.modalContainer.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Evita que el fondo haga scroll
    }

    close() {
        this.modalContainer.classList.add('hidden');
        document.body.style.overflow = ''; // Devuelve el scroll al body
        this.currentProduct = null;
    }

    render(product) {
        this.currentProduct = product;
        const hasDiscount = product.discount > 0;
        const finalPrice = hasDiscount ? product.price - (product.price * (product.discount / 100)) : product.price;

        this.modalBody.innerHTML = `
            <div class="modal-product">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${hasDiscount ? `<span class="badge discount">-${product.discount}%</span>` : ''}
                </div>
                <div class="modal-info">
                    <span class="category">${product.category}</span>
                    <h2>${product.name}</h2>
                    <p class="description">${product.description}</p>
                    
                    <div class="prices">
                        <span class="price">${formatCurrency(finalPrice)}</span>
                        ${hasDiscount ? `<span class="old-price">${formatCurrency(product.price)}</span>` : ''}
                    </div>
                    
                    <div class="stock ${product.stock === 0 ? 'out-of-stock' : ''}">
                        ${product.stock > 0 ? `Stock disponible: <strong>${product.stock} unidades</strong>` : 'Producto agotado'}
                    </div>

                    <button class="btn btn-primary btn-full btn-modal-cart" ${product.stock === 0 ? 'disabled' : ''}>
                        Agregar al carrito
                    </button>
                </div>
            </div>
        `;
    }
}