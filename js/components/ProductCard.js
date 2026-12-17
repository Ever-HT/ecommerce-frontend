import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductCard(product) {
    const hasDiscount = product.discount > 0;
    const finalPrice = hasDiscount ? product.price - (product.price * (product.discount / 100)) : product.price;

    return `
        <article class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${hasDiscount ? `<span class="badge discount">-${product.discount}%</span>` : ''}
            </div>
            <div class="product-info">
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="prices">
                    <span class="price">${formatCurrency(finalPrice)}</span>
                    ${hasDiscount ? `<span class="old-price">${formatCurrency(product.price)}</span>` : ''}
                </div>
                <div class="stock ${product.stock === 0 ? 'out-of-stock' : ''}">
                    ${product.stock > 0 ? `Disponibles: ${product.stock}` : 'Agotado'}
                </div>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary btn-add-cart" data-id="${product.id}" ${product.stock === 0 ? 'disabled' : ''}>
                    Agregar al carrito
                </button>
                <button class="btn btn-secondary btn-details" data-id="${product.id}">
                    Ver detalles
                </button>
            </div>
        </article>
    `;
}