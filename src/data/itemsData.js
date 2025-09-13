const items = [
    {
        id: 1,
        name: "Celular Motorola G15 Se 256/4gb + Accesorio De Regalo",
        price: 257.999,
        image: "https://http2.mlstatic.com/D_NQ_NP_660944-MLA83622972379_042025-O.webp",
        category: "tech",
        stock: 15
    },
    {
        id: 2,
        name: "Samsung Galaxy A06 128gb 4gb Light Green",
        price: 191.499,
        image: "https://http2.mlstatic.com/D_NQ_NP_723556-MLA79994385647_102024-O.webp",
        category: "tech",
        stock: 10
    },
    {
        id: 3,
        name: "Tablet Philco Tp10a464 + Funda 10.1 4gb 64gb Android 13 Color Negro",
        price: 152.999,
        image: "https://http2.mlstatic.com/D_NQ_NP_926564-MLU77327264668_072024-O.webp",
        category: "tech",
        stock: 8
    },
    {
        id: 4,
        name: "Impresora HP LaserJet M111w con Wifi",
        price:186.065,
        image: "https://http2.mlstatic.com/D_NQ_NP_635931-MLU75359175571_032024-O.webp",
        category: "tech",
        stock: 5
    },
    {
        id: 5,
        name: "Bandolera Familie Negro Mujer Amphora",
        price: 62.947,
        image: "https://http2.mlstatic.com/D_NQ_NP_954234-MLA83744092996_042025-O.webp",
        category: "fashion",
        stock: 20
    },
    {
        id: 6,
        name: "Zapatillas Deportivas Hombre Maraton Oficial Impact + 1008",
        price: 55.264,
        image: "https://http2.mlstatic.com/D_NQ_NP_613129-MLA84358379368_052025-O.webp",
        category: "fashion",
        stock: 12
    },
    {
        id: 7,
        name: "Shorts Puma De Running 2 En 1 Velocity Para Mujer",    
        price: 30.182,
        image: "https://http2.mlstatic.com/D_NQ_NP_699554-MLA87113256186_072025-O.webp",
        category: "fashion",
        stock: 18
    },
    {
        id: 8,
        name: "Combo Reloj Montreal Hombre + Pulsera Cuero + Estuche Ml1896",
        price: 80.749,
        image: "https://http2.mlstatic.com/D_NQ_NP_615507-MLA89868929385_082025-O.webp",
        category: "fashion",
        stock: 7
    },
    {
        id: 9,
        name: "Combo X2 Almohadas Viscoelástica Inteligentes 60x35 Negra",
        price: 36.412,
        image: "https://http2.mlstatic.com/D_NQ_NP_615494-MLA88630930108_072025-O.webp",
        category: "home",
        stock: 25
    },
    {
        id: 10,
        name: "Mueble Porta Microondas",
        price: 91.999,
        image: "https://http2.mlstatic.com/D_NQ_NP_727340-MLA77919589642_082024-O.webp",
        category: "home",
        stock: 6
    },
    {
        id: 11,
        name: "Batería Hudson Olive Antiadherente",
        price: 197.999,
        image: "https://http2.mlstatic.com/D_NQ_NP_709793-MLA83080835974_032025-O.webp",
        category: "home",
        stock: 9
    },
    {
        id: 12,
        name: "Pack X6 Silla De Comedor Nordica",
        price: 199.999,
        image: "https://http2.mlstatic.com/D_NQ_NP_861754-MLA83667099646_042025-O.webp",
        category: "home",
        stock: 4
    },
    {
        id: 13,
        name: "Alimento Catpro para gato adulto PH control x 15 kg",
        price: 84.120,
        image: "https://http2.mlstatic.com/D_NQ_NP_727740-MLA81601908376_012025-O.webp",
        category: "pets",
        stock: 30
    },
    {
        id: 14,
        name: "Comedero Y Bebedero Automático Para Perro Gato",
        price: 60.040,
        image: "https://http2.mlstatic.com/D_NQ_NP_659166-MLA83152375081_032025-O.webp",
        category: "pets",
        stock: 15
    },
    {
        id: 15,
        name: "Rascador Torre Interactivo Para Gatos",
        price: 119.500,
        image: "https://http2.mlstatic.com/D_NQ_NP_659364-MLA87783325818_072025-O.webp",
        category: "pets",
        stock: 10
    },
    {
        id: 16,
        name: "Set 3x2 Abrigo Buzo Estampado Ropa Polar Talles Medianos",
        price: 41.041,
        image: "https://http2.mlstatic.com/D_NQ_NP_808411-MLA70390709377_072023-O.webp",
        category: "pets",
        stock: 22
    },
    {
        id: 17,
        name: "Marcadores Doble Punta Fibra Resaltador Bolso Plumón X80",
        price: 21.559,
        image: "https://http2.mlstatic.com/D_NQ_NP_974058-MLA81018328372_122024-O.webp",
        category: "stationery",
        stock: 40
    },
    {
        id: 18,
        name: "Cuadernos Universitarios Avon A4 X10 84h Ledesma",    
        price: 22.622,
        image: "https://http2.mlstatic.com/D_NQ_NP_705997-MLA84478296803_052025-O.webp",
        category: "stationery",
        stock: 35
    },
    {
        id: 19,
        name: "Papel Térmico Color X6u Para Mini Impresora",
        price: 6.699,
        image: "https://http2.mlstatic.com/D_NQ_NP_680967-MLA84850950909_052025-O.webp",
        category: "stationery",
        stock: 50
    },
    {
        id: 20,
        name: "Organizador De Escritorio Porta Lapices Con Cajones",
        price: 17.409,
        image: "https://http2.mlstatic.com/D_NQ_NP_959938-MLA78194272073_082024-O.webp",
        category: "stationery",
        stock: 28
    },
]

export default items
