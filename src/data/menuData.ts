// ─── Types ────────────────────────────────────────────────────────────────────

export interface MenuCategory {
    id: string;
    label: string;
    icon: string;
    order: number;
    color: string;
}

export interface MenuItem {
    id: string;
    categoryId: string;
    name: string;
    price: number;
    shortDescription: string;
    serves?: string;
    includes?: string[];
    image?: string;
    isRecommended?: boolean;
    /** Marca un plato recién incorporado a la carta (muestra el badge "Nuevo") */
    isNew?: boolean;
}

// ─── Categories ───────────────────────────────────────────────────────────────

export const menuCategories: MenuCategory[] = [
    { id: 'parrillas', label: 'Parrillas', icon: '🔥', order: 0, color: '#E25822' },
    { id: 'chivito', label: 'Chivito', icon: '🐐', order: 1, color: '#D4A574' },
    { id: 'platos', label: 'Platos Tradicionales', icon: '🍽️', order: 2, color: '#8B4513' },
    { id: 'pizzas', label: 'Pizzas', icon: '🍕', order: 3, color: '#FF6B35' },
    { id: 'empanadas', label: 'Empanadas y Porciones', icon: '🥟', order: 4, color: '#A0522D' },
    { id: 'takeaway', label: 'Para Llevar', icon: '🥡', order: 5, color: '#4A7C59' },
    { id: 'bebidas', label: 'Bebidas', icon: '🍷', order: 6, color: '#722F37' },
];

// ─── Menu Items ───────────────────────────────────────────────────────────────

export const menuItems: MenuItem[] = [
    // ── Parrillas ─────────────────────────────────────────────────────────────
    /*
    {
        id: 'parrilla-1',
        categoryId: 'parrillas',
        name: 'Parrilla para 1 Persona',
        shortDescription: 'Empanada, ensalada mixta, papas fritas, excelente parrilla, pan casero; de postre: helado Grido o postre artesanal.',
        price: 29000,
        serves: '1 persona',
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Parrilla', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/parrillada-completa-mesa-los-cabritos.webp',
    },
    */
    {
        id: 'parrilla-2',
        categoryId: 'parrillas',
        name: 'Parrilla para 2 Personas',
        shortDescription: 'Empanada, ensalada mixta, papas fritas, excelente parrilla, pan casero; de postre: helado Grido o postre artesanal.',
        price: 83000,
        serves: '2 personas',
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Parrilla', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/parrillada-completa-mesa-los-cabritos.webp',
    },
    {
        id: 'parrilla-3',
        categoryId: 'parrillas',
        name: 'Parrilla para 3 Personas',
        shortDescription: 'Empanadas, ensalada mixta, papas fritas, excelente parrilla, pan casero; de postre: helado Grido o postre artesanal.',
        price: 123000,
        isRecommended: true,
        serves: '3 personas',
        includes: ['Empanadas', 'Ensalada Mixta', 'Papas Fritas', 'Parrilla', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/parrillada-completa-mesa-los-cabritos.webp',
    },
    {
        id: 'parrilla-4',
        categoryId: 'parrillas',
        name: 'Parrilla para 4 Personas',
        shortDescription: 'Empanadas, ensalada mixta, papas fritas, excelente parrilla, pan casero; de postre: helado Grido o postre artesanal.',
        price: 158000,
        isRecommended: true,
        serves: '4 personas',
        includes: ['Empanadas', 'Ensalada Mixta', 'Papas Fritas', 'Parrilla', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/parrillada-completa-mesa-los-cabritos.webp',
    },

    // ── Chivito a las Brasas ──────────────────────────────────────────────────
    {
        id: 'chivito-2',
        categoryId: 'chivito',
        name: 'Chivito para 2 Personas',
        shortDescription: 'Con empanadas, chanfaina, papas fritas, ensaladas varias, pan casero; de postre: helado Grido o postre artesanal.',
        price: 97000,
        isRecommended: true,
        serves: '2 personas',
        includes: ['Empanadas', 'Chanfaina', 'Papas Fritas', 'Ensaladas Varias', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/chivito-para-dos.webp',
    },
    {
        id: 'chivito-1',
        categoryId: 'chivito',
        name: 'Chivito para 1 Persona',
        shortDescription: 'Con empanada, chanfaina, papas fritas, ensaladas varias, pan casero; de postre: helado Grido o postre artesanal.',
        price: 49000,
        serves: '1 persona',
        includes: ['Empanada', 'Chanfaina', 'Papas Fritas', 'Ensaladas Varias', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/chivito-individual.webp',
    },

    // ── Platos Tradicionales ──────────────────────────────────────────────────
    {
        id: 'tallarines-estofado',
        categoryId: 'platos',
        name: 'Tallarines con Estofado de Carne',
        shortDescription: 'Con estofado de carne, pan casero; entrada: empanada; de postre: helado Grido o postre artesanal.',
        price: 32000,
        includes: ['Empanada', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/tallarines-estofado-carne.webp',
    },
    {
        id: 'tallarines-salsa-blanca',
        categoryId: 'platos',
        name: 'Tallarines con Salsa Blanca',
        shortDescription: 'Con salsa blanca, pan casero; entrada: empanada; de postre: helado Grido o postre artesanal.',
        price: 32000,
        includes: ['Empanada', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/tallarines-salsa-blanca.webp',
    },
    /*
    {
        id: 'noquis-estofado',
        categoryId: 'platos',
        name: 'Ñoquis con Estofado de Carne',
        shortDescription: 'Estofado de carne, pan casero; entrada: empanada.',
        price: 20000,
        includes: ['Empanada', 'Pan Casero'],
        image: '/images/comida/noquis-peceto.webp',
    },
    */
    {
        id: 'ravioles-clasicos',
        categoryId: 'platos',
        name: 'Ravioles con Salsa Blanca',
        shortDescription: 'Con salsa blanca; entrada: empanada; de postre: helado Grido o postre artesanal.',
        price: 32000,
        includes: ['Empanada', 'Postre artesanal o helado Grido'],
        image: '/images/comida/ravioles-verdura.webp',
    },
    {
        id: 'ravioles-carne',
        categoryId: 'platos',
        name: 'Ravioles con Estofado de Carne',
        shortDescription: 'Con estofado de carne; entrada: empanada; de postre: helado Grido o postre artesanal.',
        price: 32000,
        includes: ['Empanada', 'Postre artesanal o helado Grido'],
        image: '/images/comida/ravioles-carne.webp',
    },
    {
        id: 'milanesa-ternera',
        categoryId: 'platos',
        name: 'Milanesa de Ternera',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 29000,
        isNew: true,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/milanesa-ternera.webp',
    },
    {
        id: 'milanesa-napolitana',
        categoryId: 'platos',
        name: 'Milanesa Napolitana',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 34000,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/milanesa-napolitana.webp',
    },
    {
        id: 'pollo-grillado',
        categoryId: 'platos',
        name: '1/4 Pollo Grillado',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 28000,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/pollo-grillado.webp',
    },
    {
        id: 'pollo-horno',
        categoryId: 'platos',
        name: '1/4 Pollo al Horno',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 28000,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/pollo-horno.webp',
    },
    /*
    {
        id: 'canelones',
        categoryId: 'platos',
        name: 'Canelones Caseros',
        shortDescription: 'Canelones caseros con salsa y queso gratinado, pan casero; entrada: empanada.',
        price: 20000,
        includes: ['Empanada', 'Pan Casero'],
        image: '/images/comida/canelones.webp',
    },
    */
    {
        id: 'vacio',
        categoryId: 'platos',
        name: 'Vacío de Ternera',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 36000,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/vacio-costilla.png',
    },
    {
        id: 'carne-olla',
        categoryId: 'platos',
        name: 'Carne a la Olla',
        shortDescription: 'Con entrada: empanada, ensalada mixta, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 32000,
        includes: ['Empanada', 'Ensalada Mixta', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/carne-olla.webp',
    },
    {
        id: 'locro',
        categoryId: 'platos',
        name: 'Locro Campero',
        shortDescription: 'Empanada, locro con cebollitas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 29000,
        includes: ['Empanada', 'Cebollitas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/locro.webp',
    },
    {
        id: 'merluza',
        categoryId: 'platos',
        name: 'Merluza con Papas Fritas',
        shortDescription: 'Milanesa de merluza fresca, con entrada de empanadas de vigilia, papas fritas, pan casero; de postre: helado Grido o postre artesanal.',
        price: 29000,
        includes: ['Empanadas de Vigilia', 'Papas Fritas', 'Pan Casero', 'Postre artesanal o helado Grido'],
        image: '/images/comida/merluza.webp',
    },

    // ── Pizzas Grandes ────────────────────────────────────────────────────────
    {
        id: 'pizza-jamon-queso',
        categoryId: 'pizzas',
        name: 'Pizza Especial con Muzzarella y Jamón Cocido',
        shortDescription: 'Pizza grande, especial con muzzarella y jamón cocido.',
        price: 25000,
        serves: 'Pizza grande',
        image: '/images/comida/pizzaespecial.png',
    },
    {
        id: 'pizza-muzzarella',
        categoryId: 'pizzas',
        name: 'Pizza Doble Muzzarella',
        shortDescription: 'Pizza grande, doble muzzarella.',
        price: 23000,
        serves: 'Pizza grande',
        image: '/images/comida/pizza.webp',
    },

    // ── Empanadas y Porciones ─────────────────────────────────────────────────
    {
        id: 'empanada-unidad',
        categoryId: 'empanadas',
        name: 'Empanada (Unidad)',
        shortDescription: 'Empanada criolla de carne o de jamón y queso, por unidad.',
        price: 3500,
        serves: '1 unidad',
        image: '/images/comida/empanadas.png',
    },
    {
        id: 'papas-grande',
        categoryId: 'empanadas',
        name: 'Porción de Papas Grande',
        shortDescription: 'Porción grande de papas fritas, para compartir en la mesa.',
        price: 12000,
        isNew: true,
        serves: 'Porción grande',
        image: '/images/comida/papas-fritas-porcion-grande.webp',
    },

    // ── Para Llevar ───────────────────────────────────────────────────────────
    {
        id: 'empanadas-docena',
        categoryId: 'takeaway',
        name: 'Docena de Empanadas',
        shortDescription: 'Docena de empanadas de carne o de jamón y queso, para llevar.',
        price: 19000,
        serves: '12 unidades',
        image: '/images/comida/empanadas.png',
    },
    {
        id: 'sandwich-milanesa',
        categoryId: 'takeaway',
        name: 'Sándwich de Milanesa',
        shortDescription: 'Milanesa en pan casero, con lechuga y tomate.',
        price: 19000,
        isNew: true,
        image: '/images/comida/sandwich-milanesa-pan-casero.webp',
    },
    {
        id: 'choripan',
        categoryId: 'takeaway',
        name: 'Choripán',
        shortDescription: 'Chorizo a la parrilla en pan casero, recién salido de las brasas.',
        price: 15000,
        isNew: true,
        image: '/images/comida/choripan.webp',
    },

    // ── Bebidas ───────────────────────────────────────────────────────────────
    {
        id: 'bebida-linea-coca',
        categoryId: 'bebidas',
        name: 'Bebidas Línea Coca-Cola',
        shortDescription: 'Todas las bebidas son de 1,25 litros, en envase de vidrio, línea Coca-Cola.',
        price: 0,
        image: '/images/comida/bebida-linea-coca.png',
    },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Normalize a string for accent-insensitive, case-insensitive matching */
function normalize(str: string): string {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

/** Filter items by category */
export function filterByCategory(items: MenuItem[], cat: string): MenuItem[] {
    if (!cat) return items;
    return items.filter((item) => item.categoryId === cat);
}

/** Search items by name (accent/case-insensitive) */
export function searchItems(items: MenuItem[], query: string): MenuItem[] {
    if (!query.trim()) return items;
    const normalizedQuery = normalize(query.trim());
    return items.filter(
        (item) =>
            normalize(item.name).includes(normalizedQuery) ||
            normalize(item.shortDescription).includes(normalizedQuery)
    );
}

/** Format price in ARS */
export function formatPriceARS(price: number): string {
    if (price === 0) return 'Consultar';
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0,
    }).format(price);
}

/** Get category by id */
export function getCategoryById(id: string): MenuCategory | undefined {
    return menuCategories.find((c) => c.id === id);
}
