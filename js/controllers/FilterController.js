export default class FilterController {
    constructor(productModel, filterModel, filterView, productView) {
        this.productModel = productModel;
        this.filterModel = filterModel; 
        this.filterView = filterView;
        this.productView = productView;

        this.filterView.bindFilters(this.handleFilter.bind(this));
    }

    // Recibe la categoría desde la vista
    handleFilter(searchTerm, sortBy, category) {
        // Le pasa la categoría al modelo
        const filteredProducts = this.filterModel.filterAndSort(
            this.productModel.products, 
            searchTerm, 
            sortBy,
            category
        );

        let title = 'Todos los productos';
        if (category !== 'all') title = `Categoría: ${category}`;
        if (searchTerm.trim() !== '') title = `Resultados para "${searchTerm}"`;
        
        this.productView.renderProducts(filteredProducts, title);
    }
}