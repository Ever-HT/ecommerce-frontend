import ProductCard from '../components/ProductCard.js';

export default class ProductView {
    constructor() {
        this.productList = document.getElementById('product-list');
        this.categoryTitle = document.getElementById('category-title');
    }

   bindAddToCart(handler) {
        this.productList.addEventListener('click', (e) => {
            const btnCart = e.target.closest('.btn-add-cart');
            if (btnCart && !btnCart.disabled) {
                // Solo leemos el ID tal cual viene del HTML (como texto)
                const productId = btnCart.dataset.id; 
                handler(productId);
            }
        });
    }

    bindViewDetails(handler) {
        this.productList.addEventListener('click', (e) => {
            const btnDetails = e.target.closest('.btn-details');
            if (btnDetails) {
                // Igual aquí, sin parseInt
                const productId = btnDetails.dataset.id;
                handler(productId);
            }
        });
    }

    renderLoading() {
        if (this.productList) {
            this.productList.innerHTML = `<div class="loader">Cargando inventario...</div>`;
        }
    }

    renderError(message) {
        if (this.productList) {
            this.productList.innerHTML = `<div class="error-msg"><p>${message}</p></div>`;
        }
    }

    renderProducts(products, title = 'Todos los productos') {
        if (this.categoryTitle) this.categoryTitle.textContent = title;
        if (!this.productList) return;

        if (products.length === 0) {
            this.productList.innerHTML = `<div class="empty-state"><p>No se encontraron componentes con los filtros actuales.</p></div>`;
            return;
        }

        this.productList.innerHTML = products.map(product => ProductCard(product)).join('');
    }
}