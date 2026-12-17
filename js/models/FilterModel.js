export default class FilterModel {
    // Añadir productos
    filterAndSort(products, searchTerm, sortBy, category = 'all') {
        const term = searchTerm.toLowerCase().trim();

        // FILTRADO 
        let filtered = products.filter(product => {
            const matchesText = product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term);
            const matchesCategory = category === 'all' || product.category === category;
            
            return matchesText && matchesCategory;
        });

        // ORDENAMIENTO 
        filtered.sort((a, b) => {
            const priceA = a.discount > 0 ? a.price - (a.price * (a.discount / 100)) : a.price;
            const priceB = b.discount > 0 ? b.price - (b.price * (b.discount / 100)) : b.price;

            switch (sortBy) {
                case 'price-asc': return priceA - priceB;
                case 'price-desc': return priceB - priceA;
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'name-desc': return b.name.localeCompare(a.name);
                default: return 0; 
            }
        });

        return filtered;
    }
}