{/*definimos el array de productos */}
const products = [
  {id: "01",
    name: "Cartera Helix All Fold",
    price: 89.99,
    description: "Cartera de cuero de alta calidad con diseño elegante y funcional, perfecta para mantener tus tarjetas y efectivo organizados.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png",
    thumbnails: [
      { id: "01-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070734/cartera_helix-tb00_anq6tx.png" },
      { id: "01-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "01-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "01-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "01-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 12,
    category: "carteras"
  },
    {
    id: "02",
    name: "Bolsa de Viaje horizontal",
    price: 249.99,
    description: "La bolsa cuenta con cremallera extralarga que ofrece un acceso fácil y seguro a tus pertenencias, mientras que su diseño elegante y minimalista la convierte en un accesorio de moda imprescindible para cualquier ocasión.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925356/02_bolsa_viaje_horizontal-removebg-preview_ycr1yr.png",
    thumbnails: [
      { id: "02-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070547/02_bolsa_viaje_horizontal-tb00_f53yh9.png" },
      { id: "02-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070234/02_bolsa_viaje_horizontal-tb01_atzkfm.png" },
      { id: "02-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070234/02_bolsa_viaje_horizontal-tb02_d8gowp.png" },
      { id: "02-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070235/02_bolsa_viaje_horizontal-tb03_glvpgq.png" },
      { id: "02-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796070235/02_bolsa_viaje_horizontal-tb04_cdkxlb.png" }
    ],
    stock: 4,
    category: "bolsos"
  },
    {
    id: "03",
    name: "Bolsa Weekender",
    price: 199.95,
    description: "Nuestra bolsa weekender, diseñada para viajes cortos y escapadas de fin de semana, combina estilo y funcionalidad en un solo accesorio.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925343/03_bolsa_weekender-removebg-preview_oiuvbq.png",
    thumbnails: [
      { id: "03-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "03-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "03-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "03-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "03-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 22,
    category: "bolsos"
  },
    {
    id: "04",
    name: "Cartera Billfold",
    price: 69.95,
    description: "Nuestra billetera billfold, diseñada para mantener tus tarjetas y efectivo organizados de manera elegante y funcional.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925345/04_cartera_billfold-removebg-preview_siabzw.png",
    thumbnails: [
      { id: "04-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "04-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "04-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "04-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "04-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 30,
    category: "carteras"
  },
     {
    id: "05",
    name: "Funda SlimLink para iPhone",
    price: 16.99,
    description: "Nuestra funda SlimLink para iPhone, diseñada para proteger tu dispositivo con estilo y funcionalidad, mientras mantiene un perfil delgado y elegante.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925347/05_funda_slimlink_iphone-removebg-preview_ew42ir.png",
    thumbnails: [
       { id: "05-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "05-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "05-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "05-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "05-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 8,
    category: "fundas"
  },
    {
    id: "06",
    name: "Bolso Cherokee de cuero",
    price: 354.99,
    description: "Nuestro bolso Cherokee de cuero, hecho a mano con materiales de alta calidad, combina estilo y funcionalidad para llevar tus pertenencias con elegancia y comodidad.",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925352/06_bolso_cherokee-removebg-preview_rh4w9l.png",
    thumbnails: [
      { id: "06-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "06-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "06-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "06-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "06-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 3,
    category: "bolsos"
  },
    {
    id: "07",
    name: "Tarjetero Travel Folio",
    price: 149.25,
    description: "Funda para pasaporte y documentos de viaje, diseñada para mantener tus pertenencias organizadas y seguras durante tus aventuras",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793924908/07_tarjetero_travel_l9pxlu.png",
    thumbnails: [
      { id: "07-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "07-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "07-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "07-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "07-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 10,
    category: "carteras"
  },
    {
    id: "08",
    name: "Equipaje de mano compacto",
    price: 300.00,
    description: "Nuestro equipaje de mano compacto que se desliza con facilidad por los pasillos del aeropuerto y se adapta a los compartimentos superiores de la mayoría de las aerolíneas",
    img: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925349/08_equipaje_mano_compacto-removebg-preview_yjblke.png",
    thumbnails: [
      { id: "08-tb0", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1793925354/01_cartera_helix-removebg-preview_nqbzfq.png" },
      { id: "08-tb1", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064509/cartera_helix-removebg-tb04_ua4az5.png" },
      { id: "08-tb2", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb03_pl8uey.png" },
      { id: "08-tb3", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb01_sgrctk.png" },
      { id: "08-tb4", url: "https://res.cloudinary.com/dvdwxm4uv/image/upload/v1796064508/cartera_helix-removebg-tb02_trznbc.png" }
    ],
    stock: 2,
    category: "viaje"
  },
];

{/*promesa que invoca el array*/}
export const getProducts=()=>{
	return new Promise((resolve)=>{
		setTimeout(()=>{
			resolve(products);
		}, 2000)
	});
}
/* funcion para filtrar un producto por id */
export const getProductById = (productId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((prod) => prod.id === productId);
      if (product) {
        resolve(product);
      } else {
        reject(new Error("Producto no encontrado..."));
      }
    }, 2000);
  });
};

/* función para filtrar productos por categoría */
export const getByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredProducts = products.filter((prod) => prod.category === category);
      resolve(filteredProducts);
    }, 2000);
  });
};