export const products = [
    {
        id: "HW-001",
        name: "Procesador AMD Ryzen 3 3200G",
        description: "Procesador de 4 núcleos con gráficos integrados Radeon Vega 8. Ideal para configuraciones de entrada y desarrollo ágil.",
        price: 850.00,
        discount: 10, // 10% de descuento
        category: "Componentes PC",
        stock: 15,
        // imágenes. 
        image: "./assets/images/amd-ryzen.png"
    },
    {
        id: "HW-002",
        name: "V-NAND SSDs Samsung 970 EVO Plus 1TB",
        description: "Unidad de estado sólido NVMe con velocidades de lectura/escritura de hasta 3500/3300 MB/s. Perfecta para almacenamiento rápido y confiable.",
        price: 800.00,
        discount: 0,
        category: "Almacenamiento",
        stock: 30,
        image: "./assets/images/v-nand-ssd.png"
    },
    {
        id: "NW-003",
        name: "Router Cisco RV160 VPN",
        description: "Router VPN con soporte IPsec. Ideal para configuraciones de redes seguras, laboratorios de virtualización y auditorías.",
        price: 1150.00,
        discount: 15,
        category: "Redes",
        stock: 5,
        image: "./assets/images/router.webp"
    },
    {
        id: "HW-004",
        name: "Memoria RAM Corsair Vengeance 16GB",
        description: "Módulo DDR4 a 3200MHz. Capacidad suficiente para correr máquinas virtuales y entornos de desarrollo pesados.",
        price: 450.00,
        discount: 0,
        category: "Componentes PC",
        stock: 0, // Producto sin stock para probar la lógica visual
        image: "./assets/images/rgb-ddr5.png"
    },
    {
        id: "AC-005",
        name: "Adaptador Wi-Fi USB Monitor Mode",
        description: "Adaptador de red con chipset Atheros compatible con modo monitor, ideal para auditorías de seguridad y pentesting.",
        price: 180.00,
        discount: 5,
        category: "Seguridad",
        stock: 8,
        image: "./assets/images/antena.jpg"
    }
];