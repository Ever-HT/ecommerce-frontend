// ==========================================
// LAS IMPORTACIONES 
// ==========================================

// Importamos utilidades y servicios globales
import PubSub from './utils/PubSub.js';
import ApiService from './services/ApiService.js';

// Importamos los Modelos 
import ProductModel from './models/ProductModel.js';
import CartModel from './models/CartModel.js'; 
import FilterModel from './models/FilterModel.js';

// Importamos las Vistas 
import ProductView from './views/ProductView.js';
import CartView from './views/CartView.js'; 
import ToastView from './views/ToastView.js';
import ModalView from './views/ModalView.js';
import FilterView from './views/FilterView.js';

// Importamos los Controladores 
import ProductController from './controllers/ProductController.js';
import CartController from './controllers/CartController.js'; 
import FilterController from './controllers/FilterController.js';

// ==========================================
// CLASE PRINCIPAL
// ==========================================

/**
 * Clase principal de la Aplicación.
 */
class App {
    
    static async start() {
        console.log("Inicializando Arquitectura de EverTech Store...");

        try {
            // --- INSTANCIAR SERVICIOS GLOBALES ---
            const pubSub = new PubSub();
            const apiService = new ApiService();

            // --- INSTANCIAR MODELOS ---
            const productModel = new ProductModel(apiService);
            const cartModel = new CartModel(pubSub);
            const filterModel = new FilterModel();

            // --- INSTANCIAR VISTAS ---
            const productView = new ProductView();
            const filterView = new FilterView();
            const cartView = new CartView();
            const toastView = new ToastView(pubSub);
            const modalView = new ModalView(pubSub);

            // ---  INSTANCIAR CONTROLADORES ---
            const productController = new ProductController(productModel, productView, pubSub);
            const cartController = new CartController(cartModel, cartView, pubSub);
            const filterController = new FilterController(productModel, filterModel, filterView, productView);

            // --- INICIAR PROCESOS ---
            await productController.init();
            
            // cartController.init(); 

            console.log("¡EverTech Store lista y operativa!");

        } catch (error) { 
            console.error("Error crítico al arrancar la aplicación:", error);
        }
    }
}

document.addEventListener('DOMContentLoaded', App.start);