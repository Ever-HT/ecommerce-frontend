import CheckoutView from './views/CheckoutView.js';
import CheckoutController from './controllers/CheckoutController.js';

document.addEventListener('DOMContentLoaded', () => {
    const checkoutView = new CheckoutView();
    const checkoutController = new CheckoutController(checkoutView);
});