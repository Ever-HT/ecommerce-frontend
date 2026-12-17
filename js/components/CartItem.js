// js/components/CartItem.js
import { formatCurrency } from '../utils/formatCurrency.js';

export default function CartItem(item) {
    // Calculamos si hay descuento para mostrar el precio real
    const finalPrice = item.discount > 0 ? item.price - (item.price * (item.discount / 100)) : item.price;

    return `
        <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.8rem 0; border-bottom: 1px solid #e2e8f0;">
            
            <div class="cart-item-info" style="flex-grow: 1; padding-right: 1rem;">
                <h4 style="font-size: 0.95rem; color: #0f172a; margin: 0 0 0.25rem 0;">${item.name}</h4>
                <span style="font-size: 0.85rem; color: #2563eb; font-weight: 600;">
                    ${formatCurrency(finalPrice)} <span style="color: #64748b; font-weight: normal;">x ${item.quantity}</span>
                </span>
            </div>

            <!-- Botón del basurero -->
            <button class="btn-icon btn-remove" data-id="${item.id}" title="Eliminar producto" style="color: #ef4444; background: transparent; border: none; cursor: pointer; padding: 0.4rem; display: flex; align-items: center; justify-content: center; border-radius: 6px; transition: background-color 0.2s;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
            </button>
            
        </div>
    `;
}