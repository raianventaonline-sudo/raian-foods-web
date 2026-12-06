export type ImageAsset = {
  src: string;
  alt: string;
  label: string;
  available: boolean;
  fit?: "cover" | "contain";
};

export type TechnicalRow = {
  label: string;
  value: string;
};

export type NutritionRow = {
  label: string;
  value: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Certification = {
  name: string;
  issuer: string;
  certNumber?: string;
  validUntil?: string;
  description: string;
  fileUrl?: string;
  badge?: "iso" | "halal" | "sanitary" | "kosher";
};

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  tags: string[];
  dietFilters?: string[];
  mainImage: ImageAsset;
  gallery: ImageAsset[];
  uses: string[];
  highlights?: string[];
  howToUse: string[];
  technicalSheet: TechnicalRow[];
  technicalSheetPdf?: string;
  nutrition: NutritionRow[];
  allergens: string;
  conservation: string;
  amazonUrl: string | null;
  amazonAsin: string;
  relatedSlugs: string[];
  recipeSlugs: string[];
  amazonReviewUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  faqs?: FaqItem[];
  certifications?: Certification[];
};

const pending = "Pendiente de completar";

const nutritionPlaceholder: NutritionRow[] = [
  { label: "Valor energético", value: pending },
  { label: "Grasas", value: pending },
  { label: "De las cuales saturadas", value: pending },
  { label: "Hidratos de carbono", value: pending },
  { label: "De los cuales azúcares", value: pending },
  { label: "Proteínas", value: pending },
  { label: "Sal", value: pending }
];

const galleryFor = (productName: string): ImageAsset[] =>
  Array.from({ length: 5 }, (_, index) => ({
    src: "/images/placeholders/product-placeholder.svg",
    alt: `${productName} - imagen ${index + 1} pendiente`,
    label: `Imagen ${index + 1} pendiente`,
    available: false
  }));

const technicalSheetFor = (productName: string, type: string, ingredients: string): TechnicalRow[] => [
  { label: "Nombre del producto", value: productName },
  { label: "Origen / tipo", value: type },
  { label: "Ingredientes", value: ingredients },
  { label: "Formato", value: pending },
  { label: "Peso neto", value: pending },
  { label: "Lote", value: pending },
  { label: "Fecha de consumo preferente", value: pending },
  { label: "Condiciones de conservación", value: pending },
  { label: "País de origen", value: pending },
  { label: "Alérgenos", value: pending },
  { label: "Uso previsto", value: "Uso alimentario" },
  { label: "EAN", value: pending },
  { label: "ASIN de Amazon", value: pending },
  { label: "Enlace Amazon", value: pending }
];

const bovineGelatinTechnicalSheet: TechnicalRow[] = [
  { label: "Nombre del producto", value: "Gelatina neutra bovina 260 Bloom 18 Mesh" },
  { label: "Origen / tipo", value: "Gelatina bovina 260 Bloom 18 Mesh" },
  { label: "Denominación interna", value: "GELATINA BOVINA 260BLOOM 18MESH* 1K" },
  { label: "Ingredientes", value: "Gelatina bovina" },
  { label: "Certificación / atributo", value: "Halal" },
  { label: "Formato", value: "1 kg" },
  { label: "Peso neto", value: "1 kg" },
  { label: "País de origen", value: "España" },
  { label: "Alérgenos", value: "No contiene" },
  { label: "Uso previsto", value: "Uso alimentario" },
  { label: "EAN", value: pending },
  { label: "ASIN de Amazon", value: "B0H2QMJHPD" },
  { label: "Enlace Amazon", value: "https://www.amazon.es/dp/B0H2QMJHPD" }
];

const bovineGelatinNutrition: NutritionRow[] = [
  { label: "Valor energético", value: "1402 kJ / 335 kcal" },
  { label: "Grasas", value: "0,1 g" },
  { label: "De las cuales saturadas", value: "0,07 g" },
  { label: "Hidratos de carbono", value: "0 g" },
  { label: "De los cuales azúcares", value: "0 g" },
  { label: "Proteínas", value: "85,6 g" },
  { label: "Sal", value: "0,49 g" }
];

const porcineGelatinTechnicalSheet: TechnicalRow[] = [
  { label: "Nombre del producto", value: "Gelatina neutra porcina 260 Bloom" },
  { label: "Origen / tipo", value: "Gelatina porcina 260 Bloom" },
  { label: "Ingredientes", value: "Gelatina porcina" },
  { label: "Formato", value: "1 kg" },
  { label: "Peso neto", value: "1 kg" },
  { label: "País de origen", value: "Pendiente de confirmar en etiquetado final" },
  { label: "Alérgenos", value: "No contiene alérgenos de declaración obligatoria" },
  { label: "Uso previsto", value: "Uso alimentario" },
  { label: "EAN", value: pending },
  { label: "ASIN de Amazon", value: pending },
  { label: "Enlace Amazon", value: pending }
];

const porcineGelatinNutrition: NutritionRow[] = [
  { label: "Valor energético", value: "1402 kJ / 335 kcal" },
  { label: "Grasas", value: "0,1 g" },
  { label: "De las cuales saturadas", value: "0,07 g" },
  { label: "Hidratos de carbono", value: "0 g" },
  { label: "De los cuales azúcares", value: "0 g" },
  { label: "Proteínas", value: "85,6 g" },
  { label: "Sal", value: "0,49 g" }
];

const almondFlourTechnicalSheet: TechnicalRow[] = [
  { label: "Nombre del producto", value: "Harina de almendra" },
  { label: "Origen / tipo", value: "Almendra molida" },
  { label: "Ingredientes", value: "100% almendra molida" },
  { label: "Formato", value: "1 kg" },
  { label: "Peso neto", value: "1 kg" },
  { label: "País de origen", value: pending },
  { label: "Alérgenos", value: "Contiene almendra (fruto de cáscara)" },
  { label: "Uso previsto", value: "Uso alimentario y repostería" },
  { label: "EAN", value: pending },
  { label: "ASIN de Amazon", value: pending },
  { label: "Enlace Amazon", value: pending }
];

const almondFlourNutrition: NutritionRow[] = [
  { label: "Valor energético", value: "2470 kJ / 590 kcal" },
  { label: "Grasas", value: "52,5 g" },
  { label: "De las cuales saturadas", value: "4,0 g" },
  { label: "Hidratos de carbono", value: "18,7 g" },
  { label: "De los cuales azúcares", value: "4,6 g" },
  { label: "Fibra alimentaria", value: "9,9 g" },
  { label: "Proteínas", value: "21,4 g" },
  { label: "Sal", value: "0,01 g" }
];

// Ficha técnica del cacao puro natural alcalinizado.
// Especificaciones físico-químicas tomadas de la ficha técnica del proveedor (Olam Cocoa, ref. D-23-A).
// Los datos nutricionales quedan pendientes: la ficha técnica del proveedor no incluye tabla nutricional.
const cacaoAlkalineTechnicalSheet: TechnicalRow[] = [
  { label: "Nombre del producto", value: "Cacao puro natural alcalinizado" },
  {
    label: "Origen / tipo",
    value: "Cacao en polvo alcalinizado (proceso holandés). Denominación según Directiva 2000/36/CE: cacao en polvo."
  },
  { label: "Ingredientes", value: "Cacao en polvo alcalinizado, regulador de acidez: carbonato potásico." },
  { label: "Aptitud", value: "100% cacao · Sin azúcar · Vegano" },
  { label: "Contenido en materia grasa", value: "22 - 24%" },
  { label: "pH (disolución al 10%)", value: "7,2 - 7,6" },
  { label: "Finura (tamiz de 75 µm)", value: "99,5% mín." },
  { label: "Humedad", value: "5% máx." },
  { label: "Formato", value: "1 kg" },
  { label: "Peso neto", value: "1 kg" },
  { label: "Fabricado por", value: "OLAM COCOA BV" },
  {
    label: "Envasado por",
    value: "Heladería Artesanal Valenciana GLASOL, S.L. (B96926480) para RAIAN AMZ SL (B26704098)"
  },
{ label: "País de origen", value: "España · La Pobla de Vallbona" },
  { label: "Certificaciones", value: "Kosher y Halal (según ficha técnica del proveedor)" },
  { label: "Alérgenos", value: pending },
  { label: "Uso previsto", value: "Uso alimentario y repostería" },
  { label: "EAN", value: pending },
  { label: "ASIN de Amazon", value: "B0H3HYPQ53" },
  { label: "Enlace Amazon", value: "https://www.amazon.es/dp/B0H3HYPQ53" }
];

export const products: Product[] = [
  {
    slug: "gelatina-neutra-bovina",
    name: "Gelatina neutra bovina",
    shortDescription:
      "Gelatina neutra de origen bovino para recetas, postres, preparaciones culinarias y usos alimentarios generales.",
    description:
      "Gelatina neutra de origen bovino en formato 1 kg, con especificación 260 Bloom y 18 Mesh. Producto Halal pensado para preparaciones alimentarias que requieren textura, consistencia o una presentación cuidada.",
    category: "Gelatinas",
    tags: ["Neutra", "Origen bovino", "260 Bloom", "18 Mesh", "Halal", "1 kg"],
    dietFilters: ["Sin gluten", "Alto en proteína", "Halal"],
    highlights: ["Alto contenido en proteína (85,6 g/100 g)", "Muy bajo en grasa", "Apto Halal y sin alérgenos declarables"],
    mainImage: {
      src: "/images/products/gelatina-bovina-main.svg",
      alt: "Bote de gelatina neutra bovina RAIAN 260 Bloom 1 kg",
      label: "Gelatina bovina 260 Bloom",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/gelatina%20bovina/2.jpg",
        alt: "¿Qué significa 260 Bloom? Escala y poder de gelificación de la gelatina RAIAN",
        label: "260 Bloom explicado",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/gelatina%20bovina/3.jpg",
        alt: "Gelatina Neutra RAIAN versátil en cada receta: repostería, wellness y cocina salada",
        label: "Versátil en cada receta",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/gelatina%20bovina/4.jpg",
        alt: "Calidad que se nota: máxima calidad 260 Bloom, 100% bovino, neutra e insípida",
        label: "Calidad que se nota",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/gelatina%20bovina/5.jpg",
        alt: "Eleva tus recetas a otro nivel con Gelatina Neutra RAIAN 260 Bloom",
        label: "Eleva tus recetas",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/gelatina%20bovina/6.jpg",
        alt: "Gelatina neutra bovina RAIAN 260 Bloom — detalle de producto",
        label: "Detalle de producto",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/gelatina%20bovina/7.jpg",
        alt: "Gelatina neutra bovina RAIAN 260 Bloom — presentación completa",
        label: "Presentación completa",
        available: true,
        fit: "cover"
      }
    ],
    uses: [
      "Postres fríos.",
      "Tartas.",
      "Mousses.",
      "Gelatinas caseras.",
      "Preparaciones que requieren textura."
    ],
    howToUse: [
      "Una cuchara rasa equivale a 18 g (30 ml) — úsala como referencia rápida para medir sin báscula.",
      "Preparar la cantidad indicada en la receta.",
      "Hidratar o mezclar según el tipo de preparación.",
      "Incorporar a la elaboración.",
      "Dejar reposar o enfriar si la receta lo requiere."
    ],
    technicalSheet: bovineGelatinTechnicalSheet,
    nutrition: bovineGelatinNutrition,
    allergens: "No contiene alérgenos declarables.",
    conservation: "Conservar en lugar seco, sin humedad y sin exposición directa al sol. Temperatura máxima de conservación: 30 °C. Mantener el envase bien cerrado tras cada uso.",
    amazonUrl: "https://www.amazon.es/dp/B0H2QMJHPD",
    amazonAsin: "B0H2QMJHPD",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H2QMJHPD",
    relatedSlugs: ["gelatina-neutra-porcina", "harina-de-almendra", "glucosa"],
    recipeSlugs: [
      "vasitos-fitness-de-yogur-griego-frutos-rojos-y-gelatina-bovina",
      "mousse-fitness-de-mango-y-skyr-con-gelatina-bovina",
      "flan-frio-fitness-de-cacao-y-leche-desnatada",
      "gelatina-fitness-de-cafe-con-capa-cremosa-de-skyr",
      "tarta-fria-fitness-de-queso-batido-limon-y-avena",
      "cubos-fitness-de-fresa-y-lima-con-gelatina-bovina",
      "bavarois-fitness-de-vainilla-y-queso-fresco-batido",
      "gelatina-fitness-de-matcha-y-leche-de-coco",
      "pudding-fitness-de-chia-con-gelatina-de-frutos-rojos",
      "barritas-frias-fitness-de-yogur-avena-y-cacao",
      "panna-cotta-premium-de-vainilla-y-coulis-de-frambuesa",
      "cheesecake-premium-de-mango-y-maracuya-sin-horno",
      "terrina-premium-de-frutos-rojos-e-hibisco",
      "panna-cotta-premium-de-coco-y-chocolate-blanco",
      "bavarois-premium-de-pistacho-con-base-de-almendra",
      "tarta-mousse-premium-de-limon-y-merengue-sin-horno",
      "gelatina-premium-de-manzana-asada-vainilla-y-canela",
      "mousse-premium-de-cafe-y-mascarpone-con-gelatina-bovina",
      "terrina-premium-salada-de-pollo-y-verduras-en-gelatina",
      "flan-premium-de-queso-crema-y-caramelo-salado",
      "gelatina-familiar-de-naranja-natural",
      "gelatina-mosaico-familiar-con-crema-de-leche",
      "tarta-familiar-fria-de-queso-y-fresa",
      "gominolas-familiares-de-fresa-natural",
      "vasitos-familiares-de-yogur-y-melocoton",
      "flan-familiar-de-leche-y-vainilla-sin-horno",
      "gelatina-familiar-de-limon-con-frutas",
      "mousse-familiar-de-chocolate-suave",
      "tarta-familiar-de-galleta-nata-y-gelatina-de-cacao",
      "terrina-familiar-dulce-de-frutas-variadas",
      "gelatina-casera-de-leche-merengada",
      "panna-cotta-casera-de-canela-y-naranja",
      "crema-casera-de-arroz-con-leche-gelificada",
      "postre-casero-de-membrillo-y-queso-fresco",
      "flan-casero-frio-de-cafe-con-leche",
      "tarta-casera-de-yogur-y-limon-sin-horno",
      "mousse-casera-de-platano-y-cacao",
      "gelatina-casera-de-manzana-asada",
      "postre-casero-de-nata-y-fresas-con-gelatina-bovina",
      "terrina-casera-salada-de-pollo-zanahoria-y-guisantes",
      "gelatina-de-naranja-casera-con-trozos-de-fruta",
      "flan-de-vainilla-con-caramelo-casero",
      "panna-cotta-de-coco-y-mango",
      "gelatina-de-te-verde-y-menta-con-limon",
      "vasitos-de-proteina-con-gelatina-porcina-y-frutos-rojos",
      "bavarois-de-cafe-y-cardamomo-con-base-de-bizcocho"
    ],
    seoTitle: "Gelatina neutra bovina 260 Bloom 1 kg | RAIAN Foods",
    seoDescription:
      "Gelatina neutra bovina RAIAN: 260 Bloom, formato 1 kg y apta Halal. Ideal para postres, mousses, tartas y gelatinas caseras con textura profesional.",
    faqs: [
      {
        question: "¿La gelatina neutra bovina es apta Halal?",
        answer:
          "Sí. Es de origen bovino y apta Halal, y no contiene alérgenos de declaración obligatoria."
      },
      {
        question: "¿Qué significa 260 Bloom?",
        answer:
          "El grado Bloom mide la fuerza de gelificación: cuanto más alto, más firme queda el resultado y menos cantidad de producto necesitas, porque tiene mayor fuerza para gelificar. 260 Bloom es un valor alto, pensado para texturas firmes y resultados profesionales con menos gramaje por receta."
      },
      {
        question: "¿Cuántos gramos uso según el tipo de preparación?",
        answer:
          "Una cuchara rasa = 18 g (30 ml), úsala como referencia rápida sin báscula. La cantidad depende de la textura que quieras conseguir. Como referencia para 500 ml de líquido: textura suave y cremosa (mousses, salsas, gelatinas para beber) → 4-5 g; textura media (panna cotta, vasitos, natillas cuajadas) → 6-8 g; textura firme para desmoldar (flan, tarta de queso, gelatinas para cortar) → 9-11 g; textura muy firme (gominolas, bombones, decoraciones) → 12-15 g. Estas cantidades son orientativas: cuantos más azúcares, grasas o ácidos tenga la preparación, más gelatina necesitas."
      },
      {
        question: "¿Cómo se usa la gelatina neutra en polvo?",
        answer:
          "Sigue estos pasos: 1) Hidrata la gelatina en agua fría (usa 5 veces su peso en agua: p.ej. 10 g de gelatina → 50 g de agua fría) durante 8-10 minutos hasta que absorba toda el agua y se note hinchada. 2) Calienta una pequeña parte del líquido de tu receta (sin que llegue a hervir, 60-80 °C es suficiente) y añade la gelatina hidratada removiendo hasta que se disuelva por completo. 3) Incorpora esta mezcla al resto de ingredientes cuando estén a temperatura ambiente o templados. 4) Deja enfriar en nevera al menos 3-4 horas. Consejo clave: nunca hiervas la gelatina una vez disuelta, ya que el calor excesivo destruye su poder gelificante. Si se te ha enfriado antes de mezclarla, caliéntala brevemente al baño maría sin que llegue a hervir."
      },
      {
        question: "¿Puedo sustituirla por gelatina porcina en una receta?",
        answer:
          "Sí, son completamente intercambiables en las mismas cantidades. Ambas son de 260 Bloom, por lo que tienen la misma fuerza de gelificación. La única diferencia es el origen del colágeno: bovina (apta Halal) o porcina."
      },
      {
        question: "¿Qué certificaciones tiene esta gelatina?",
        answer:
          "Se fabrica en una planta con certificación ISO 9001 de gestión de calidad y cuenta con doble certificado Halal (GSO 2055-1:2015 y HQC Países Bajos). Puedes descargar los certificados Halal desde la ficha del producto."
      }
    ],
    certifications: [
      {
        name: "ISO 9001",
        issuer: "Sistema de gestión de calidad",
        description:
          "Fabricada en una planta certificada bajo la norma ISO 9001 de gestión de calidad, que garantiza procesos controlados y trazabilidad en toda la producción.",
        badge: "iso"
      },
      {
        name: "Halal — GSO 2055-1:2015",
        issuer: "Halal Center Quality Certification Ltd. Co.",
        certNumber: "HAL-TR-26-00060",
        validUntil: "14-03-2029",
        description:
          "Certificado Halal conforme a la norma GSO 2055-1:2015 para la producción de gelatina bovina en polvo, emitido por Halal Center Quality Certification (Turquía).",
        fileUrl: "/documents/certificates/halal-gso-2055-gelatina-bovina.pdf",
        badge: "halal"
      },
      {
        name: "Halal — HQC Países Bajos",
        issuer: "Halal Quality Control B.V. (Países Bajos)",
        certNumber: "DE10410402434",
        validUntil: "16-03-2027",
        description:
          "Certificado Halal internacional emitido por Halal Quality Control B.V. (Países Bajos), acreditado OIC/SMIIC 2:2019, para la producción de gelatina bovina.",
        fileUrl: "/documents/certificates/halal-hqc-gelatina-bovina.pdf",
        badge: "halal"
      },
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ]
  },
  {
    slug: "gelatina-neutra-porcina",
    name: "Gelatina neutra porcina",
    shortDescription:
      "Gelatina neutra de origen porcino para preparaciones culinarias, postres y recetas que requieren textura y consistencia.",
    description:
      "Gelatina neutra de origen porcino en formato 1 kg, con indicación 260 Bloom. Pensada para recetas dulces y preparaciones alimentarias donde la textura final forma parte de la elaboración.",
    category: "Gelatinas",
    tags: ["Neutra", "Origen porcino", "260 Bloom", "Postres", "Cocina", "1 kg"],
    dietFilters: ["Sin gluten", "Alto en proteína"],
    highlights: ["Alto contenido en proteína (85,6 g/100 g)", "Muy bajo en grasa", "Sin alérgenos de declaración obligatoria"],
    mainImage: {
      src: "/images/products/gelatina-porcina-main.png",
      alt: "Bote de gelatina neutra porcina RAIAN 260 Bloom 1 kg",
      label: "Gelatina porcina 260 Bloom",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/gelatina-porcina-main.png",
        alt: "Bote de gelatina neutra porcina RAIAN 260 Bloom 1 kg",
        label: "Gelatina porcina 1 kg",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-1.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 1",
        label: "Gelatina porcina - vista 1",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-2.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 2",
        label: "Gelatina porcina - vista 2",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-3.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 3",
        label: "Gelatina porcina - vista 3",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-4.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 4",
        label: "Gelatina porcina - vista 4",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-5.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 5",
        label: "Gelatina porcina - vista 5",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-6.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 6",
        label: "Gelatina porcina - vista 6",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-7.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 7",
        label: "Gelatina porcina - vista 7",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/gelatina porcina/gelatina-porcina-8.png",
        alt: "Gelatina neutra porcina RAIAN - imagen 8",
        label: "Gelatina porcina - vista 8",
        available: true,
        fit: "contain"
      }
    ],
    uses: [
      "Postres fríos.",
      "Tartas.",
      "Mousses.",
      "Gelatinas caseras.",
      "Preparaciones que requieren textura."
    ],
    howToUse: [
      "Una cuchara rasa equivale a 18 g (30 ml) — úsala como referencia rápida para medir sin báscula.",
      "Preparar la cantidad indicada en la receta.",
      "Hidratar o mezclar según el tipo de preparación.",
      "Incorporar a la elaboración.",
      "Dejar reposar o enfriar si la receta lo requiere."
    ],
    technicalSheet: porcineGelatinTechnicalSheet,
    nutrition: porcineGelatinNutrition,
    allergens: "No contiene alérgenos de declaración obligatoria.",
    conservation: "Conservar en un lugar fresco, seco y protegido de la luz.",
    amazonUrl: "https://www.amazon.es/dp/B0H4NYN1KT",
    amazonAsin: "B0H4NYN1KT",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H4NYN1KT",
    relatedSlugs: ["gelatina-neutra-bovina", "harina-de-almendra", "dextrosa"],
    recipeSlugs: [
      "gelatina-de-naranja-casera-con-trozos-de-fruta",
      "flan-de-vainilla-con-caramelo-casero",
      "panna-cotta-de-coco-y-mango",
      "gelatina-de-te-verde-y-menta-con-limon",
      "vasitos-de-proteina-con-gelatina-porcina-y-frutos-rojos",
      "bavarois-de-cafe-y-cardamomo-con-base-de-bizcocho",
      "vasitos-fitness-de-yogur-griego-frutos-rojos-y-gelatina-bovina",
      "mousse-fitness-de-mango-y-skyr-con-gelatina-bovina",
      "flan-frio-fitness-de-cacao-y-leche-desnatada",
      "gelatina-fitness-de-cafe-con-capa-cremosa-de-skyr",
      "tarta-fria-fitness-de-queso-batido-limon-y-avena",
      "cubos-fitness-de-fresa-y-lima-con-gelatina-bovina",
      "bavarois-fitness-de-vainilla-y-queso-fresco-batido",
      "gelatina-fitness-de-matcha-y-leche-de-coco",
      "pudding-fitness-de-chia-con-gelatina-de-frutos-rojos",
      "barritas-frias-fitness-de-yogur-avena-y-cacao",
      "panna-cotta-premium-de-vainilla-y-coulis-de-frambuesa",
      "cheesecake-premium-de-mango-y-maracuya-sin-horno",
      "terrina-premium-de-frutos-rojos-e-hibisco",
      "panna-cotta-premium-de-coco-y-chocolate-blanco",
      "bavarois-premium-de-pistacho-con-base-de-almendra",
      "tarta-mousse-premium-de-limon-y-merengue-sin-horno",
      "gelatina-premium-de-manzana-asada-vainilla-y-canela",
      "mousse-premium-de-cafe-y-mascarpone-con-gelatina-bovina",
      "terrina-premium-salada-de-pollo-y-verduras-en-gelatina",
      "flan-premium-de-queso-crema-y-caramelo-salado",
      "gelatina-familiar-de-naranja-natural",
      "gelatina-mosaico-familiar-con-crema-de-leche",
      "tarta-familiar-fria-de-queso-y-fresa",
      "gominolas-familiares-de-fresa-natural",
      "vasitos-familiares-de-yogur-y-melocoton",
      "flan-familiar-de-leche-y-vainilla-sin-horno",
      "gelatina-familiar-de-limon-con-frutas",
      "mousse-familiar-de-chocolate-suave",
      "tarta-familiar-de-galleta-nata-y-gelatina-de-cacao",
      "terrina-familiar-dulce-de-frutas-variadas",
      "gelatina-casera-de-leche-merengada",
      "panna-cotta-casera-de-canela-y-naranja",
      "crema-casera-de-arroz-con-leche-gelificada",
      "postre-casero-de-membrillo-y-queso-fresco",
      "flan-casero-frio-de-cafe-con-leche",
      "tarta-casera-de-yogur-y-limon-sin-horno",
      "mousse-casera-de-platano-y-cacao",
      "gelatina-casera-de-manzana-asada",
      "postre-casero-de-nata-y-fresas-con-gelatina-bovina",
      "terrina-casera-salada-de-pollo-zanahoria-y-guisantes"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Gelatina neutra porcina 260 Bloom 1 kg | RAIAN Foods",
    seoDescription:
      "Gelatina neutra porcina RAIAN 260 Bloom en formato 1 kg. Perfecta para postres, mousses, tartas y recetas que necesitan textura y consistencia.",
    faqs: [
      {
        question: "¿La gelatina neutra porcina tiene sabor?",
        answer:
          "No. Es neutra: gelifica y aporta textura sin alterar el sabor ni el color de la receta, por lo que sirve tanto para preparaciones dulces como saladas."
      },
      {
        question: "¿En qué se diferencia de la gelatina bovina?",
        answer:
          "Únicamente el origen del colágeno. Ambas son 260 Bloom, por lo que tienen exactamente la misma fuerza de gelificación y son intercambiables en las mismas cantidades sin ningún ajuste. La bovina RAIAN es apta Halal; la porcina no."
      },
      {
        question: "¿Qué significa que sea 260 Bloom?",
        answer:
          "El grado Bloom mide la fuerza de gelificación de la gelatina: a mayor Bloom, más firme queda el resultado con la misma cantidad y más rendimiento tiene el producto. 260 Bloom es un valor alto, propio de gelatinas de calidad profesional."
      },
      {
        question: "¿Cuántos gramos uso según el tipo de preparación?",
        answer:
          "Una cuchara rasa = 18 g (30 ml), úsala como referencia rápida sin báscula. La cantidad depende de la textura que quieras conseguir. Como referencia para 500 ml de líquido: textura suave y cremosa (mousses, salsas, gelatinas para beber) → 4-5 g; textura media (panna cotta, vasitos, natillas cuajadas) → 6-8 g; textura firme para desmoldar (flan, tarta de queso, gelatinas para cortar) → 9-11 g; textura muy firme (gominolas, bombones, decoraciones) → 12-15 g. Estas cantidades son orientativas: cuantos más azúcares, grasas o ácidos tenga la preparación, más gelatina necesitas."
      },
      {
        question: "¿Cómo se disuelve correctamente?",
        answer:
          "Sigue estos pasos: 1) Hidrata la gelatina en agua fría (usa 5 veces su peso en agua: p.ej. 10 g de gelatina → 50 g de agua fría) durante 8-10 minutos hasta que absorba toda el agua y se note hinchada. 2) Calienta una pequeña parte del líquido de tu receta (sin que llegue a hervir, 60-80 °C es suficiente) y añade la gelatina hidratada removiendo hasta que se disuelva por completo. 3) Incorpora esta mezcla al resto de ingredientes cuando estén a temperatura ambiente o templados. 4) Deja enfriar en nevera al menos 3-4 horas. Consejo clave: nunca hiervas la gelatina una vez disuelta, ya que el calor excesivo destruye su poder gelificante. Si se te ha enfriado antes de mezclarla, caliéntala brevemente al baño maría sin que llegue a hervir."
      },
      {
        question: "¿Para qué recetas sirve?",
        answer:
          "Para postres fríos, mousses, tartas, panna cotta y gelatinas caseras que necesiten consistencia y un acabado firme."
      }
    ]
  },
  {
    slug: "harina-de-almendra",
    name: "Harina de almendra",
    shortDescription:
      "Harina de almendra pensada para repostería, elaboraciones caseras y recetas donde se busca una textura fina y versátil.",
    description:
      "Harina de almendra elaborada con 100% almendra molida, orientada a elaboraciones de repostería y cocina casera donde se busca una textura fina y versátil.",
    category: "Harinas",
    tags: ["Almendra", "100% almendra molida", "Repostería", "Recetas", "Cocina", "1 kg"],
    dietFilters: ["Sin gluten", "Alto en proteína"],
    highlights: ["Alto contenido en fibra", "Buena fuente de proteína vegetal", "100% almendra molida, sin aditivos"],
    mainImage: {
      src: "/images/products/harina-almendra-main.png",
      alt: "Bote de harina de almendra RAIAN 1 kg",
      label: "Harina de almendra 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/harina-almendra-main.png",
        alt: "Bote de harina de almendra RAIAN 1 kg",
        label: "Harina de almendra 1 kg",
        available: true,
        fit: "contain"
      },
      ...galleryFor("Harina de almendra").slice(0, 4)
    ],
    uses: [
      "Bizcochos.",
      "Galletas.",
      "Bases de tarta.",
      "Rebozados finos.",
      "Elaboraciones caseras de repostería."
    ],
    howToUse: [
      "Preparar la cantidad indicada en la receta.",
      "Tamizar si la elaboración necesita una textura más fina.",
      "Mezclar con el resto de ingredientes secos.",
      "Continuar la receta según el tiempo y temperatura indicados."
    ],
    technicalSheet: almondFlourTechnicalSheet,
    nutrition: almondFlourNutrition,
    allergens: "Contiene almendra (fruto de cáscara). Trazas pendientes de confirmar en el etiquetado final.",
    conservation: "Conservar en un lugar fresco, seco y protegido de la luz.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["gelatina-neutra-bovina", "glucosa", "dextrosa"],
    recipeSlugs: [
      "tortitas-de-harina-de-almendra-con-platano-y-arandanos",
      "galletas-de-harina-de-almendra-y-mantequilla-de-cacahuete",
      "bizcocho-de-harina-de-almendra-limon-y-aceite-de-oliva",
      "base-de-tarta-crujiente-de-harina-de-almendra-y-datiles",
      "financiers-de-harina-de-almendra-mantequilla-y-frambuesa",
      "rebozado-crujiente-de-harina-de-almendra-para-pollo-al-horno"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Harina de almendra 100% molida 1 kg | RAIAN Foods",
    seoDescription:
      "Harina de almendra RAIAN, 100% almendra molida en formato 1 kg. Textura fina para bizcochos, galletas, bases de tarta y repostería casera.",
    faqs: [
      {
        question: "¿La harina de almendra tiene gluten?",
        answer:
          "La almendra no contiene gluten de forma natural. Aun así, revisa siempre el etiquetado final por posibles trazas si necesitas una garantía estricta."
      },
      {
        question: "¿Puedo sustituir la harina de trigo por harina de almendra?",
        answer:
          "No siempre al 100%, porque la almendra no aporta gluten y da más humedad y densidad. Funciona mejor en recetas pensadas para ella o combinada con otras harinas."
      },
      {
        question: "¿Cómo se conserva la harina de almendra?",
        answer:
          "En un lugar fresco, seco y protegido de la luz, con el envase bien cerrado. Así conserva mejor su sabor y evita la rancidez propia de los frutos secos."
      }
    ]
  },
  {
    slug: "dextrosa",
    name: "Dextrosa",
    shortDescription:
      "Ingrediente alimentario utilizado en distintas preparaciones, recetas y aplicaciones culinarias.",
    description:
      "Dextrosa orientada a usos alimentarios generales y aplicaciones culinarias específicas. La ficha reúne la información disponible y debe completarse con datos técnicos validados antes de publicar valores definitivos.",
    category: "Ingredientes alimentarios",
    tags: ["Ingrediente", "Uso alimentario", "Preparaciones", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: ["Disolución rápida y fácil dosificación", "Apto para preparaciones deportivas y heladería", "Formato profesional de 1 kg"],
    mainImage: {
      src: "/images/products/dextrosa-main.png",
      alt: "Bote de dextrosa RAIAN 1 kg",
      label: "Dextrosa 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/dextrosa-main.png",
        alt: "Bote de dextrosa RAIAN 1 kg",
        label: "Dextrosa 1 kg",
        available: true,
        fit: "contain"
      },
      ...galleryFor("Dextrosa").slice(0, 4)
    ],
    uses: [
      "Preparaciones culinarias.",
      "Elaboraciones dulces.",
      "Recetas que indiquen dextrosa.",
      "Aplicaciones alimentarias específicas."
    ],
    howToUse: [
      "Revisar la cantidad indicada en la receta o formulación.",
      "Pesar el ingrediente con precisión.",
      "Incorporar a la mezcla según el orden de preparación.",
      "Conservar el envase cerrado tras su uso."
    ],
    technicalSheet: technicalSheetFor("Dextrosa", "Ingrediente alimentario", pending),
    nutrition: nutritionPlaceholder,
    allergens: "Información de alérgenos pendiente de confirmar con el etiquetado final.",
    conservation: "Condiciones de conservación pendientes de confirmar con el etiquetado final.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["glucosa", "harina-de-almendra", "gelatina-neutra-porcina"],
    recipeSlugs: [
      "bebida-isotonica-casera-de-limon-y-sal-con-dextrosa",
      "gel-energetico-casero-de-platano-y-dextrosa",
      "helado-artesanal-de-fresa-con-dextrosa",
      "mermelada-de-albaricoque-casera-con-dextrosa",
      "bizcocho-de-deportista-de-avena-y-dextrosa"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Dextrosa en polvo 1 kg | RAIAN Foods",
    seoDescription:
      "Dextrosa en polvo RAIAN en formato 1 kg. Ideal para bebidas isotónicas, geles energéticos, heladería y elaboraciones de repostería caseras.",
    faqs: [
      {
        question: "¿Qué es la dextrosa?",
        answer:
          "Es glucosa en forma de azúcar simple, de rápida asimilación. Se usa mucho en preparaciones deportivas, heladería y repostería."
      },
      {
        question: "¿En qué se diferencia la dextrosa del azúcar común?",
        answer:
          "La dextrosa es glucosa pura, mientras que el azúcar de mesa es sacarosa. La dextrosa endulza algo menos y se absorbe con más rapidez."
      },
      {
        question: "¿Para qué se usa la dextrosa en la cocina?",
        answer:
          "Para bebidas isotónicas y geles energéticos caseros, para controlar la cristalización en helados y para distintas elaboraciones dulces."
      }
    ]
  },
  {
    slug: "glucosa",
    name: "Glucosa",
    shortDescription:
      "Ingrediente alimentario para recetas, elaboraciones dulces y aplicaciones culinarias específicas.",
    description:
      "Glucosa orientada a recetas, elaboraciones dulces y usos culinarios donde la receta indique este ingrediente. La información técnica y nutricional debe validarse con el etiquetado final antes de publicarse como definitiva.",
    category: "Ingredientes alimentarios",
    tags: ["Ingrediente", "Dulces", "Uso culinario", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: ["Textura suave con efecto anticristalizante", "Ideal para repostería profesional", "Formato 1 kg de uso versátil"],
    mainImage: {
      src: "/images/products/glucosa-main.png",
      alt: "Bote de glucosa RAIAN 1 kg",
      label: "Glucosa 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/glucosa-main.png",
        alt: "Bote de glucosa RAIAN 1 kg",
        label: "Glucosa 1 kg",
        available: true,
        fit: "contain"
      },
      ...galleryFor("Glucosa").slice(0, 4)
    ],
    uses: [
      "Elaboraciones dulces.",
      "Recetas de repostería.",
      "Preparaciones culinarias específicas.",
      "Aplicaciones alimentarias indicadas por receta."
    ],
    howToUse: [
      "Preparar la cantidad indicada en la receta.",
      "Incorporar según el tipo de preparación.",
      "Mezclar hasta integrar correctamente.",
      "Cerrar bien el envase después de cada uso."
    ],
    technicalSheet: technicalSheetFor("Glucosa", "Ingrediente alimentario", pending),
    nutrition: nutritionPlaceholder,
    allergens: "Información de alérgenos pendiente de confirmar con el etiquetado final.",
    conservation: "Condiciones de conservación pendientes de confirmar con el etiquetado final.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["dextrosa", "harina-de-almendra", "gelatina-neutra-bovina"],
    recipeSlugs: [
      "caramelo-suave-y-cremoso-con-glucosa",
      "ganache-de-chocolate-negro-satinada-con-glucosa",
      "helado-cremoso-de-vainilla-con-glucosa-sin-heladera",
      "turron-blando-de-almendra-con-glucosa",
      "lemon-curd-sedoso-con-glucosa"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Glucosa 1 kg para repostería | RAIAN Foods",
    seoDescription:
      "Glucosa RAIAN en formato 1 kg. Perfecta para caramelos, ganaches, helados cremosos, turrón y elaboraciones de repostería que necesitan suavidad.",
    faqs: [
      {
        question: "¿Para qué sirve la glucosa en repostería?",
        answer:
          "Aporta suavidad y ayuda a evitar la cristalización del azúcar en caramelos, ganaches, helados, turrones y otras elaboraciones dulces."
      },
      {
        question: "¿Es lo mismo la glucosa que la dextrosa?",
        answer:
          "Están relacionadas, pero no se usan igual. En repostería la glucosa se aprecia sobre todo por su efecto anticristalizante y por la textura que aporta."
      },
      {
        question: "¿Cómo se usa la glucosa?",
        answer:
          "Según indique la receta: se integra en la mezcla durante la elaboración. Conviene cerrar bien el envase tras cada uso."
      }
    ]
  },
  {
    slug: "chocolate-a-la-taza",
    name: "Chocolate a la taza",
    shortDescription:
      "Preparado de chocolate para taza, ideal para bebidas calientes, batidos y elaboraciones de repostería con sabor intenso.",
    description:
      "Preparado de cacao en polvo para chocolate a la taza, pensado tanto para bebidas calientes tradicionales como para usarse en repostería. Formato 1 kg orientado a uso frecuente en casa o negocio.",
    category: "Cacao y chocolate",
    tags: ["Chocolate", "Bebida caliente", "Repostería", "Cacao", "1 kg"],
    dietFilters: ["Sin gluten"],
    highlights: ["Sabor intenso de cacao", "Cremoso y de fácil disolución", "Válido para bebida caliente y repostería"],
    mainImage: {
      src: "/images/products/chocolate-a-la-taza-main.png",
      alt: "Bote de chocolate a la taza RAIAN 1 kg",
      label: "Chocolate a la taza 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Chocolate a la taza"),
    uses: [
      "Bebida caliente de chocolate.",
      "Batidos fríos de chocolate.",
      "Base para mousse y postres.",
      "Aromatizar bizcochos y cremas.",
      "Fondue de chocolate."
    ],
    howToUse: [
      "Mezclar 30-40 g por 200 ml de leche caliente.",
      "Remover hasta disolver completamente.",
      "Ajustar cantidad al gusto.",
      "Para repostería, incorporar como polvo seco junto a los ingredientes secos."
    ],
    technicalSheet: technicalSheetFor("Chocolate a la taza", "Preparado de cacao en polvo", "Cacao en polvo, azúcar (pendiente de validar)"),
    nutrition: [
      { label: "Valor energético", value: "1599 kJ / 382 kcal" },
      { label: "Grasas", value: "11 g" },
      { label: "De las cuales saturadas", value: "6,5 g" },
      { label: "Hidratos de carbono", value: "62 g" },
      { label: "De los cuales azúcares", value: "52 g" },
      { label: "Fibra alimentaria", value: "4 g" },
      { label: "Proteínas", value: "5 g" },
      { label: "Sal", value: "0,3 g" }
    ],
    allergens: "Puede contener trazas de leche. Alérgenos pendientes de confirmar con el etiquetado final.",
    conservation: "Conservar en lugar fresco, seco y protegido de la luz. Cerrar bien tras cada uso.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["cacao-en-polvo-alcalino", "maltodextrina", "harina-de-almendra"],
    recipeSlugs: [
      "chocolate-caliente-clasico-a-la-taza",
      "batido-frio-de-chocolate-a-la-taza-con-hielo",
      "mousse-de-chocolate-a-la-taza-sin-huevo",
      "porridge-de-avena-con-chocolate-a-la-taza",
      "fondue-de-chocolate-a-la-taza-con-frutas-y-galletas",
      "smoothie-de-cacao-y-platano-con-proteina"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Chocolate a la taza 1 kg | RAIAN Foods",
    seoDescription:
      "Chocolate a la taza RAIAN en formato 1 kg. Cremoso para bebidas calientes, batidos y repostería: mousses, bizcochos y fondue de chocolate.",
    faqs: [
      {
        question: "¿Cómo se prepara el chocolate a la taza?",
        answer:
          "Mezcla unos 30-40 g por cada 200 ml de leche caliente y remueve hasta que se disuelva por completo. Ajusta la cantidad según lo espeso que lo prefieras."
      },
      {
        question: "¿Se puede usar en repostería?",
        answer:
          "Sí. Incorporado como polvo seco junto al resto de ingredientes secos sirve para mousses, bizcochos, cremas y fondue de chocolate."
      },
      {
        question: "¿Contiene alérgenos?",
        answer:
          "Puede contener trazas de leche. Confirma siempre los alérgenos con el etiquetado final del producto."
      }
    ]
  },
  {
    slug: "maltodextrina",
    name: "Maltodextrina",
    shortDescription:
      "Carbohidrato de absorción rápida para bebidas deportivas, geles energéticos y preparaciones de alto rendimiento.",
    description:
      "Maltodextrina en polvo de fácil disolución, orientada a deportistas y personas activas que necesitan aportar energía rápidamente antes, durante o después del ejercicio. También usada como agente de textura en preparaciones alimentarias.",
    category: "Deportes y energía",
    tags: ["Carbohidrato", "Deportes", "Energía", "Pre-entreno", "Post-entreno", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: ["Sin grasas", "Carbohidrato de absorción rápida", "Ideal antes, durante y después del entreno"],
    mainImage: {
      src: "/images/products/maltodextrina-main.png",
      alt: "Bote de maltodextrina RAIAN 1 kg",
      label: "Maltodextrina 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Maltodextrina"),
    uses: [
      "Bebidas de recuperación post-entreno.",
      "Geles energéticos caseros.",
      "Bebidas isotónicas.",
      "Preparaciones energéticas pre-ejercicio.",
      "Agente de textura en repostería."
    ],
    howToUse: [
      "Disolver la cantidad indicada en agua o bebida.",
      "Para uso deportivo: 30-60 g por hora de ejercicio intenso.",
      "Mezclar bien hasta disolución completa.",
      "Consumir según necesidades energéticas y actividad."
    ],
    technicalSheet: technicalSheetFor("Maltodextrina", "Carbohidrato en polvo (polisacárido)", "Maltodextrina"),
    nutrition: [
      { label: "Valor energético", value: "1590 kJ / 380 kcal" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "95 g" },
      { label: "De los cuales azúcares", value: "2 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0,1 g" },
      { label: "Sal", value: "0,05 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Pendiente de confirmar con etiquetado final.",
    conservation: "Conservar en lugar fresco y seco. Cerrar herméticamente tras cada uso.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["dextrosa", "glucosa", "caseina-pura-neutra"],
    recipeSlugs: [
      "bebida-de-recuperacion-post-entreno-con-maltodextrina",
      "gel-energetico-casero-de-citricos-con-maltodextrina",
      "batido-pre-entreno-de-avena-y-maltodextrina",
      "barritas-energeticas-de-avena-miel-y-maltodextrina",
      "bebida-isotonica-con-sales-minerales-y-maltodextrina"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Maltodextrina en polvo 1 kg | RAIAN Foods",
    seoDescription:
      "Maltodextrina RAIAN en polvo, 1 kg. Carbohidrato de absorción rápida para bebidas de recuperación, geles energéticos e isotónicos caseros.",
    faqs: [
      {
        question: "¿Qué es la maltodextrina?",
        answer:
          "Es un carbohidrato (un polisacárido) de fácil disolución y absorción rápida, muy usado para aportar energía en el contexto deportivo y como agente de textura."
      },
      {
        question: "¿Cómo se toma la maltodextrina para el deporte?",
        answer:
          "Una pauta habitual es 30-60 g por hora de ejercicio intenso, disuelta en agua o bebida. Ajusta la cantidad a tus necesidades y a tu actividad."
      },
      {
        question: "¿La maltodextrina es dulce?",
        answer:
          "Apenas. Tiene un sabor muy poco dulce; se utiliza sobre todo por su aporte energético y por su efecto sobre la textura de las preparaciones."
      }
    ]
  },
  {
    slug: "cacao-en-polvo-alcalino",
    name: "Cacao premium alcalinizado 22-24%",
    shortDescription:
      "Cacao alcalinizado con 22-24% de materia grasa: el de mayor contenido en manteca de cacao de la gama RAIAN. Color muy intenso, sabor redondo y pleno cuerpo para repostería y bebidas.",
    description:
      "Cacao en polvo 100% puro con un contenido en materia grasa de 22-24%, alcalinizado mediante el proceso holandés. La alcalinización eleva el pH del cacao con carbonato potásico, suavizando la acidez natural, intensificando el color oscuro y mejorando la solubilidad. A mayor porcentaje de materia grasa (manteca de cacao), más cuerpo tiene la mezcla, más color aporta y más sabor profundo y redondo. Este formato 22-24% es el indicado para brownies, coulants, fondants y bebidas de cacao con mucho cuerpo. Sin azúcar añadido, apto para veganos.",
    category: "Cacao y chocolate",
    tags: ["100% cacao", "Alcalinizado", "22-24% materia grasa", "Sin azúcar", "Vegano", "Origen español", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: ["Alcalinizado — color oscuro y sabor suave", "22-24% materia grasa — mayor cuerpo", "Sin azúcar añadido · Vegano"],
    mainImage: {
      src: "/images/products/cacao-en-polvo-alcalino-main.png",
      alt: "Bote de cacao premium alcalinizado RAIAN 22-24% 1 kg",
      label: "Cacao premium alcalinizado 22-24% — 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cacao premium alcalinizado 22-24%"),
    uses: [
      "Brownies y bizcochos con color y sabor intenso.",
      "Bebidas calientes de cacao.",
      "Rellenos y cremas de chocolate.",
      "Coulants y fondants.",
      "Glasas y coberturas oscuras."
    ],
    howToUse: [
      "Para bebidas: 10-15 g por 200 ml de leche.",
      "Para repostería: sustituir 20-25% del peso de harina.",
      "Tamizar antes de mezclar para evitar grumos.",
      "Ajustar cantidad según la intensidad deseada."
    ],
    technicalSheet: cacaoAlkalineTechnicalSheet,
    nutrition: nutritionPlaceholder,
    allergens:
      "Sin alérgenos de declaración obligatoria. Puede contener trazas de frutos de cáscara, leche y gluten. Pendiente de confirmar con la ficha técnica final.",
    conservation:
      "Conservar en lugar limpio, seco y bien ventilado, protegido de la luz y de olores fuertes. Condiciones óptimas: 15-20 °C y humedad relativa inferior al 50%. Mantener el envase bien cerrado tras cada uso.",
    amazonUrl: "https://www.amazon.es/dp/B0H3HYPQ53",
    amazonAsin: "B0H3HYPQ53",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H3HYPQ53",
    relatedSlugs: ["chocolate-a-la-taza", "harina-de-almendra", "lecitina-de-soja"],
    recipeSlugs: [
      "brownie-humedo-de-cacao-alcalino-raian",
      "coulant-de-chocolate-con-cacao-alcalino",
      "bizcocho-de-cacao-sin-horno",
      "galletas-de-avena-y-cacao-alcalino",
      "crema-de-cacao-casera-tipo-avellana",
      "smoothie-de-cacao-alcalino-y-frutos-rojos",
      "batido-proteico-de-cacao-y-caseina-raian",
      "pudding-de-chia-y-cacao-alcalino",
      "bowl-de-avena-con-cacao-y-platano",
      "brownie-proteico-de-cacao-raian",
      "barritas-energeticas-de-cacao-y-datil-raian",
      "mousse-de-cacao-proteico-raian",
      "porridge-de-cacao-y-avena-raian",
      "batido-post-entrenamiento-cacao-maltodextrina-raian",
      "tortitas-de-cacao-y-avena-fitness",
      "gelatina-de-cacao-con-proteina-raian",
      "overnight-oats-de-cacao-raian",
      "mugcake-de-cacao-fitness-raian",
      "bowl-post-workout-cacao-dextrosa-raian",
      "energy-balls-de-cacao-y-gelatina-raian",
      "granola-de-cacao-sin-azucar-raian",
      "helado-proteico-de-cacao-raian",
      "pancakes-de-cacao-y-caseina-raian",
      "tarta-fria-de-cacao-y-queso-fitness-raian",
      "batido-de-cacao-e-inulina-raian",
      "tarta-de-chocolate-facil-cacao-alcalino-raian",
      "magdalenas-de-cacao-esponjosas-raian",
      "waffles-de-cacao-y-miel-raian",
      "crepes-de-cacao-para-ninos-raian",
      "chocolate-a-la-taza-espeso-cacao-raian",
      "cupcakes-de-cacao-con-buttercream-raian",
      "bizcocho-de-yogur-y-cacao-alcalino-raian",
      "milkshake-de-chocolate-casero-raian",
      "muffins-de-cacao-y-platano-raian",
      "bizcocho-marmolado-cacao-vainilla-raian",
      "tarta-helada-de-cacao-raian",
      "rosquillas-de-cacao-al-horno-raian",
      "arroz-con-leche-de-cacao-raian",
      "tarta-de-cacao-y-naranja-raian",
      "napolitana-de-cacao-casera-raian",
      "tortitas-americanas-de-cacao-raian",
      "postre-de-cacao-y-leche-condensada-raian",
      "mousse-de-chocolate-clasica-cacao-raian",
      "trufas-de-cacao-alcalino-raian",
      "fondue-de-chocolate-casera-cacao-raian",
      "helado-de-cacao-sin-maquina-raian",
      "tiramisu-de-cacao-alcalino-raian",
      "panna-cotta-de-cacao-alcalino-raian",
      "tarta-de-queso-y-cacao-alcalino-raian",
      "brigadeiros-de-cacao-alcalino-raian",
      "rocas-de-chocolate-y-frutos-secos-cacao-raian",
      "salsa-de-cacao-raian-para-postres",
      "bocaditos-de-cacao-y-coco-raian",
      "bizcocho-de-cacao-y-remolacha-raian",
      "muesli-de-cacao-tostado-raian",
      "natillas-de-cacao-alcalino-raian",
      "hot-chocolate-artesanal-cacao-raian",
      "tarta-sacher-cacao-alcalino-raian",
      "ganache-de-cacao-alcalino-raian",
      "crema-catalana-de-cacao-alcalino-raian",
      "semifreddo-de-cacao-y-avellana-raian",
      "financier-de-cacao-alcalino-raian",
      "tarta-de-mousse-de-chocolate-negro-raian",
      "eclair-de-chocolate-cacao-raian",
      "creme-brulee-de-cacao-raian",
      "parfait-de-cacao-y-avellana-raian",
      "tarta-de-chocolate-y-frambuesa-raian",
      "pralines-de-cacao-alcalino-raian",
      "bomba-helada-de-cacao-y-gelatina-raian",
      "entremet-de-cacao-y-pistacho-raian",
      "tarta-de-cacao-y-caramelo-salado-raian",
      "macaron-de-cacao-alcalino-raian",
      "opera-de-cacao-alcalino-raian",
      "tarta-de-chocolate-belga-cacao-raian",
      "flan-de-cacao-y-gelatina-raian",
      "tarta-de-ricotta-y-cacao-fitness-raian",
      "bizcocho-de-cacao-y-calabacin-raian",
      "porridge-de-avena-cacao-y-naranja-raian",
      "cobertura-de-cacao-raian-para-tartas",
      "bizcocho-de-cacao-rapido-en-sarten-raian",
      "dome-de-cacao-y-frambuesa-raian",
      "tronco-de-navidad-de-cacao-raian",
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cacao premium alcalinizado 22-24% 1 kg | RAIAN Foods",
    seoDescription:
      "Cacao premium alcalinizado RAIAN 22-24% materia grasa: 100% cacao, sin azúcar, vegano, 1 kg. Mayor contenido en manteca de cacao para repostería y bebidas con más cuerpo.",
    faqs: [
      {
        question: "¿Qué significa que el cacao es alcalinizado?",
        answer:
          "El cacao en polvo natural tiene acidez propia del grano de cacao. La alcalinización (proceso holandés) añade carbonato potásico para elevar el pH, lo que neutraliza esa acidez, oscurece el color y suaviza el sabor. El resultado es un cacao de color más intenso, sabor más redondo y que se disuelve mejor. La contrapartida es que al estar alcalinizado, ya no reacciona con el bicarbonato sódico: si tu receta esponja por la reacción cacao ácido + bicarbonato, necesitas cacao natural, no alcalinizado."
      },
      {
        question: "¿Qué aporta el 22-24% de materia grasa frente al 10-12%?",
        answer:
          "La materia grasa del cacao es la manteca de cacao que permanece en el polvo tras el prensado. A mayor porcentaje: más cuerpo en la mezcla, color más intenso y sabor más profundo y untuoso. El 22-24% es el indicado para brownies, coulants, fondants y bebidas de chocolate con cuerpo. El 10-12% es más ligero, se disuelve más fácil y aporta menos calorías — mejor para helados, bebidas o preparaciones donde se busca un cacao con menos grasa."
      },
      {
        question: "¿Cuándo usar alcalinizado 22-24% y cuándo los otros cacaos?",
        answer:
          "Alcalinizado 22-24%: brownies, coulants, fondants, cremas de chocolate y bebidas con mucho cuerpo. Alcalinizado 10-12%: bebidas, helados, mezclas en polvo y preparaciones ligeras donde se busca cacao oscuro con menos grasa. Natural 10-12%: recetas que esponjan con bicarbonato (el ácido del cacao reactiva el bicarbonato), o cuando se busca un sabor más fresco y afrutado."
      },
      {
        question: "¿Lleva azúcar?",
        answer:
          "No. Es 100% cacao, sin azúcar añadido. Su único aditivo es el carbonato potásico, que es el regulador de acidez usado para la alcalinización. Apto para veganos."
      }
    ]
  },
  {
    slug: "cacao-en-polvo-alcalino-10-12",
    name: "Cacao en polvo alcalinizado 10/12%",
    shortDescription:
      "Cacao alcalinizado con 10-12% de materia grasa: color oscuro y sabor suave con menos grasa. Ideal para bebidas, helados y repostería ligera.",
    description:
      "Cacao en polvo alcalinizado 10-12% de materia grasa, tratado mediante el proceso holandés. La alcalinización eleva el pH del cacao con carbonato potásico, neutralizando la acidez natural, intensificando el color oscuro y mejorando la solubilidad. Al tener menos manteca de cacao que el formato 22-24%, se disuelve con mayor facilidad y aporta menos grasa, manteniendo el color oscuro y el sabor suave y redondo del cacao alcalinizado. 100% cacao, sin azúcar añadido, apto para veganos. Ideal para bebidas, helados, mezclas en polvo y repostería donde se busca cacao alcalinizado con menor aporte graso.",
    category: "Cacao y chocolate",
    tags: ["100% cacao", "Alcalinizado", "10-12% materia grasa", "Sin azúcar", "Vegano", "Bajo en grasa", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: ["Alcalinizado — color oscuro y sabor suave", "10-12% materia grasa — más ligero", "Sin azúcar añadido · Vegano"],
    mainImage: {
      src: "/images/products/cacao-en-polvo-alcalino-10-12-main.svg",
      alt: "Cacao en polvo alcalinizado 10/12% RAIAN 1 kg",
      label: "Cacao alcalinizado 10/12% — 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cacao en polvo alcalinizado 10/12%"),
    uses: [
      "Bebidas calientes de cacao.",
      "Helados y sorbetes de chocolate.",
      "Mezclas y preparados en polvo.",
      "Repostería con bajo contenido graso.",
      "Glasas y coberturas ligeras."
    ],
    howToUse: [
      "Para bebidas: 10-15 g por 200 ml de leche.",
      "Para repostería: sustituir 20-25% del peso de harina.",
      "Tamizar antes de mezclar para evitar grumos.",
      "Ajustar cantidad según la intensidad deseada."
    ],
    technicalSheet: [
      { label: "Nombre del producto", value: "Cacao en polvo alcalinizado 10/12%" },
      { label: "Origen / tipo", value: "Cacao en polvo alcalinizado (proceso holandés). Denominación según Directiva 2000/36/CE: cacao en polvo." },
      { label: "Ingredientes", value: "Cacao en polvo alcalinizado, regulador de acidez: carbonato potásico." },
      { label: "Aptitud", value: "100% cacao · Sin azúcar · Vegano" },
      { label: "Contenido en materia grasa", value: "10 - 12%" },
      { label: "Formato", value: "1 kg" },
      { label: "Peso neto", value: "1 kg" },
      { label: "País de origen", value: "España" },
      { label: "Uso previsto", value: "Uso alimentario y repostería" },
      { label: "EAN", value: pending },
      { label: "ASIN de Amazon", value: "B0H4HFYT3C" },
      { label: "Enlace Amazon", value: "https://www.amazon.es/dp/B0H4HFYT3C" }
    ],
    nutrition: nutritionPlaceholder,
    allergens:
      "Sin alérgenos de declaración obligatoria. Puede contener trazas de frutos de cáscara, leche y gluten. Pendiente de confirmar con la ficha técnica final.",
    conservation:
      "Conservar en lugar limpio, seco y bien ventilado, protegido de la luz y de olores fuertes. Mantener el envase bien cerrado tras cada uso.",
    amazonUrl: "https://www.amazon.es/dp/B0H4HFYT3C",
    amazonAsin: "B0H4HFYT3C",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H4HFYT3C",
    relatedSlugs: ["cacao-en-polvo-alcalino", "cacao-natural-10-12", "chocolate-a-la-taza"],
    recipeSlugs: [
      "brownie-humedo-de-cacao-alcalino-raian",
      "coulant-de-chocolate-con-cacao-alcalino",
      "bizcocho-de-cacao-sin-horno",
      "galletas-de-avena-y-cacao-alcalino",
      "crema-de-cacao-casera-tipo-avellana",
      "smoothie-de-cacao-alcalino-y-frutos-rojos",
      "batido-proteico-de-cacao-y-caseina-raian",
      "pudding-de-chia-y-cacao-alcalino",
      "bowl-de-avena-con-cacao-y-platano",
      "brownie-proteico-de-cacao-raian",
      "barritas-energeticas-de-cacao-y-datil-raian",
      "mousse-de-cacao-proteico-raian",
      "porridge-de-cacao-y-avena-raian",
      "batido-post-entrenamiento-cacao-maltodextrina-raian",
      "tortitas-de-cacao-y-avena-fitness",
      "gelatina-de-cacao-con-proteina-raian",
      "overnight-oats-de-cacao-raian",
      "mugcake-de-cacao-fitness-raian",
      "bowl-post-workout-cacao-dextrosa-raian",
      "energy-balls-de-cacao-y-gelatina-raian",
      "granola-de-cacao-sin-azucar-raian",
      "helado-proteico-de-cacao-raian",
      "pancakes-de-cacao-y-caseina-raian",
      "tarta-fria-de-cacao-y-queso-fitness-raian",
      "batido-de-cacao-e-inulina-raian",
      "tarta-de-chocolate-facil-cacao-alcalino-raian",
      "magdalenas-de-cacao-esponjosas-raian",
      "waffles-de-cacao-y-miel-raian",
      "crepes-de-cacao-para-ninos-raian",
      "chocolate-a-la-taza-espeso-cacao-raian",
      "cupcakes-de-cacao-con-buttercream-raian",
      "bizcocho-de-yogur-y-cacao-alcalino-raian",
      "milkshake-de-chocolate-casero-raian",
      "muffins-de-cacao-y-platano-raian",
      "bizcocho-marmolado-cacao-vainilla-raian",
      "tarta-helada-de-cacao-raian",
      "rosquillas-de-cacao-al-horno-raian",
      "arroz-con-leche-de-cacao-raian",
      "tarta-de-cacao-y-naranja-raian",
      "napolitana-de-cacao-casera-raian",
      "tortitas-americanas-de-cacao-raian",
      "postre-de-cacao-y-leche-condensada-raian",
      "mousse-de-chocolate-clasica-cacao-raian",
      "trufas-de-cacao-alcalino-raian",
      "fondue-de-chocolate-casera-cacao-raian",
      "helado-de-cacao-sin-maquina-raian",
      "tiramisu-de-cacao-alcalino-raian",
      "panna-cotta-de-cacao-alcalino-raian",
      "tarta-de-queso-y-cacao-alcalino-raian",
      "brigadeiros-de-cacao-alcalino-raian",
      "rocas-de-chocolate-y-frutos-secos-cacao-raian",
      "salsa-de-cacao-raian-para-postres",
      "bocaditos-de-cacao-y-coco-raian",
      "bizcocho-de-cacao-y-remolacha-raian",
      "muesli-de-cacao-tostado-raian",
      "natillas-de-cacao-alcalino-raian",
      "hot-chocolate-artesanal-cacao-raian",
      "tarta-sacher-cacao-alcalino-raian",
      "ganache-de-cacao-alcalino-raian",
      "crema-catalana-de-cacao-alcalino-raian",
      "semifreddo-de-cacao-y-avellana-raian",
      "financier-de-cacao-alcalino-raian",
      "tarta-de-mousse-de-chocolate-negro-raian",
      "eclair-de-chocolate-cacao-raian",
      "creme-brulee-de-cacao-raian",
      "parfait-de-cacao-y-avellana-raian",
      "tarta-de-chocolate-y-frambuesa-raian",
      "pralines-de-cacao-alcalino-raian",
      "bomba-helada-de-cacao-y-gelatina-raian",
      "entremet-de-cacao-y-pistacho-raian",
      "tarta-de-cacao-y-caramelo-salado-raian",
      "macaron-de-cacao-alcalino-raian",
      "opera-de-cacao-alcalino-raian",
      "tarta-de-chocolate-belga-cacao-raian",
      "flan-de-cacao-y-gelatina-raian",
      "tarta-de-ricotta-y-cacao-fitness-raian",
      "bizcocho-de-cacao-y-calabacin-raian",
      "porridge-de-avena-cacao-y-naranja-raian",
      "cobertura-de-cacao-raian-para-tartas",
      "bizcocho-de-cacao-rapido-en-sarten-raian",
      "dome-de-cacao-y-frambuesa-raian",
      "tronco-de-navidad-de-cacao-raian",
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cacao en polvo alcalinizado 10/12% 1 kg | RAIAN Foods",
    seoDescription:
      "Cacao alcalinizado 10-12% materia grasa RAIAN: 100% cacao, sin azúcar, vegano, 1 kg. Menos grasa y más fácil de disolver para bebidas, helados y repostería ligera.",
    faqs: [
      {
        question: "¿Qué significa que el cacao es alcalinizado?",
        answer:
          "El cacao natural tiene acidez propia del grano. La alcalinización (proceso holandés) añade carbonato potásico para elevar el pH, neutralizando esa acidez, oscureciendo el color y suavizando el sabor. El resultado es un cacao de color más intenso y sabor más redondo que se disuelve mejor. La contrapartida: ya no reacciona con el bicarbonato sódico, por lo que en recetas que esponjan por esa reacción conviene usar cacao natural."
      },
      {
        question: "¿Qué diferencia hay entre el 10-12% y el 22-24% de materia grasa?",
        answer:
          "La materia grasa es la manteca de cacao que permanece en el polvo. El 10-12% tiene menos grasa: se disuelve más fácil, es más ligero calóricamente y conviene para bebidas, helados y mezclas. El 22-24% tiene más cuerpo, color más intenso y sabor más profundo — mejor para brownies, coulants y fondants donde se busca textura densa y color oscuro."
      },
      {
        question: "¿Cuándo usar el cacao alcalinizado 10-12% frente a los otros?",
        answer:
          "Este formato es el equilibrio entre color alcalinizado (oscuro, suave) y bajo aporte graso. Ideal para bebidas calientes o frías, helados, mousses y cualquier preparación donde se quiera cacao de color oscuro sin añadir demasiada grasa. Para más cuerpo: alcalinizado 22-24%. Para recetas con bicarbonato o sabor más afrutado: natural 10-12%."
      },
      {
        question: "¿Lleva azúcar?",
        answer:
          "No. Es 100% cacao, sin azúcar añadido. Su único aditivo es el carbonato potásico, el regulador de acidez de la alcalinización. Apto para veganos."
      }
    ]
  },
  {
    slug: "cacao-natural-10-12",
    name: "Cacao en polvo natural 10/12%",
    shortDescription:
      "Cacao natural (sin alcalinizar) con 10-12% de materia grasa: sabor afrutado y acidez propia del cacao. Reactivo con bicarbonato para bizcochos que esponjan de forma natural.",
    description:
      "Cacao en polvo natural, sin pasar por el proceso de alcalinización, con un contenido en materia grasa de 10-12%. Al no estar alcalinizado, conserva su acidez natural (pH bajo), su color más claro y un perfil de sabor más afrutado y vivo. Esta acidez es clave en recetas que usan bicarbonato sódico como impulsor: el ácido del cacao reacciona con el bicarbonato generando gas y esponjando la masa de forma natural. 100% cacao, sin azúcar añadido, apto para veganos. Ideal cuando se busca un sabor más fresco o cuando la receta requiere que el cacao reaccione con el bicarbonato. No recomendado como sustituto directo del alcalinizado en recetas que dependen del color oscuro o del sabor suave.",
    category: "Cacao y chocolate",
    tags: ["100% cacao", "Natural", "Sin alcalinizar", "10-12% materia grasa", "Sin azúcar", "Vegano", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: ["Natural — sin alcalinizar, sabor afrutado", "Reactivo con bicarbonato para bizcochos", "Sin azúcar añadido · Vegano"],
    mainImage: {
      src: "/images/products/cacao-natural-10-12-main.svg",
      alt: "Cacao en polvo natural 10/12% RAIAN 1 kg",
      label: "Cacao natural 10/12% — 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cacao en polvo natural 10/12%"),
    uses: [
      "Bizcochos que esponjan con bicarbonato.",
      "Bebidas de cacao con sabor más fresco.",
      "Mousses y cremas con perfil afrutado.",
      "Repostería sin proceso holandés.",
      "Elaboraciones donde la acidez natural aporta matiz."
    ],
    howToUse: [
      "Para bebidas: 10-15 g por 200 ml de leche.",
      "Para repostería: sustituir 20-25% del peso de harina.",
      "Tamizar antes de mezclar para evitar grumos.",
      "Combinar con bicarbonato si la receta lo requiere."
    ],
    technicalSheet: [
      { label: "Nombre del producto", value: "Cacao en polvo natural 10/12%" },
      { label: "Origen / tipo", value: "Cacao en polvo natural (sin alcalinizar). Denominación según Directiva 2000/36/CE: cacao en polvo." },
      { label: "Ingredientes", value: "Cacao en polvo." },
      { label: "Aptitud", value: "100% cacao · Sin azúcar · Vegano" },
      { label: "Contenido en materia grasa", value: "10 - 12%" },
      { label: "Formato", value: "1 kg" },
      { label: "Peso neto", value: "1 kg" },
      { label: "País de origen", value: "España" },
      { label: "Uso previsto", value: "Uso alimentario y repostería" },
      { label: "EAN", value: pending },
      { label: "ASIN de Amazon", value: "B0H4NWTTSN" },
      { label: "Enlace Amazon", value: "https://www.amazon.es/dp/B0H4NWTTSN" }
    ],
    nutrition: nutritionPlaceholder,
    allergens:
      "Sin alérgenos de declaración obligatoria. Puede contener trazas de frutos de cáscara, leche y gluten. Pendiente de confirmar con la ficha técnica final.",
    conservation:
      "Conservar en lugar limpio, seco y bien ventilado, protegido de la luz y de olores fuertes. Mantener el envase bien cerrado tras cada uso.",
    amazonUrl: "https://www.amazon.es/dp/B0H4NWTTSN",
    amazonAsin: "B0H4NWTTSN",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H4NWTTSN",
    relatedSlugs: ["cacao-en-polvo-alcalino", "cacao-en-polvo-alcalino-10-12", "chocolate-a-la-taza"],
    recipeSlugs: [
      "brownie-humedo-de-cacao-alcalino-raian",
      "coulant-de-chocolate-con-cacao-alcalino",
      "bizcocho-de-cacao-sin-horno",
      "galletas-de-avena-y-cacao-alcalino",
      "crema-de-cacao-casera-tipo-avellana",
      "smoothie-de-cacao-alcalino-y-frutos-rojos",
      "batido-proteico-de-cacao-y-caseina-raian",
      "pudding-de-chia-y-cacao-alcalino",
      "bowl-de-avena-con-cacao-y-platano",
      "brownie-proteico-de-cacao-raian",
      "barritas-energeticas-de-cacao-y-datil-raian",
      "mousse-de-cacao-proteico-raian",
      "porridge-de-cacao-y-avena-raian",
      "batido-post-entrenamiento-cacao-maltodextrina-raian",
      "tortitas-de-cacao-y-avena-fitness",
      "gelatina-de-cacao-con-proteina-raian",
      "overnight-oats-de-cacao-raian",
      "mugcake-de-cacao-fitness-raian",
      "bowl-post-workout-cacao-dextrosa-raian",
      "energy-balls-de-cacao-y-gelatina-raian",
      "granola-de-cacao-sin-azucar-raian",
      "helado-proteico-de-cacao-raian",
      "pancakes-de-cacao-y-caseina-raian",
      "tarta-fria-de-cacao-y-queso-fitness-raian",
      "batido-de-cacao-e-inulina-raian",
      "tarta-de-chocolate-facil-cacao-alcalino-raian",
      "magdalenas-de-cacao-esponjosas-raian",
      "waffles-de-cacao-y-miel-raian",
      "crepes-de-cacao-para-ninos-raian",
      "chocolate-a-la-taza-espeso-cacao-raian",
      "cupcakes-de-cacao-con-buttercream-raian",
      "bizcocho-de-yogur-y-cacao-alcalino-raian",
      "milkshake-de-chocolate-casero-raian",
      "muffins-de-cacao-y-platano-raian",
      "bizcocho-marmolado-cacao-vainilla-raian",
      "tarta-helada-de-cacao-raian",
      "rosquillas-de-cacao-al-horno-raian",
      "arroz-con-leche-de-cacao-raian",
      "tarta-de-cacao-y-naranja-raian",
      "napolitana-de-cacao-casera-raian",
      "tortitas-americanas-de-cacao-raian",
      "postre-de-cacao-y-leche-condensada-raian",
      "mousse-de-chocolate-clasica-cacao-raian",
      "trufas-de-cacao-alcalino-raian",
      "fondue-de-chocolate-casera-cacao-raian",
      "helado-de-cacao-sin-maquina-raian",
      "tiramisu-de-cacao-alcalino-raian",
      "panna-cotta-de-cacao-alcalino-raian",
      "tarta-de-queso-y-cacao-alcalino-raian",
      "brigadeiros-de-cacao-alcalino-raian",
      "rocas-de-chocolate-y-frutos-secos-cacao-raian",
      "salsa-de-cacao-raian-para-postres",
      "bocaditos-de-cacao-y-coco-raian",
      "bizcocho-de-cacao-y-remolacha-raian",
      "muesli-de-cacao-tostado-raian",
      "natillas-de-cacao-alcalino-raian",
      "hot-chocolate-artesanal-cacao-raian",
      "tarta-sacher-cacao-alcalino-raian",
      "ganache-de-cacao-alcalino-raian",
      "crema-catalana-de-cacao-alcalino-raian",
      "semifreddo-de-cacao-y-avellana-raian",
      "financier-de-cacao-alcalino-raian",
      "tarta-de-mousse-de-chocolate-negro-raian",
      "eclair-de-chocolate-cacao-raian",
      "creme-brulee-de-cacao-raian",
      "parfait-de-cacao-y-avellana-raian",
      "tarta-de-chocolate-y-frambuesa-raian",
      "pralines-de-cacao-alcalino-raian",
      "bomba-helada-de-cacao-y-gelatina-raian",
      "entremet-de-cacao-y-pistacho-raian",
      "tarta-de-cacao-y-caramelo-salado-raian",
      "macaron-de-cacao-alcalino-raian",
      "opera-de-cacao-alcalino-raian",
      "tarta-de-chocolate-belga-cacao-raian",
      "flan-de-cacao-y-gelatina-raian",
      "tarta-de-ricotta-y-cacao-fitness-raian",
      "bizcocho-de-cacao-y-calabacin-raian",
      "porridge-de-avena-cacao-y-naranja-raian",
      "cobertura-de-cacao-raian-para-tartas",
      "bizcocho-de-cacao-rapido-en-sarten-raian",
      "dome-de-cacao-y-frambuesa-raian",
      "tronco-de-navidad-de-cacao-raian",
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cacao en polvo natural 10/12% 1 kg | RAIAN Foods",
    seoDescription:
      "Cacao natural sin alcalinizar 10-12% materia grasa RAIAN: 100% cacao, sin azúcar, vegano, 1 kg. Sabor afrutado y ácido natural. Reactivo con bicarbonato para bizcochos.",
    faqs: [
      {
        question: "¿Qué diferencia hay entre cacao natural y alcalinizado?",
        answer:
          "El cacao natural conserva la acidez propia del grano: color más claro, sabor más afrutado y vivo. El alcalinizado ha pasado por el proceso holandés (se añade carbonato potásico para elevar el pH): color más oscuro, sabor más suave y mejor solubilidad. Ambos son 100% cacao sin azúcar, pero su comportamiento en recetas es diferente."
      },
      {
        question: "¿Por qué usar cacao natural con bicarbonato y no con levadura química?",
        answer:
          "El bicarbonato sódico necesita un ácido para activarse y generar gas. El cacao natural lo proporciona: la reacción ácido-base esponja la masa de forma eficaz. El cacao alcalinizado tiene pH neutro o ligeramente básico y no activa el bicarbonato, por lo que en esas recetas se usa levadura química (que ya incorpora su propio ácido). Si cambias cacao natural por alcalinizado en una receta con bicarbonato, el resultado puede salir denso y sin subir bien."
      },
      {
        question: "¿Cuándo conviene el cacao natural y cuándo el alcalinizado?",
        answer:
          "Natural: recetas que esponjan con bicarbonato, elaboraciones donde se quiere sabor afrutado o más fresco, y cuando el color claro no es un problema. Alcalinizado 10-12%: bebidas, helados y preparaciones ligeras donde se quiere color oscuro y sabor suave. Alcalinizado 22-24%: brownies, coulants y fondants donde se busca el mayor color, cuerpo y sabor profundo."
      },
      {
        question: "¿Lleva azúcar o aditivos?",
        answer:
          "No. Es 100% cacao puro, sin azúcar añadido y sin reguladores de acidez ni ningún otro aditivo. Apto para veganos."
      }
    ]
  },
  {
    slug: "caseina-pura-neutra",
    name: "Caseína pura neutra",
    shortDescription:
      "Proteína de caseína micelar neutra de digestión lenta, ideal para tomas nocturnas y batidos de saciedad prolongada.",
    description:
      "Caseína micelar pura en formato neutro sin aromas ni edulcorantes añadidos. Proteína de digestión lenta que libera aminoácidos de forma gradual durante horas, pensada para tomas antes de dormir o períodos prolongados sin ingesta.",
    category: "Proteínas",
    tags: ["Proteína", "Caseína", "Digestión lenta", "Nocturna", "Sin aroma", "1 kg"],
    dietFilters: ["Sin gluten", "Alto en proteína"],
    highlights: ["Alto contenido en proteína (82 g/100 g)", "Bajo en grasa", "Digestión lenta, ideal para la noche"],
    mainImage: {
      src: "/images/products/caseina-pura-neutra-main.png",
      alt: "Bote de caseína pura neutra RAIAN 1 kg",
      label: "Caseína pura neutra 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Caseína pura neutra"),
    uses: [
      "Batido proteico antes de dormir.",
      "Puddings proteicos de textura espesa.",
      "Mousse de proteína.",
      "Pancakes con alto contenido proteico.",
      "Aporte proteico entre comidas."
    ],
    howToUse: [
      "Medir 25-30 g (aproximadamente 1 cazo).",
      "Mezclar con 200-250 ml de leche o bebida vegetal.",
      "Agitar o batir hasta obtener textura homogénea.",
      "Para puddings: mezclar con menos líquido (80-100 ml) y refrigerar 30 min."
    ],
    technicalSheet: technicalSheetFor("Caseína pura neutra", "Caseína micelar en polvo", "Caseína micelar (leche)"),
    nutrition: [
      { label: "Valor energético", value: "1548 kJ / 370 kcal" },
      { label: "Grasas", value: "1,5 g" },
      { label: "De las cuales saturadas", value: "0,9 g" },
      { label: "Hidratos de carbono", value: "5 g" },
      { label: "De los cuales azúcares", value: "2 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "82 g" },
      { label: "Sal", value: "1,2 g" }
    ],
    allergens: "Contiene leche. Puede contener trazas de soja. Pendiente de confirmar con etiquetado final.",
    conservation: "Conservar en lugar fresco y seco. Cerrar herméticamente tras cada uso.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["maltodextrina", "inulina-de-agave", "harina-de-almendra"],
    recipeSlugs: [
      "pudding-nocturno-de-caseina-con-cacao-y-platano",
      "mousse-espesa-de-caseina-con-vainilla-y-frutos-rojos",
      "pancakes-de-caseina-con-arandanos-y-miel",
      "batido-espeso-de-caseina-con-fresa-y-leche",
      "helado-proteico-de-caseina-con-vainilla-y-canela"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Caseína pura neutra micelar 1 kg | RAIAN Foods",
    seoDescription:
      "Caseína micelar pura neutra RAIAN, 1 kg, sin aromas ni edulcorantes. Proteína de digestión lenta ideal para la toma nocturna y batidos de saciedad.",
    faqs: [
      {
        question: "¿Qué es la caseína micelar?",
        answer:
          "Es una proteína de la leche de digestión lenta que libera aminoácidos de forma gradual durante varias horas, a diferencia de las proteínas de absorción rápida."
      },
      {
        question: "¿Cuándo se suele tomar la caseína?",
        answer:
          "Habitualmente antes de dormir o en periodos largos sin ingesta, por su liberación prolongada. Ajusta su uso a tus objetivos y a tu dieta."
      },
      {
        question: "¿Contiene alérgenos?",
        answer:
          "Contiene leche y puede contener trazas de soja. Revisa siempre el etiquetado final para confirmarlo."
      }
    ]
  },
  {
    slug: "inulina-de-agave",
    name: "Inulina de agave",
    shortDescription:
      "Fibra prebiótica natural extraída del agave, levemente dulce, para enriquecer batidos, yogures y preparaciones sin alterar el sabor.",
    description:
      "Inulina extraída del agave en polvo fino de fácil disolución. Fibra prebiótica soluble que alimenta la flora intestinal beneficiosa. Aporta una dulzura muy ligera sin calorías significativas. Se mezcla con facilidad en frío o templado.",
    category: "Fibra y prebióticos",
    tags: ["Fibra", "Prebiótico", "Inulina", "Agave", "Sin azúcar", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: ["Altísimo contenido en fibra prebiótica (85 g/100 g)", "Muy bajo en azúcares", "100% natural, extraída del agave"],
    mainImage: {
      src: "/images/products/inulina-de-agave-main.png",
      alt: "Bote de inulina de agave RAIAN 1 kg",
      label: "Inulina de agave 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Inulina de agave"),
    uses: [
      "Enriquecer batidos y smoothies con fibra.",
      "Mezclar en yogur o kéfir.",
      "Sustituto parcial de azúcar en recetas.",
      "Preparaciones prebióticas.",
      "Bebidas funcionales."
    ],
    howToUse: [
      "Empezar con 5 g/día para que el organismo se adapte.",
      "Aumentar progresivamente hasta 10 g/día.",
      "Disolver en líquido frío o a temperatura ambiente.",
      "No calentar por encima de 130°C para mantener propiedades."
    ],
    technicalSheet: technicalSheetFor("Inulina de agave", "Fructooligosacárido (FOS) extraído de agave", "Inulina de agave"),
    nutrition: [
      { label: "Valor energético", value: "628 kJ / 150 kcal" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "90 g" },
      { label: "De los cuales azúcares", value: "5 g" },
      { label: "Fibra alimentaria", value: "85 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sal", value: "0,05 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Pendiente de confirmar con etiquetado final.",
    conservation: "Conservar en lugar fresco y seco, alejado de la humedad.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["caseina-pura-neutra", "maltodextrina", "cacao-en-polvo-alcalino"],
    recipeSlugs: [
      "yogur-casero-enriquecido-con-inulina-de-agave-y-frutas-del-bosque",
      "batido-verde-con-inulina-de-agave-espinacas-y-manzana",
      "porridge-de-avena-con-inulina-de-agave-y-platano-caramelizado",
      "compota-de-manzana-y-pera-con-inulina-de-agave"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Inulina de agave en polvo 1 kg | RAIAN Foods",
    seoDescription:
      "Inulina de agave RAIAN en polvo, 1 kg. Fibra prebiótica natural y ligeramente dulce para enriquecer batidos, yogures y recetas sin alterar el sabor.",
    faqs: [
      {
        question: "¿Qué es la inulina de agave?",
        answer:
          "Es una fibra prebiótica soluble extraída del agave que sirve de alimento para la flora intestinal beneficiosa y aporta una dulzura muy ligera."
      },
      {
        question: "¿Cómo se empieza a tomar la inulina?",
        answer:
          "Conviene empezar con unos 5 g al día e ir aumentando poco a poco hasta unos 10 g, para que el organismo se adapte de forma progresiva."
      },
      {
        question: "¿Se puede calentar?",
        answer:
          "Se disuelve mejor en frío o templado. Es preferible no superar los 130 °C para mantener sus propiedades."
      }
    ]
  },
  {
    slug: "pistacho-puro-en-grano",
    name: "Pistacho puro en grano",
    shortDescription:
      "Pistacho natural pelado en grano, sin sal ni tostado, para repostería, cremas, granolas y snacks de calidad.",
    description:
      "Pistacho puro pelado en grano, sin sal añadida ni proceso de tueste previo. Ideal para repostería premium, cremas artesanales, granolas y preparaciones donde el sabor del pistacho debe ser el protagonista.",
    category: "Frutos secos",
    tags: ["Pistacho", "Natural", "Sin sal", "Repostería", "Premium", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Alto en proteína"],
    highlights: ["Buena fuente de proteína vegetal", "Alto contenido en fibra", "Sin sal añadida ni tostado"],
    mainImage: {
      src: "/images/products/pistacho-puro-en-grano-main.png",
      alt: "Bote de pistacho puro en grano RAIAN 1 kg",
      label: "Pistacho puro en grano 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Pistacho puro en grano"),
    uses: [
      "Crema de pistacho artesanal.",
      "Decoración de postres y tartas.",
      "Granola y muesli premium.",
      "Pesto de pistacho.",
      "Snack natural sin sal."
    ],
    howToUse: [
      "Para tostar: extender en bandeja y hornear a 170°C durante 8 minutos.",
      "Para crema: triturar en batidora potente hasta obtener textura suave.",
      "Para decorar: picar o dejar entero según la elaboración.",
      "Conservar en recipiente hermético una vez abierto el envase."
    ],
    technicalSheet: technicalSheetFor("Pistacho puro en grano", "Fruto seco (pistacho pelado natural)", "Pistacho"),
    nutrition: [
      { label: "Valor energético", value: "2352 kJ / 562 kcal" },
      { label: "Grasas", value: "45,3 g" },
      { label: "De las cuales saturadas", value: "5,6 g" },
      { label: "Hidratos de carbono", value: "27,5 g" },
      { label: "De los cuales azúcares", value: "7,7 g" },
      { label: "Fibra alimentaria", value: "10,3 g" },
      { label: "Proteínas", value: "20,2 g" },
      { label: "Sal", value: "0,01 g" }
    ],
    allergens: "Contiene pistacho (frutos de cáscara). Puede contener trazas de otros frutos de cáscara.",
    conservation: "Conservar en lugar fresco, seco y protegido de la luz. Refrigerar una vez abierto.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["harina-de-almendra", "cacao-en-polvo-alcalino", "chocolate-a-la-taza"],
    recipeSlugs: [
      "helado-de-pistacho-puro-casero",
      "crema-de-pistacho-artesanal-para-untar",
      "ensalada-de-quinoa-con-pistacho-naranja-y-rucula",
      "bizcocho-humedo-de-pistacho-con-glaseado-de-limon",
      "pesto-de-pistacho-con-pasta-fresca"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Pistacho puro en grano natural 1 kg | RAIAN Foods",
    seoDescription:
      "Pistacho puro pelado en grano RAIAN, natural sin sal ni tostar, 1 kg. Para crema de pistacho, repostería, granolas y snacks de calidad.",
    faqs: [
      {
        question: "¿El pistacho lleva sal o está tostado?",
        answer:
          "No. Es pistacho natural pelado en grano, sin sal añadida ni proceso de tueste previo, para que controles tú el resultado final."
      },
      {
        question: "¿Cómo se tuesta el pistacho en casa?",
        answer:
          "Extiéndelo en una bandeja y hornéalo a unos 170 °C durante unos 8 minutos, vigilándolo para que no se pase."
      },
      {
        question: "¿Cómo se hace crema de pistacho?",
        answer:
          "Triturando el pistacho en una batidora potente hasta obtener una textura suave. Si lo tuestas ligeramente antes, intensificas el sabor."
      }
    ]
  },
  {
    slug: "lecitina-de-soja",
    name: "Lecitina de soja",
    shortDescription:
      "Emulsionante natural de soja para mayonesas veganas, salsas, chocolates y preparaciones que requieren unir agua y grasa.",
    description:
      "Lecitina de soja en polvo fino, emulsionante natural que permite integrar ingredientes de base acuosa con ingredientes grasos. Imprescindible para mayonesas veganas, aderezos emulsionados, chocolates con mejor textura y espumas culinarias.",
    category: "Ingredientes funcionales",
    tags: ["Lecitina", "Soja", "Emulsionante", "Vegano", "Funcional", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: ["Emulsionante natural 100% vegetal", "Apto para veganos", "Ingrediente funcional versátil en cocina y repostería"],
    mainImage: {
      src: "/images/products/lecitina-de-soja-main.png",
      alt: "Bote de lecitina de soja RAIAN 1 kg",
      label: "Lecitina de soja 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Lecitina de soja"),
    uses: [
      "Mayonesa vegana sin huevo.",
      "Chocolates con textura más fluida.",
      "Salsas y vinagretas emulsionadas.",
      "Espumas culinarias.",
      "Mejorar la textura de masas y panes."
    ],
    howToUse: [
      "Como emulsionante: usar el 0,5-1% del peso total de la preparación.",
      "Para mayonesa vegana: 5-10 g por 250 ml de mezcla.",
      "Añadir al líquido y batir antes de incorporar el aceite.",
      "Disolver en líquido tibio para mejor integración."
    ],
    technicalSheet: technicalSheetFor("Lecitina de soja", "Emulsionante natural (fosfolípidos de soja)", "Lecitina de soja"),
    nutrition: [
      { label: "Valor energético", value: "3180 kJ / 760 kcal" },
      { label: "Grasas", value: "97 g" },
      { label: "De las cuales saturadas", value: "14 g" },
      { label: "Hidratos de carbono", value: "0 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "1 g" },
      { label: "Sal", value: "0,1 g" }
    ],
    allergens: "Contiene soja. Pendiente de confirmar trazas con etiquetado final.",
    conservation: "Conservar en lugar fresco y seco. Puede solidificarse con el frío — es normal.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["cacao-en-polvo-alcalino", "chocolate-a-la-taza", "harina-de-almendra"],
    recipeSlugs: [
      "espuma-de-tomate-con-lecitina-de-soja-para-entrante",
      "vinagreta-emulsionada-con-lecitina-de-soja-y-mostaza",
      "batido-de-cacao-y-cacahuete-con-lecitina-de-soja",
      "pan-esponjoso-enriquecido-con-lecitina-de-soja"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Lecitina de soja en polvo 1 kg | RAIAN Foods",
    seoDescription:
      "Lecitina de soja RAIAN en polvo, 1 kg. Emulsionante natural y vegano para mayonesas sin huevo, salsas, chocolates y espumas culinarias.",
    faqs: [
      {
        question: "¿Para qué sirve la lecitina de soja?",
        answer:
          "Es un emulsionante natural que permite unir ingredientes acuosos y grasos: mayonesas veganas, salsas y vinagretas emulsionadas, chocolates y espumas culinarias."
      },
      {
        question: "¿Cuánta lecitina de soja se usa?",
        answer:
          "Como referencia, en torno al 0,5-1% del peso total de la preparación. Para una mayonesa vegana, unos 5-10 g por cada 250 ml de mezcla."
      },
      {
        question: "¿Por qué se solidifica con el frío?",
        answer:
          "Es normal por su composición y no afecta a su uso. Disuélvela en un líquido tibio para integrarla mejor."
      }
    ]
  },
  {
    slug: "cobertura-blanca",
    name: "Cobertura Chocolate Blanco 30%",
    shortDescription:
      "Cobertura de chocolate blanco con un mínimo del 30 % de cacao, en gotas de 0,24 g. Elaborada con manteca de cacao, leche entera en polvo y extracto de vainilla. Para fundir, bañar y decorar.",
    description:
      "Cobertura de chocolate blanco RAIAN con un contenido mínimo de cacao del 30 %, elaborada por Cacao Esmuca (RGSEAA-20-21313/MU) con azúcar, manteca de cacao, leche entera en polvo, lecitina de soja y extracto de vainilla. Se presenta en gotas de 0,24 g que facilitan la dosificación exacta y una fusión homogénea. Finura de 18–22 µm para una textura sedosa en boca. Sin organismos modificados genéticamente. Ideal para bombones, tartas, trufas, ganaches, mousses y decoraciones de repostería.",
    category: "Chocolates y coberturas",
    tags: ["Cobertura", "Chocolate blanco", "30% cacao", "Repostería", "Fundir", "Gotas", "1 kg"],
    dietFilters: ["Sin gluten"],
    highlights: [
      "Mínimo 30 % de cacao · elaborada con manteca de cacao pura",
      "Gotas de 0,24 g — dosificación precisa y fusión homogénea",
      "Finura 18–22 µm para textura sedosa",
      "Sin GMO · fabricada bajo sistema APPCC",
      "Vida útil 12 meses"
    ],
    mainImage: {
      src: "/images/products/cobertura-blanca-main.png",
      alt: "Cobertura de chocolate blanco RAIAN 30% cacao en gotas, 1 kg",
      label: "Cobertura Blanco 30% · 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cobertura blanca"),
    uses: [
      "Bañar bombones, trufas y fruta fresca.",
      "Cobertura y decoración de tartas y pasteles.",
      "Ganaches y mousses de chocolate blanco.",
      "Rellenos de pralinés y bombones.",
      "Fondue de chocolate blanco."
    ],
    howToUse: [
      "Fundir a 40–45 °C mediante calor indirecto: baño maría o microondas a intervalos de 30 segundos removiendo entre cada uno.",
      "No superar los 45 °C para evitar que la cobertura se queme o pierda brillo.",
      "Para un acabado profesional crujiente y brillante, templar la cobertura: fundir a 45 °C, enfriar sobre mármol o removiendo hasta 26–27 °C y subir de nuevo a 28–29 °C de trabajo.",
      "Para bañar piezas, sumergir a 28–29 °C y dejar escurrir sobre rejilla.",
      "Conservar en lugar seco a 15–20 °C, alejado del sol y olores externos."
    ],
    technicalSheet: technicalSheetFor("Cobertura Chocolate Blanco 30%", "Cobertura de chocolate blanco", "Azúcar, manteca de cacao, leche entera en polvo, lecitina de soja (E322), extracto de vainilla"),
    nutrition: [
      { label: "Valor energético", value: "2315 kJ / 558 kcal" },
      { label: "Grasas", value: "34 g" },
      { label: "De las cuales saturadas", value: "21,1 g" },
      { label: "Hidratos de carbono", value: "56,3 g" },
      { label: "De los cuales azúcares", value: "56,3 g" },
      { label: "Proteínas", value: "6 g" },
      { label: "Sal", value: "0,16 g" }
    ],
    allergens: "Contiene leche y soja. Sin gluten. Sin otros alérgenos de declaración obligatoria.",
    conservation: "Conservar entre 15 °C y 20 °C, con humedad relativa inferior al 60 %, protegido del sol directo y olores extraños. Mantener el envase bien cerrado. Vida útil: 12 meses.",
    amazonUrl: "https://www.amazon.es/dp/B0H564Y65P",
    amazonAsin: "B0H564Y65P",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H564Y65P",
    relatedSlugs: ["cobertura-negra", "cobertura-negro-70", "cobertura-con-leche-34"],
    recipeSlugs: [
      "fresas-con-chocolate-blanco-y-polvo-de-frambuesa",
      "rodajas-de-platano-con-chocolate-blanco-y-cacahuete",
      "kiwi-congelado-con-chocolate-blanco",
      "frambuesas-rellenas-de-chocolate-blanco-y-cubiertas-de-negro",
      "manzana-en-gajos-con-chocolate-blanco-y-canela",
      "barritas-heladas-de-yogur-frutos-rojos-y-chocolate-blanco",
      "mini-magnum-de-coco-y-chocolate-blanco",
      "cubitos-de-cafe-con-chocolate-blanco",
      "barritas-de-arroz-inflado-con-chocolate-blanco-y-pistacho",
      "turron-de-chocolate-blanco-arandanos-y-pistacho",
      "pretzels-con-chocolate-blanco-y-caramelo",
      "palomitas-con-chocolate-blanco-y-canela",
      "avellanas-con-chocolate-blanco-y-vainilla",
      "anacardos-con-chocolate-blanco-y-lima",
      "galletas-sin-gluten-con-chocolate-blanco-y-harina-de-almendra",
      "brownie-blondie-con-cobertura-de-chocolate-blanco",
      "mini-donuts-con-chocolate-blanco-y-frambuesa",
      "cake-pops-de-chocolate-blanco",
      "cheesecake-bites-con-chocolate-blanco",
      "trufas-de-chocolate-blanco-y-coco",
      "bombones-blancos-rellenos-de-limon",
      "alfajor-blanco-con-coco",
      "rocas-blancas-de-cereales-y-frutos-rojos",
      "vasitos-de-mousse-con-disco-de-chocolate-blanco"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cobertura blanca para repostería | RAIAN Foods",
    seoDescription:
      "Cobertura blanca RAIAN para repostería profesional y casera. Funde de forma uniforme, acabado brillante y cremoso. Perfecta para bombones, tartas y decoraciones.",
    faqs: [
      {
        question: "¿Cómo se funde la cobertura blanca?",
        answer:
          "Al baño maría o en microondas a intervalos cortos de 30 segundos, removiendo entre cada intervalo hasta obtener una textura lisa."
      },
      {
        question: "¿Hay que templar la cobertura blanca?",
        answer:
          "Para un acabado crujiente y brillante, sí. Si solo la usas para mezclar o rellenar, no es necesario."
      }
    ]
  },
  {
    slug: "cobertura-negra",
    name: "Cobertura negra",
    shortDescription:
      "Cobertura de chocolate negro para repostería profesional y casera. Intensa, brillante y con cuerpo.",
    description:
      "Cobertura negra RAIAN con alto contenido en cacao, ideal para bombones, tartas, trufas y decoraciones. Ofrece un sabor intenso y un acabado brillante con buena fluidez al fundir.",
    category: "Chocolates y coberturas",
    tags: ["Cobertura", "Chocolate negro", "Repostería", "Fundir", "Decoración"],
    dietFilters: ["Sin gluten"],
    highlights: ["Alto contenido en cacao", "Acabado brillante e intenso sabor", "Ideal para repostería profesional y casera"],
    mainImage: {
      src: "/images/products/cobertura-negra-main.png",
      alt: "Cobertura negra RAIAN para repostería",
      label: "Cobertura negra",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cobertura negra"),
    uses: [
      "Bañar bombones y trufas.",
      "Cobertura de tartas y pasteles.",
      "Decoraciones de repostería.",
      "Glasas y coberturas oscuras.",
      "Fondue de chocolate negro."
    ],
    howToUse: [
      "Fundir al baño maría o en microondas a intervalos de 30 segundos.",
      "Remover hasta obtener una textura lisa y brillante.",
      "Usar entre 45-50 °C para bañar o moldear.",
      "Templar si se desea un acabado crujiente y brillante."
    ],
    technicalSheet: technicalSheetFor("Cobertura negra", "Cobertura de chocolate negro", "Pasta de cacao, azúcar, manteca de cacao, lecitina de soja, vainilla"),
    nutrition: nutritionPlaceholder,
    allergens: "Contiene soja. Puede contener trazas de leche y frutos secos.",
    conservation: "Conservar en lugar seco, sin humedad, sin exposición directa al sol y a temperatura no superior a 20 °C. Mantener el envase cerrado.",
    amazonUrl: "https://www.amazon.es/dp/B0H55TM8X9",
    amazonAsin: "B0H55TM8X9",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H55TM8X9",
    relatedSlugs: ["cobertura-blanca", "cacao-en-polvo-alcalino", "lecitina-de-soja"],
    recipeSlugs: [
      "fresas-con-chocolate-negro-y-lineas-de-chocolate-blanco",
      "platano-congelado-con-chocolate-negro",
      "uvas-congeladas-banadas-en-chocolate-negro",
      "mandarina-con-chocolate-negro-y-sal-en-escamas",
      "naranja-confitada-con-chocolate-negro",
      "mango-con-chocolate-negro-y-coco",
      "datiles-rellenos-de-crema-de-almendra-y-chocolate-negro",
      "higos-secos-con-chocolate-negro-y-nuez",
      "pera-deshidratada-con-chocolate-negro",
      "pina-congelada-con-chocolate-negro-y-chile-suave",
      "bombones-helados-de-yogur-griego-y-chocolate-negro",
      "mini-magnum-casero-de-vainilla-y-chocolate-negro",
      "bocados-helados-de-cheesecake-con-chocolate-negro",
      "sandwich-helado-de-galleta-y-chocolate-negro",
      "helado-de-platano-fitness-con-cobertura-negra",
      "bocaditos-helados-de-crema-de-cacahuete-y-chocolate-negro",
      "cookies-banadas-en-chocolate-negro",
      "cookies-de-avena-fitness-con-chocolate-negro",
      "barritas-de-arroz-inflado-con-chocolate-negro",
      "turron-crujiente-de-chocolate-negro",
      "pretzels-banados-en-chocolate-negro",
      "palomitas-gourmet-con-chocolate-negro",
      "almendras-banadas-en-chocolate-negro-y-cacao",
      "nueces-pecanas-con-chocolate-negro-y-sal",
      "brownie-sin-gluten-con-cobertura-de-chocolate-negro",
      "mini-donuts-banados-en-chocolate-negro",
      "cake-pops-de-chocolate-negro",
      "magdalenas-rellenas-con-cobertura-de-chocolate-negro",
      "cupcakes-de-fresa-con-ganache-de-chocolate-negro",
      "cheesecake-bites-con-chocolate-negro-y-frambuesa",
      "trufas-de-chocolate-negro",
      "bombones-de-chocolate-negro-rellenos-de-crema-de-cacahuete",
      "alfajor-banado-en-chocolate-negro",
      "rocas-de-chocolate-negro-con-frutos-secos",
      "tartaletas-de-fruta-con-bano-de-chocolate-negro",
      "bocaditos-tipo-trufru-caseros-de-fruta-congelada-con-doble-bano"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cobertura negra para repostería | RAIAN Foods",
    seoDescription:
      "Cobertura negra RAIAN para repostería profesional y casera. Alto contenido en cacao, sabor intenso y acabado brillante. Perfecta para bombones, tartas y decoraciones.",
    faqs: [
      {
        question: "¿Cómo se funde la cobertura negra?",
        answer:
          "Al baño maría o en microondas a intervalos cortos de 30 segundos, removiendo entre cada intervalo hasta obtener una textura lisa."
      },
      {
        question: "¿Hay que templar la cobertura negra?",
        answer:
          "Para un acabado crujiente y brillante, sí es recomendable. Si la usas para mezclar o rellenar, no es imprescindible."
      }
    ]
  },
  {
    slug: "cobertura-negro-70",
    name: "Cobertura Chocolate Negro 70%",
    shortDescription:
      "Cobertura de chocolate negro con un 70 % de cacao, en gotas de 0,24 g. Elaborada con pasta y manteca de cacao, lecitina de soja y extracto de vainilla. Intensa y versátil para repostería profesional.",
    description:
      "Cobertura de chocolate negro RAIAN con un 70 % de cacao, elaborada por Cacao Esmuca (RGSEAA-20-21313/MU) con pasta de cacao, azúcar, manteca de cacao, lecitina de soja y extracto de vainilla. Se presenta en gotas de 0,24 g para una fusión homogénea y dosificación exacta. Finura de 18–22 µm para textura sedosa en boca. Con un 42 % de materia grasa y sabor cacao pronunciado. Sin organismos modificados genéticamente. Ideal para bombones, trufas, mousses, ganaches, brownies y coberturas de tartas.",
    category: "Chocolates y coberturas",
    tags: ["Cobertura", "Chocolate negro", "70% cacao", "Repostería", "Fundir", "Gotas", "1 kg"],
    dietFilters: ["Sin gluten"],
    highlights: [
      "70 % de cacao · sabor intenso y profundo",
      "Gotas de 0,24 g — dosificación precisa y fusión homogénea",
      "42 % materia grasa · finura 18–22 µm",
      "Sin GMO · fabricada bajo sistema APPCC",
      "Vida útil 24 meses"
    ],
    mainImage: {
      src: "/images/products/cobertura-negra-main.png",
      alt: "Cobertura de chocolate negro RAIAN 70% cacao en gotas, 1 kg",
      label: "Cobertura Negro 70% · 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cobertura negra"),
    uses: [
      "Bombones y trufas de chocolate negro intenso.",
      "Cobertura y decoración de tartas y pasteles.",
      "Ganaches, mousses y cremas de chocolate negro.",
      "Brownies y fondants con alto porcentaje de cacao.",
      "Fondue de chocolate negro."
    ],
    howToUse: [
      "Fundir a 40–45 °C mediante calor indirecto: baño maría o microondas a intervalos de 30 segundos removiendo entre cada uno.",
      "No superar los 50 °C para evitar que la cobertura se queme o separe.",
      "Para un acabado profesional crujiente y brillante, templar: fundir a 50 °C, enfriar sobre mármol hasta 27–28 °C y subir a 31–32 °C de trabajo.",
      "Para bañar piezas, sumergir a 31–32 °C y dejar escurrir sobre rejilla.",
      "Conservar en lugar seco a 15–20 °C, alejado del sol y olores externos."
    ],
    technicalSheet: technicalSheetFor("Cobertura Chocolate Negro 70%", "Cobertura de chocolate negro", "Pasta de cacao, azúcar, manteca de cacao, lecitina de soja (E322), extracto de vainilla"),
    nutrition: [
      { label: "Valor energético", value: "2353 kJ / 564 kcal" },
      { label: "Grasas", value: "42 g" },
      { label: "De las cuales saturadas", value: "26 g" },
      { label: "Hidratos de carbono", value: "34 g" },
      { label: "De los cuales azúcares", value: "30,01 g" },
      { label: "Proteínas", value: "7,1 g" },
      { label: "Sal", value: "0,01 g" }
    ],
    allergens: "Contiene soja. Puede contener trazas de leche. Sin gluten. Sin otros alérgenos de declaración obligatoria.",
    conservation: "Conservar entre 15 °C y 20 °C, con humedad relativa inferior al 60 %, protegido del sol directo y olores extraños. Mantener el envase bien cerrado. Vida útil: 24 meses.",
    amazonUrl: "https://www.amazon.es/dp/B0HRWXJG67",
    amazonAsin: "B0HRWXJG67",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0HRWXJG67",
    relatedSlugs: ["cobertura-negro-53", "cobertura-blanca", "cobertura-con-leche-34"],
    recipeSlugs: [
      "fresas-con-chocolate-negro-y-lineas-de-chocolate-blanco",
      "platano-congelado-con-chocolate-negro",
      "uvas-congeladas-banadas-en-chocolate-negro",
      "mandarina-con-chocolate-negro-y-sal-en-escamas",
      "naranja-confitada-con-chocolate-negro",
      "mango-con-chocolate-negro-y-coco",
      "datiles-rellenos-de-crema-de-almendra-y-chocolate-negro",
      "higos-secos-con-chocolate-negro-y-nuez",
      "pera-deshidratada-con-chocolate-negro",
      "pina-congelada-con-chocolate-negro-y-chile-suave",
      "bombones-helados-de-yogur-griego-y-chocolate-negro",
      "mini-magnum-casero-de-vainilla-y-chocolate-negro",
      "bocados-helados-de-cheesecake-con-chocolate-negro",
      "sandwich-helado-de-galleta-y-chocolate-negro",
      "helado-de-platano-fitness-con-cobertura-negra",
      "bocaditos-helados-de-crema-de-cacahuete-y-chocolate-negro",
      "cookies-banadas-en-chocolate-negro",
      "cookies-de-avena-fitness-con-chocolate-negro",
      "barritas-de-arroz-inflado-con-chocolate-negro",
      "turron-crujiente-de-chocolate-negro",
      "pretzels-banados-en-chocolate-negro",
      "palomitas-gourmet-con-chocolate-negro",
      "almendras-banadas-en-chocolate-negro-y-cacao",
      "nueces-pecanas-con-chocolate-negro-y-sal",
      "brownie-sin-gluten-con-cobertura-de-chocolate-negro",
      "mini-donuts-banados-en-chocolate-negro",
      "cake-pops-de-chocolate-negro",
      "magdalenas-rellenas-con-cobertura-de-chocolate-negro",
      "cupcakes-de-fresa-con-ganache-de-chocolate-negro",
      "cheesecake-bites-con-chocolate-negro-y-frambuesa",
      "trufas-de-chocolate-negro",
      "bombones-de-chocolate-negro-rellenos-de-crema-de-cacahuete",
      "alfajor-banado-en-chocolate-negro",
      "rocas-de-chocolate-negro-con-frutos-secos",
      "tartaletas-de-fruta-con-bano-de-chocolate-negro",
      "bocaditos-tipo-trufru-caseros-de-fruta-congelada-con-doble-bano"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cobertura Chocolate Negro 70% | RAIAN Foods",
    seoDescription:
      "Cobertura de chocolate negro RAIAN con 70 % de cacao, en gotas. Sabor intenso, 42 % materia grasa, finura 18–22 µm. Para bombones, trufas, brownies y tartas.",
    faqs: [
      {
        question: "¿Cómo se funde la cobertura negra 70%?",
        answer:
          "Al baño maría o en microondas a intervalos de 30 segundos, removiendo entre cada uno hasta obtener textura lisa. No superar los 50 °C."
      },
      {
        question: "¿Qué diferencia hay entre el 70% y el 53%?",
        answer:
          "El 70 % tiene más pasta de cacao, sabor más intenso y amargo, y menos azúcar. El 53 % es más equilibrado, con notas dulces más presentes, ideal si buscas un chocolate negro menos intenso."
      }
    ]
  },
  {
    slug: "cobertura-negro-53",
    name: "Cobertura Chocolate Negro 53%",
    shortDescription:
      "Cobertura de chocolate negro con un 53 % de cacao, en gotas de 0,24 g. Equilibrio perfecto entre intensidad de cacao y dulzor. Elaborada con pasta de cacao, manteca de cacao, lecitina de soja y extracto de vainilla.",
    description:
      "Cobertura de chocolate negro RAIAN con un 53 % de cacao, elaborada por Cacao Esmuca (RGSEAA-20-21313/MU) con azúcar, pasta de cacao, manteca de cacao, lecitina de soja y extracto de vainilla. Gotas de 0,24 g para una fusión homogénea y dosificación exacta. Finura de 18–22 µm. Con un 34,5 % de materia grasa, ofrece un punto intermedio entre el chocolate de leche y el negro intenso, con notas de cacao bien presentes sin resultar excesivamente amargo. Sin organismos modificados genéticamente. Perfecta para galletas, brownies, tartas, bombones y ganaches.",
    category: "Chocolates y coberturas",
    tags: ["Cobertura", "Chocolate negro", "53% cacao", "Repostería", "Fundir", "Gotas", "1 kg"],
    dietFilters: ["Sin gluten"],
    highlights: [
      "53 % de cacao · equilibrio entre intensidad y dulzor",
      "Gotas de 0,24 g — dosificación precisa y fusión homogénea",
      "34,5 % materia grasa · finura 18–22 µm",
      "Sin GMO · fabricada bajo sistema APPCC",
      "Vida útil 24 meses"
    ],
    mainImage: {
      src: "/images/products/cobertura-negra-main.png",
      alt: "Cobertura de chocolate negro RAIAN 53% cacao en gotas, 1 kg",
      label: "Cobertura Negro 53% · 1 kg",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Cobertura negra"),
    uses: [
      "Galletas, cookies y brownies con chocolate negro equilibrado.",
      "Cobertura y decoración de tartas y pasteles.",
      "Ganaches y cremas de chocolate para rellenos.",
      "Bombones y trufas con sabor a cacao suavizado.",
      "Fondue de chocolate negro suave."
    ],
    howToUse: [
      "Fundir a 40–45 °C mediante calor indirecto: baño maría o microondas a intervalos de 30 segundos removiendo entre cada uno.",
      "No superar los 50 °C para evitar que la cobertura se queme o separe.",
      "Para un acabado profesional crujiente y brillante, templar: fundir a 50 °C, enfriar sobre mármol hasta 27–28 °C y subir a 31–32 °C de trabajo.",
      "Para bañar piezas, sumergir a 31–32 °C y dejar escurrir sobre rejilla.",
      "Conservar en lugar seco a 15–20 °C, alejado del sol y olores externos."
    ],
    technicalSheet: technicalSheetFor("Cobertura Chocolate Negro 53%", "Cobertura de chocolate negro", "Azúcar, pasta de cacao, manteca de cacao, lecitina de soja (E322), extracto de vainilla"),
    nutrition: [
      { label: "Valor energético", value: "2261 kJ / 542 kcal" },
      { label: "Grasas", value: "34,5 g" },
      { label: "De las cuales saturadas", value: "21,2 g" },
      { label: "Hidratos de carbono", value: "47,8 g" },
      { label: "De los cuales azúcares", value: "44,9 g" },
      { label: "Proteínas", value: "5,1 g" },
      { label: "Sal", value: "0,01 g" }
    ],
    allergens: "Contiene soja. Puede contener trazas de leche. Sin gluten. Sin otros alérgenos de declaración obligatoria.",
    conservation: "Conservar entre 15 °C y 20 °C, con humedad relativa inferior al 60 %, protegido del sol directo y olores extraños. Mantener el envase bien cerrado. Vida útil: 24 meses.",
    amazonUrl: "https://www.amazon.es/dp/B0HRXNMN8R",
    amazonAsin: "B0HRXNMN8R",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0HRXNMN8R",
    relatedSlugs: ["cobertura-negro-70", "cobertura-blanca", "cobertura-con-leche-34"],
    recipeSlugs: [
      "fresas-con-chocolate-negro-y-lineas-de-chocolate-blanco",
      "platano-congelado-con-chocolate-negro",
      "uvas-congeladas-banadas-en-chocolate-negro",
      "mandarina-con-chocolate-negro-y-sal-en-escamas",
      "naranja-confitada-con-chocolate-negro",
      "mango-con-chocolate-negro-y-coco",
      "datiles-rellenos-de-crema-de-almendra-y-chocolate-negro",
      "higos-secos-con-chocolate-negro-y-nuez",
      "pera-deshidratada-con-chocolate-negro",
      "pina-congelada-con-chocolate-negro-y-chile-suave",
      "bombones-helados-de-yogur-griego-y-chocolate-negro",
      "mini-magnum-casero-de-vainilla-y-chocolate-negro",
      "bocados-helados-de-cheesecake-con-chocolate-negro",
      "sandwich-helado-de-galleta-y-chocolate-negro",
      "helado-de-platano-fitness-con-cobertura-negra",
      "bocaditos-helados-de-crema-de-cacahuete-y-chocolate-negro",
      "cookies-banadas-en-chocolate-negro",
      "cookies-de-avena-fitness-con-chocolate-negro",
      "barritas-de-arroz-inflado-con-chocolate-negro",
      "turron-crujiente-de-chocolate-negro",
      "pretzels-banados-en-chocolate-negro",
      "palomitas-gourmet-con-chocolate-negro",
      "almendras-banadas-en-chocolate-negro-y-cacao",
      "nueces-pecanas-con-chocolate-negro-y-sal",
      "brownie-sin-gluten-con-cobertura-de-chocolate-negro",
      "mini-donuts-banados-en-chocolate-negro",
      "cake-pops-de-chocolate-negro",
      "magdalenas-rellenas-con-cobertura-de-chocolate-negro",
      "cupcakes-de-fresa-con-ganache-de-chocolate-negro",
      "cheesecake-bites-con-chocolate-negro-y-frambuesa",
      "trufas-de-chocolate-negro",
      "bombones-de-chocolate-negro-rellenos-de-crema-de-cacahuete",
      "alfajor-banado-en-chocolate-negro",
      "rocas-de-chocolate-negro-con-frutos-secos",
      "tartaletas-de-fruta-con-bano-de-chocolate-negro",
      "bocaditos-tipo-trufru-caseros-de-fruta-congelada-con-doble-bano"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cobertura Chocolate Negro 53% | RAIAN Foods",
    seoDescription:
      "Cobertura de chocolate negro RAIAN con 53 % de cacao, en gotas. Equilibrio perfecto entre intensidad y dulzor. Para galletas, brownies, bombones y tartas.",
    faqs: [
      {
        question: "¿En qué se diferencia el 53% del 70%?",
        answer:
          "El 53 % tiene más azúcar y menos pasta de cacao que el 70 %, lo que le da un sabor más equilibrado y menos amargo. Es una buena elección para recetas donde quieres presencia de chocolate negro sin que domine demasiado."
      },
      {
        question: "¿Se puede usar para hacer cookies y brownies?",
        answer:
          "Sí, es una de sus mejores aplicaciones. Con el 53 % obtienes el sabor clásico del chocolate negro de repostería, con buen aroma y un dulzor equilibrado."
      }
    ]
  },
  {
    slug: "cobertura-con-leche-34",
    name: "Cobertura Chocolate con Leche 34%",
    shortDescription:
      "Cobertura de chocolate con leche con un 34 % de cacao, en gotas de 0,24 g. Elaborada con azúcar, manteca de cacao, leche entera en polvo, pasta de cacao, lecitina de soja y extracto de vainilla. Cremosa y suave.",
    description:
      "Cobertura de chocolate con leche RAIAN con un 34 % de cacao, elaborada por Cacao Esmuca (RGSEAA-20-21313/MU) con azúcar, manteca de cacao, leche entera en polvo, pasta de cacao, lecitina de soja y extracto de vainilla. Gotas de 0,24 g para una fusión homogénea y dosificación exacta. Finura de 18–22 µm. Con un 35 % de materia grasa, ofrece una textura cremosa y un sabor suave de chocolate con leche clásico. Sin organismos modificados genéticamente. Perfecta para bombones rellenos, trufas, napados, galletas y toda la repostería donde se busca el perfil de sabor del chocolate con leche.",
    category: "Chocolates y coberturas",
    tags: ["Cobertura", "Chocolate con leche", "34% cacao", "Repostería", "Fundir", "Gotas", "1 kg"],
    dietFilters: ["Sin gluten"],
    highlights: [
      "34 % de cacao · cremoso y suave al paladar",
      "Gotas de 0,24 g — dosificación precisa y fusión homogénea",
      "35 % materia grasa · finura 18–22 µm",
      "Sin GMO · fabricada bajo sistema APPCC",
      "Vida útil 18 meses"
    ],
    mainImage: {
      src: "/images/products/cobertura-con-leche-main.png",
      alt: "Cobertura de chocolate con leche RAIAN 34% cacao en gotas, 1 kg",
      label: "Cobertura Con Leche 34% · 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Cobertura con leche"),
    uses: [
      "Bombones rellenos de crema, caramelo o frutos secos.",
      "Cobertura cremosa de tartas y pasteles.",
      "Ganaches de chocolate con leche para macarons y trufas.",
      "Napados y bañados de fruta, galletas y helados.",
      "Fondue de chocolate con leche."
    ],
    howToUse: [
      "Fundir a 40–45 °C mediante calor indirecto: baño maría o microondas a intervalos de 30 segundos removiendo entre cada uno.",
      "No superar los 45 °C para evitar que la cobertura se queme o pierda brillo.",
      "Para un acabado profesional crujiente y brillante, templar: fundir a 45 °C, enfriar sobre mármol hasta 26–27 °C y subir a 29–30 °C de trabajo.",
      "Para bañar piezas, sumergir a 29–30 °C y dejar escurrir sobre rejilla.",
      "Conservar en lugar seco a 15–20 °C, alejado del sol y olores externos."
    ],
    technicalSheet: technicalSheetFor("Cobertura Chocolate con Leche 34%", "Cobertura de chocolate con leche", "Azúcar, manteca de cacao, leche entera en polvo, pasta de cacao, lecitina de soja (E322), extracto de vainilla"),
    nutrition: [
      { label: "Valor energético", value: "2456 kJ / 589 kcal" },
      { label: "Grasas", value: "39 g" },
      { label: "De las cuales saturadas", value: "21,6 g" },
      { label: "Hidratos de carbono", value: "53 g" },
      { label: "De los cuales azúcares", value: "52,3 g" },
      { label: "Proteínas", value: "6 g" },
      { label: "Sal", value: "0,13 g" }
    ],
    allergens: "Contiene leche y soja. Sin gluten. Sin otros alérgenos de declaración obligatoria.",
    conservation: "Conservar entre 15 °C y 20 °C, con humedad relativa inferior al 60 %, protegido del sol directo y olores extraños. Mantener el envase bien cerrado. Vida útil: 18 meses.",
    amazonUrl: "https://www.amazon.es/dp/B0HRXCTGR2",
    amazonAsin: "B0HRXCTGR2",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0HRXCTGR2",
    relatedSlugs: ["cobertura-blanca", "cobertura-negro-53", "cobertura-negro-70"],
    recipeSlugs: [
      "fresas-con-chocolate-negro-y-lineas-de-chocolate-blanco",
      "platano-congelado-con-chocolate-negro",
      "uvas-congeladas-banadas-en-chocolate-negro",
      "mandarina-con-chocolate-negro-y-sal-en-escamas",
      "naranja-confitada-con-chocolate-negro",
      "mango-con-chocolate-negro-y-coco",
      "datiles-rellenos-de-crema-de-almendra-y-chocolate-negro",
      "higos-secos-con-chocolate-negro-y-nuez",
      "pera-deshidratada-con-chocolate-negro",
      "bombones-helados-de-yogur-griego-y-chocolate-negro",
      "mini-magnum-casero-de-vainilla-y-chocolate-negro",
      "bocados-helados-de-cheesecake-con-chocolate-negro",
      "sandwich-helado-de-galleta-y-chocolate-negro",
      "helado-de-platano-fitness-con-cobertura-negra",
      "bocaditos-helados-de-crema-de-cacahuete-y-chocolate-negro",
      "cookies-banadas-en-chocolate-negro",
      "cookies-de-avena-fitness-con-chocolate-negro",
      "barritas-de-arroz-inflado-con-chocolate-blanco-y-pistacho",
      "turron-de-chocolate-blanco-arandanos-y-pistacho",
      "pretzels-con-chocolate-blanco-y-caramelo",
      "palomitas-gourmet-con-chocolate-negro",
      "almendras-banadas-en-chocolate-negro-y-cacao",
      "brownie-sin-gluten-con-cobertura-de-chocolate-negro",
      "mini-donuts-banados-en-chocolate-negro",
      "cake-pops-de-chocolate-negro",
      "magdalenas-rellenas-con-cobertura-de-chocolate-negro",
      "cheesecake-bites-con-chocolate-blanco",
      "trufas-de-chocolate-negro",
      "bombones-de-chocolate-negro-rellenos-de-crema-de-cacahuete",
      "alfajor-banado-en-chocolate-negro",
      "rocas-de-chocolate-negro-con-frutos-secos",
      "tartaletas-de-fruta-con-bano-de-chocolate-negro",
      "bocaditos-tipo-trufru-caseros-de-fruta-congelada-con-doble-bano"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Cobertura Chocolate con Leche 34% | RAIAN Foods",
    seoDescription:
      "Cobertura de chocolate con leche RAIAN con 34 % de cacao, en gotas. Cremosa, suave y versátil. Para bombones, trufas, napados, galletas y toda la repostería.",
    faqs: [
      {
        question: "¿Se puede usar para bañar frutas y helados?",
        answer:
          "Sí. El chocolate con leche es muy versátil para napados: funde con facilidad y solidifica dejando una capa cremosa y brillante sobre frutas congeladas, helados y galletas."
      },
      {
        question: "¿Cuál es la temperatura de trabajo recomendada?",
        answer:
          "Para bañar y moldear, trabaja a 29–30 °C si has templado la cobertura. Si no la templas, usa entre 40–45 °C para aplicarla y deja enfriar a temperatura ambiente."
      }
    ]
  },
  {
    slug: "levadura-instantanea",
    name: "Levadura seca instantánea",
    shortDescription:
      "Levadura de panadería seca instantánea, envasada al vacío. Se mezcla directamente con la harina, sin rehidratar, para panes, pizzas y bollería.",
    description:
      "Levadura seca instantánea obtenida deshidratando levadura de panadería (Saccharomyces cerevisiae) y envasada al vacío para conservar todo su poder fermentativo. Su estructura porosa permite incorporarla directamente a la harina, sin necesidad de disolverla previamente en agua. Apta para cualquier masa fermentada: panes, pizzas, focaccias y bollería dulce o salada.",
    category: "Panadería y repostería",
    tags: ["Levadura", "Instantánea", "Envasada al vacío", "Halal", "Kosher", "Sin gluten", "Vegana"],
    dietFilters: ["Sin gluten", "Vegano", "Alto en proteína", "Halal"],
    highlights: ["Alto contenido en proteína (45 g/100 g)", "Rico en fibra (22 g/100 g)", "Apta para veganos y vegetarianos, sin gluten"],
    mainImage: {
      src: "/images/products/levadura-instantanea-main.svg",
      alt: "Bolsa de levadura seca instantánea RAIAN",
      label: "Levadura seca instantánea",
      available: true,
      fit: "contain"
    },
    gallery: [
      {
        src: "/images/products/levadura-instantanea-main.svg",
        alt: "Bolsa de levadura seca instantánea RAIAN",
        label: "Levadura seca instantánea",
        available: true,
        fit: "contain"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-masas-caseras.webp",
        alt: "Levadura instantánea RAIAN, perfecta para masas caseras: añádela directamente a la harina",
        label: "Perfecta para masas caseras",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-pizzas-caseras.webp",
        alt: "Levadura instantánea RAIAN ideal para pizzas caseras, masa ligera y alveolada",
        label: "Ideal para pizzas caseras",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-pan-crujiente-esponjoso.webp",
        alt: "Pan artesano crujiente y esponjoso hecho con levadura instantánea RAIAN",
        label: "Pan crujiente y esponjoso",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-uso-directo-pasos.webp",
        alt: "Pasos de uso de la levadura instantánea RAIAN: añadir a la harina, amasar, fermentar y hornear",
        label: "Uso directo, sin rehidratación",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-calidad-cocina.webp",
        alt: "Levadura instantánea RAIAN vegana, halal, kosher, sin gluten y envasada al vacío",
        label: "Calidad para tu cocina",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-un-ingrediente-posibilidades.webp",
        alt: "Levadura instantánea RAIAN: un ingrediente para pan, pizza, focaccia y masas dulces",
        label: "Un ingrediente, muchas posibilidades",
        available: true,
        fit: "cover"
      },
      {
        src: "/images/products/levadura%20instantanea/levadura-instantanea-resultados-consistentes.webp",
        alt: "Levadura instantánea RAIAN para resultados consistentes: uso directo y fermentación rápida",
        label: "Resultados consistentes",
        available: true,
        fit: "cover"
      }
    ],
    uses: [
      "Panes de todo tipo: blanco, integral, rústico.",
      "Pizzas y focaccias.",
      "Bollería y panes dulces: brioche, roscón, panettone.",
      "Pretzels, bagels y panes especiales.",
      "Cualquier masa de panadería fermentada."
    ],
    howToUse: [
      "Mezclar directamente con la harina, sin necesidad de disolver en agua.",
      "Dosificar entre el 1% y el 1,5% sobre el peso de la harina.",
      "Amasar e incorporar el resto de ingredientes según la receta.",
      "Dejar fermentar en un lugar cálido hasta que la masa duplique su volumen."
    ],
    technicalSheet: [
      { label: "Nombre del producto", value: "Levadura seca instantánea INSTAFERM" },
      { label: "Ingredientes", value: "Levadura de panadería, emulsionante (E491)" },
      { label: "Certificación / atributo", value: "Kosher y Halal" },
      { label: "Conformidad alimentaria", value: "Sin gluten · Apta para veganos y vegetarianos" },
      { label: "Formato", value: "500 g (envasado al vacío)" },
      { label: "País de origen", value: "Portugal" },
      { label: "Alérgenos", value: "Ausencia de alérgenos de declaración obligatoria (Reglamento UE 1169/2011, anexo II)" },
      { label: "Dosis de uso recomendada", value: "1% - 1,5% sobre el peso de la harina" },
      { label: "Condiciones de almacenaje", value: "Lugar fresco y seco, en condiciones higiénicas" },
      { label: "Vida útil", value: "2 años desde su fabricación, sin abrir" },
      { label: "Uso previsto", value: "Uso alimentario, panadería y repostería" },
      { label: "ASIN de Amazon", value: "B0H6GMJGNQ" },
      { label: "Enlace Amazon", value: "https://www.amazon.es/dp/B0H6GMJGNQ" }
    ],
    technicalSheetPdf: "/documents/technical-sheets/ficha-tecnica-levadura-instantanea-instaferm.pdf",
    nutrition: [
      { label: "Valor energético", value: "1657 kJ / 396 kcal" },
      { label: "Grasas", value: "7,8 g" },
      { label: "De las cuales saturadas", value: "2,2 g" },
      { label: "Hidratos de carbono", value: "36,5 g" },
      { label: "De los cuales azúcares", value: "2,1 g" },
      { label: "Fibra alimentaria", value: "22,0 g" },
      { label: "Proteínas", value: "45,0 g" },
      { label: "Sal", value: "0,27 g (estimado a partir del sodio)" }
    ],
    allergens:
      "Ausencia de alérgenos de declaración obligatoria según el Reglamento (UE) nº 1169/2011, anexo II. Libre de OGM: no sujeto a declaración en virtud de los Reglamentos (CE) n.º 258/1997, 1829/2003 y 1830/2003.",
    conservation:
      "Conservar en un lugar fresco y seco, en condiciones higiénicas adecuadas para un producto alimenticio. Una vez abierto el envase, mantener bien cerrado y consumir en el plazo recomendado.",
    amazonUrl: "https://www.amazon.es/dp/B0H6GMJGNQ",
    amazonAsin: "B0H6GMJGNQ",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H6GMJGNQ",
    relatedSlugs: ["harina-de-almendra", "dextrosa", "glucosa"],
    recipeSlugs: [
      "pan-casero-de-cada-dia-con-levadura-instantanea",
      "pizza-margarita-napolitana",
      "brioche-frances-clasico",
      "pan-integral-proteico-con-claras-de-huevo",
      "focaccia-de-romero-y-aceite-de-oliva",
      "bollos-de-leche-rellenos-de-chocolate"
    ],
    seoTitle: "Levadura seca instantánea 500 g | RAIAN Foods",
    seoDescription:
      "Levadura seca instantánea RAIAN: Kosher, Halal, sin gluten y apta para veganos. Se mezcla directamente con la harina, sin rehidratar. Ideal para panes, pizzas y bollería.",
    faqs: [
      {
        question: "¿Hay que disolver la levadura instantánea en agua antes de usarla?",
        answer:
          "No. A diferencia de la levadura fresca o la seca tradicional, la levadura instantánea se mezcla directamente con la harina, sin necesidad de rehidratarla previamente."
      },
      {
        question: "¿Qué dosis de levadura instantánea debo usar?",
        answer:
          "La dosis recomendada varía entre el 1% y el 1,5% sobre el peso de la harina, según el tipo de masa y el tiempo de fermentación deseado."
      },
      {
        question: "¿Es apta para veganos?",
        answer:
          "Sí. Es un producto vegetal que conviene para regímenes veganos y vegetarianos, y además está certificada Kosher y Halal."
      },
      {
        question: "¿Contiene gluten?",
        answer:
          "La levadura en sí no contiene gluten. Aun así, ten en cuenta que se usa habitualmente con harinas de trigo u otros cereales que sí lo contienen."
      }
    ],
    certifications: [
      {
        name: "Halal",
        issuer: "Lallemand Ibérica, SA",
        description: "Producto certificado Halal según la documentación técnica del fabricante.",
        badge: "halal"
      },
      {
        name: "Kosher",
        issuer: "Lallemand Ibérica, SA",
        description: "Producto certificado Kosher según la documentación técnica del fabricante.",
        badge: "kosher"
      },
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ]
  },
  {
    slug: "azucar-perlado",
    name: "Azúcar perlado",
    shortDescription: "Azúcar cristalizado en grano grueso que resiste el horno sin fundirse.",
    description:
      "Azúcar perlado de grano grueso seleccionado para decoración de bollería y repostería. Fabricado por Azúcares Ros (Valencia), resiste las temperaturas habituales de horno sin fundirse, lo que garantiza un acabado crujiente y visual en gofres belgas, bollos, brioches y cualquier pieza de bollería.",
    category: "Azúcares y endulzantes",
    tags: ["azúcar perlado", "decoración bollería", "gofres", "sin gluten", "vegano"],
    uses: [
      "Decoración exterior de bollería y panes dulces",
      "Integración en masa de gofres belgas",
      "Cobertura crujiente de bollos, brioches y magdalenas",
      "Relleno entre capas en kouign-amann y pasteles hojaldrados",
      "Acabado crujiente en chouquettes y napolitanas"
    ],
    dietFilters: ["Sin gluten", "Vegano"],
    mainImage: {
      src: "/images/products/azucar-perlado-main.svg",
      alt: "Azúcar perlado RAIAN en un cuenco de cerámica",
      label: "Imagen principal",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Azúcar perlado RAIAN"),
    nutrition: [
      { label: "Valor energético", value: "1700 kJ / 400 kcal" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "99,8 g" },
      { label: "De los cuales azúcares", value: "99,8 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria según el Reglamento (UE) n.° 1169/2011.",
    howToUse: [
      "Espolvorear sobre la superficie de la masa antes de hornear.",
      "Para gofres belgas, incorporar directamente a la masa antes de la fermentación final.",
      "En chouquettes y bollería, cubrir generosamente la superficie antes de meter al horno.",
      "La cantidad habitual es de 5-10 g por pieza o 80 g por cada 500 g de masa para gofres."
    ],
    technicalSheet: technicalSheetFor("Azúcar perlado", "Azúcar cristalizado en grano grueso", "Sacarosa"),
    conservation: "Conservar en lugar fresco y seco, alejado de la humedad y fuentes de calor.",
    amazonUrl: "https://www.amazon.es/dp/B0H6XXB2GT",
    amazonAsin: "B0H6XXB2GT",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0H6XXB2GT",
    relatedSlugs: ["levadura-instantanea", "harina-de-almendra"],
    recipeSlugs: [
      "gofres-belgas-clasicos-con-azucar-perlado",
      "bollos-suizos-con-azucar-perlado",
      "pan-de-leche-con-costra-de-azucar-perlado",
      "brioche-trenzado-con-azucar-perlado",
      "chouquettes-francesas-con-azucar-perlado",
      "roscon-de-aniversario-con-azucar-perlado",
      "kouign-amann-con-azucar-perlado",
      "panecillos-vieneses-con-azucar-perlado",
      "trenza-de-canela-y-azucar-perlado",
      "croissants-rellenos-con-azucar-perlado",
      "magdalenas-con-azucar-perlado-y-limon",
      "pain-au-lait-con-azucar-perlado",
      "stollen-navideno-con-azucar-perlado",
      "mini-brioches-individuales-con-azucar-perlado",
      "tarta-de-masa-hojaldrada-con-azucar-perlado",
      "donuts-caseros-con-azucar-perlado",
      "napolitanas-de-chocolate-con-azucar-perlado",
      "kugelhopf-alsaciano-con-azucar-perlado",
      "galletas-de-mantequilla-con-azucar-perlado"
    ],
    seoTitle: "Azúcar perlado 500 g | RAIAN Foods",
    seoDescription:
      "Azúcar perlado RAIAN: grano grueso que resiste el horno sin fundirse. Ideal para gofres belgas, bollos, brioches y bollería. Sin gluten. Apto para veganos.",
    faqs: [
      {
        question: "¿Por qué el azúcar perlado no se funde en el horno?",
        answer:
          "El azúcar perlado tiene una granulometría especial y mayor masa que el azúcar convencional, lo que eleva su punto de fusión efectivo en hornos domésticos y de obrador (hasta ~200 °C), manteniéndose crujiente tras el horneado."
      },
      {
        question: "¿Se puede usar el azúcar perlado dentro de la masa o solo encima?",
        answer:
          "Puede usarse de las dos formas. Integrado en la masa de gofres belgas queda caramelizado en la superficie de la gofrera; espolvoreado por encima de bollería antes de hornear, mantiene la forma y aporta textura crujiente."
      },
      {
        question: "¿Es apto para celíacos?",
        answer:
          "El azúcar perlado RAIAN no contiene gluten en su composición. No obstante, si tienes celiaquía, comprueba siempre el etiquetado del lote concreto por posible contaminación cruzada en el proceso de envasado."
      },
      {
        question: "¿Cuánto azúcar perlado se usa por pieza de bollería?",
        answer:
          "La cantidad habitual es de 5-10 g por pieza (bollo, magdalena) y de unos 80 g por 500 g de masa en gofres belgas al incorporarlo dentro. Para las chouquettes francesas se recomienda cubrir generosamente la superficie."
      }
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ]
  },
  {
    slug: "flor-de-hibisco",
    name: "Flor de hibisco",
    shortDescription:
      "Flor de hibisco seca de alta calidad, perfecta para preparar infusiones naturales con un color rojo intenso y sabor afrutado y ligeramente ácido.",
    description:
      "La flor de hibisco (hibisco) es una de las infusiones más populares del mundo por su intenso color rojo rubí, su aroma floral y su sabor afrutado con un toque ácido natural. Se elabora únicamente con pétalos de hibisco secos, sin aditivos ni aromas artificiales. Puede tomarse en caliente o en frío como agua fresca, y combina perfectamente con jengibre, menta o canela. Rica en antioxidantes y vitamina C.",
    category: "Infusiones y plantas",
    tags: ["Infusión", "Hibisco", "Flor de hibisco", "Sin cafeína", "Natural", "Antioxidante"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido", "Sin cafeína"],
    highlights: [
      "100% flor de hibisco seca, sin mezclas ni añadidos",
      "Color rojo rubí intenso, natural del hibisco",
      "Rica en antioxidantes y vitamina C",
      "Sin cafeína, apta para tomar a cualquier hora"
    ],
    mainImage: {
      src: "/images/products/flor-de-hibisco-main.png",
      alt: "Bolsa de flor de hibisco (hibisco) seca RAIAN",
      label: "Flor de hibisco",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Flor de hibisco"),
    uses: [
      "Infusión caliente sola o con miel.",
      "Agua fresca de jamaica fría con azúcar o edulcorante.",
      "Base para refrescos y cócteles sin alcohol.",
      "Combinada con jengibre, canela o menta.",
      "Colorante natural para postres y gelatinas."
    ],
    howToUse: [
      "Hervir agua y retirar del fuego.",
      "Añadir 5-8 g de flor de hibisco por 500 ml (1 taza generosa).",
      "Dejar reposar 5-8 minutos tapado.",
      "Colar y endulzar al gusto.",
      "Para agua fresca: preparar el doble de concentración y añadir agua fría o hielo."
    ],
    technicalSheet: technicalSheetFor("Flor de hibisco", "Planta seca para infusión", "Flor de hibisco (Hibiscus sabdariffa) seca 100%"),
    nutrition: [
      { label: "Valor energético", value: "37 kcal / 155 kJ" },
      { label: "Grasas", value: "0,7 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "7,7 g" },
      { label: "De los cuales azúcares", value: "1,5 g" },
      { label: "Fibra alimentaria", value: "2,5 g" },
      { label: "Proteínas", value: "1,1 g" },
      { label: "Sal", value: "0,02 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria.",
    conservation: "Conservar en lugar fresco, seco y alejado de la luz directa. Cerrar bien el envase tras cada uso.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["inulina-de-agave", "gelatina-neutra-bovina", "gelatina-neutra-porcina"],
    recipeSlugs: [
      "infusion-de-hibisco-clasica-en-caliente",
      "agua-fresca-de-hibisco-fria-agua-de-jamaica",
      "gelatina-de-hibisco-con-miel",
      "sirope-de-hibisco-para-cocteles-y-postres",
      "te-helado-de-hibisco-con-jengibre-y-menta",
      "limonada-rosa-de-hibisco-con-naranja",
      "kombucha-de-hibisco-casera",
      "vinagreta-de-hibisco-para-ensaladas",
      "mermelada-de-hibisco-con-jengibre",
      "mousse-de-hibisco-con-nata",
      "panna-cotta-de-hibisco",
      "sorbet-de-hibisco-y-naranja",
      "tarta-mousse-de-hibisco-sin-horno",
      "bizcocho-de-hibisco-con-glaseado-rosa",
      "magdalenas-de-hibisco-con-pepitas-de-chocolate-blanco",
      "smoothie-de-hibisco-con-frutos-rojos",
      "kefir-de-agua-con-hibisco",
      "agua-detox-de-hibisco-y-pepino",
      "shots-de-hibisco-y-jengibre-concentrados",
      "coctel-sin-alcohol-de-hibisco-y-agua-con-gas",
      "granita-de-hibisco-con-menta",
      "helado-cremoso-de-hibisco",
      "caramelos-de-hibisco-artesanales",
      "gominolas-de-hibisco-caseras",
      "paletas-heladas-de-hibisco-y-coco",
      "te-frio-hibisco-y-manzana",
      "ponche-navideno-de-hibisco-sin-alcohol",
      "horchata-de-hibisco-y-arroz",
      "vinagre-de-hibisco-artesanal",
      "infusion-de-hibisco-con-especias-navidenas"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Flor de hibisco (hibisco) seca | Infusión natural RAIAN",
    seoDescription:
      "Flor de hibisco seca RAIAN. Infusión 100% natural con color rojo intenso, sabor afrutado y rico en antioxidantes. Sin cafeína, perfecta en caliente o fría.",
    faqs: [
      {
        question: "¿Qué es el xilitol?",
        answer:
          "El xilitol es un edulcorante natural de bajo índice glucémico (IG 7 frente al IG 65 del azúcar) extraído principalmente de la madera de abedul. Tiene el mismo poder endulzante que el azúcar común pero un 40 % menos de calorías. Es ampliamente usado en dietas bajas en azúcar, dietas para diabéticos y en productos de salud bucodental."
      },
      {
        question: "¿El xilitol es apto para diabéticos?",
        answer:
          "El xilitol tiene un índice glucémico muy bajo (IG 7) y no provoca picos de insulina significativos. Muchas personas con diabetes lo utilizan como sustituto del azúcar, aunque siempre es recomendable consultarlo con el médico o nutricionista antes de incorporarlo de forma habitual."
      },
      {
        question: "¿Cuánto xilitol se usa en lugar de azúcar? (Tabla de equivalencias)",
        answer:
          "La relación es 1:1 con el azúcar en peso y en volumen: 100 g de azúcar = 100 g de xilitol, 1 cucharada de azúcar = 1 cucharada de xilitol, 1 taza de azúcar = 1 taza de xilitol. No necesitas ajustar cantidades. Comparativa calórica: 100 g de azúcar aportan ~387 kcal, 100 g de xilitol aportan ~240 kcal (un 38 % menos). En cuanto al índice glucémico: azúcar IG 65, xilitol IG 7. Dosis diaria habitual en adultos: hasta 40–50 g/día en varias tomas. Se recomienda empezar con 15–20 g/día e ir aumentando progresivamente para que el organismo se adapte. Superar 30–40 g de golpe puede causar efecto laxante leve en personas sensibles. IMPORTANTE: tóxico para perros y mascotas."
      },
      {
        question: "¿Se puede calentar el xilitol?",
        answer:
          "Sí, el xilitol es estable al calor y puede usarse en horneado, repostería y cocción. Sin embargo, no carameliza igual que el azúcar, por lo que los resultados visuales pueden ser algo distintos."
      },
      {
        question: "¿El xilitol es bueno para los dientes?",
        answer:
          "Sí, el xilitol tiene propiedades reconocidas para la salud bucodental. Inhibe el crecimiento de las bacterias causantes de la caries (especialmente Streptococcus mutans) y es el edulcorante más utilizado en chicles y caramelos sin azúcar precisamente por este motivo."
      },
      {
        question: "¿Es tóxico para mascotas?",
        answer:
          "Sí, el xilitol es muy tóxico para perros y otros animales domésticos. Incluso pequeñas cantidades pueden provocar una bajada brusca de azúcar en sangre o daño hepático. Guárdalo siempre fuera de su alcance y nunca se lo des."
      }
    ]
  },
  {
    slug: "xilitol",
    name: "Xilitol",
    shortDescription:
      "Edulcorante natural de abedul con el mismo poder que el azúcar pero un 40 % menos de calorías e índice glucémico ultra bajo (IG 7). Perfecto para repostería, bebidas y cocina sin azúcar.",
    description:
      "El xilitol es un alcohol de azúcar de origen natural extraído de la corteza de abedul. Endulza exactamente igual que el azúcar blanco (relación 1:1) pero aporta un 40 % menos de calorías y tiene un índice glucémico de solo 7, frente al 65 del azúcar común. No provoca picos de insulina, lo que lo convierte en el edulcorante preferido para dietas bajas en azúcar, dietas cetogénicas y personas con diabetes. Además, tiene propiedades probadas para la salud bucodental: inhibe el crecimiento de bacterias cariogénicas como el Streptococcus mutans.",
    category: "Azúcares y endulzantes",
    tags: ["Edulcorante", "Xilitol", "Sin azúcar", "Bajo índice glucémico", "Keto", "Repostería", "1 kg"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido", "Bajo en carbohidratos"],
    highlights: [
      "Mismo poder endulzante que el azúcar, relación 1:1",
      "40 % menos calorías que el azúcar",
      "Índice glucémico ultra bajo: IG 7 (azúcar = IG 65)",
      "Propiedades reconocidas para la salud bucodental"
    ],
    mainImage: {
      src: "/images/products/xilitol-main.png",
      alt: "Bote de xilitol RAIAN 1 kg",
      label: "Xilitol 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Xilitol"),
    uses: [
      "Sustituto directo del azúcar en repostería casera (1:1).",
      "Bebidas calientes y frías sin azúcar.",
      "Recetas keto y bajas en carbohidratos.",
      "Mermeladas y conservas sin azúcar añadido.",
      "Salsas, aderezos y preparaciones saladas que llevan un toque dulce."
    ],
    howToUse: [
      "Equivalencia con azúcar: 1:1 en peso y volumen. 100 g azúcar = 100 g xilitol. 1 cucharada = 1 cucharada. 1 taza = 1 taza.",
      "Comparativa calórica: azúcar ~387 kcal/100 g · xilitol ~240 kcal/100 g (38 % menos).",
      "Índice glucémico: azúcar IG 65 · xilitol IG 7 (sin picos de insulina).",
      "Se disuelve fácilmente tanto en frío como en caliente. Apto para hornear, aunque no carameliza igual que el azúcar.",
      "Dosis habitual: empezar con 15–20 g/día e ir aumentando. Máximo recomendado: 40–50 g/día en varias tomas. Superar 30–40 g de golpe puede causar efecto laxante leve.",
      "IMPORTANTE: tóxico para perros y mascotas. Guardar siempre fuera de su alcance."
    ],
    technicalSheet: technicalSheetFor("Xilitol", "Edulcorante (alcohol de azúcar)", "Xilitol (E967)"),
    nutrition: [
      { label: "Valor energético", value: "240 kcal / 1004 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "100 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten.",
    conservation: "Conservar en lugar fresco y seco, alejado de la humedad. Cerrar bien el envase tras cada uso.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["inulina-de-agave", "dextrosa", "glucosa"],
    recipeSlugs: [
      "bizcocho-esponjoso-con-xilitol",
      "galletas-de-mantequilla-con-xilitol",
      "magdalenas-de-limon-con-xilitol",
      "brownies-de-chocolate-con-xilitol",
      "tarta-de-queso-con-xilitol-al-horno",
      "cheesecake-de-fresas-sin-horno-con-xilitol",
      "limonada-clasica-con-xilitol",
      "cacao-caliente-con-xilitol",
      "batido-proteico-de-platano-con-xilitol",
      "mermelada-de-fresa-con-xilitol",
      "helado-de-vainilla-con-xilitol",
      "salsa-de-caramelo-sin-azucar-con-xilitol",
      "tortitas-americanas-con-xilitol",
      "crepes-dulces-con-xilitol",
      "muffins-de-arandanos-con-xilitol",
      "granola-crujiente-con-xilitol",
      "yogur-griego-con-xilitol-y-frutos-rojos",
      "natillas-de-vainilla-con-xilitol",
      "flan-de-huevo-con-xilitol",
      "gelatina-de-naranja-con-xilitol",
      "caramelos-de-menta-con-xilitol",
      "chocolate-caliente-especiado-con-xilitol",
      "bebida-isotonica-casera-con-xilitol",
      "tarta-de-manzana-sin-azucar-con-xilitol",
      "bizcocho-de-zanahoria-sin-gluten-con-xilitol",
      "mousse-de-chocolate-vegana-con-xilitol",
      "panna-cotta-de-coco-con-xilitol",
      "cookies-de-avena-y-pepitas-chocolate-con-xilitol",
      "horchata-de-chufa-con-xilitol",
      "bizcochos-de-soletilla-sin-azucar-con-xilitol",
      "compota-de-ciruela-sin-azucar-con-xilitol",
      "barrita-energetica-de-avena-con-xilitol"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Xilitol 1 kg | Edulcorante natural sin azúcar | RAIAN",
    seoDescription:
      "Xilitol RAIAN 1 kg. Edulcorante natural de abedul con IG 7, mismo poder que el azúcar y un 40 % menos de calorías. Ideal para repostería keto y dietas sin azúcar.",
    faqs: [
      {
        question: "¿Qué es la flor de hibisco y para qué sirve?",
        answer:
          "La flor de hibisco (Hibiscus sabdariffa) es una planta tropical cuyos pétalos secos se usan para hacer infusiones de color rojo rubí intenso, con sabor afrutado y ligeramente ácido. Es conocida en todo el mundo como agua de jamaica, té de hibisco o flor de visco. Se usa tanto en caliente como en frío, y es muy popular también para preparar gelatinas, siropes y limonadas naturales."
      },
      {
        question: "¿Cómo se prepara la infusión de hibisco?",
        answer:
          "Hierve agua y retírala del fuego. Añade 5–8 g de flor de hibisco por cada 500 ml (aproximadamente una cuchara sopera colmada). Tapa y deja reposar 5–8 minutos: más tiempo da un sabor más intenso y ácido. Cuela y endulza al gusto con miel o azúcar. Para tomarla fría, prepara la infusión más concentrada y añade agua fría o hielo."
      },
      {
        question: "¿Cómo se hace gelatina con flor de hibisco?",
        answer:
          "Prepara 600 ml de infusión de hibisco bien cargada (12 g de flor). Hidrata 10 g de gelatina neutra en polvo RAIAN en 100 ml de la infusión fría durante 2 minutos. Calienta el resto de la infusión a 60–70 °C (sin hervir), disuelve la gelatina hidratada removiendo bien, endulza con miel, vierte en moldes y refrigera un mínimo de 3 horas. El resultado es una gelatina de color rojo rubí natural espectacular, sin ningún colorante artificial."
      },
      {
        question: "¿Qué propiedades tiene la flor de hibisco?",
        answer:
          "El hibisco es rico en antocianinas (los pigmentos que le dan su color rojo), ácido hibísico, vitamina C y flavonoides. Se le atribuyen propiedades antioxidantes, diuréticas (ayuda a eliminar líquidos) y se ha estudiado su efecto positivo sobre la presión arterial y el colesterol en el contexto de una dieta equilibrada. Es una planta con tradición milenaria en fitoterapia. Sin cafeína, se puede tomar a cualquier hora."
      },
      {
        question: "¿Tiene efecto diurético el hibisco?",
        answer:
          "Sí, el hibisco tiene un reconocido efecto diurético suave, lo que lo hace popular en dietas de control de peso y depuración. Favorece la eliminación de líquidos de forma natural y ayuda a reducir la retención de agua. Si tomas medicación para la presión arterial o diuréticos prescritos, consulta con tu médico antes de tomarlo de forma habitual."
      },
      {
        question: "¿Tiene cafeína la flor de hibisco?",
        answer:
          "No. La flor de hibisco no contiene cafeína. Es una infusión apta para tomar a cualquier hora del día, incluida la noche, y es perfecta para personas que quieren reducir su consumo de cafeína sin renunciar a una bebida caliente o fría con mucho sabor."
      },
      {
        question: "¿Para qué más se puede usar aparte de la infusión?",
        answer:
          "Su color rojo natural la convierte en un ingrediente muy versátil: sirope para cócteles sin alcohol, limonadas rosas, gelatinas caseras, agua fresca (agua de jamaica), colorante natural para postres y mermeladas. Combina muy bien con jengibre, menta, canela y cítricos."
      }
    ]
  },
  {
    slug: "eritritol",
    name: "Eritritol",
    shortDescription:
      "Edulcorante natural con índice glucémico 0 y prácticamente 0 calorías. Poder endulzante del 70 % del azúcar: usa 130 g por cada 100 g de azúcar. Ideal para repostería keto, diabéticos y dietas sin azúcar.",
    description:
      "El eritritol (E968) es un poliol de origen natural obtenido por fermentación de glucosa. Fabricado por Baolingbao Biology Co., Ltd. (BLB) con una pureza ≥ 99,5 % en base seca, cumple el Reglamento (UE) n.º 231/2012 y los estándares USP32/EP7.0/FCC. Con un índice glucémico de 0 y prácticamente 0 calorías (0,2 kcal/g frente a las 4 kcal/g del azúcar), es el edulcorante preferido en dietas cetogénicas, bajas en carbohidratos y para personas con diabetes. No transgénico (non-GMO confirmado), sin alérgenos y libre de E. coli, Salmonella y Listeria. A diferencia del xilitol, el eritritol es seguro para perros. No provoca efecto laxante a las dosis habituales de uso culinario y no deja sabor residual amargo.",
    category: "Azúcares y endulzantes",
    tags: ["Eritritol", "Edulcorante", "Sin azúcar", "Keto", "IG 0", "0 calorías", "Repostería", "500 g"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido", "Bajo en carbohidratos"],
    highlights: [
      "Índice glucémico 0 — sin picos de insulina",
      "Prácticamente 0 calorías (0,2 kcal/g, un 96 % menos que el azúcar)",
      "100 g azúcar = 130 g eritritol (×1,3)",
      "No provoca efecto laxante a dosis normales",
      "Seguro para perros (a diferencia del xilitol)"
    ],
    mainImage: {
      src: "/images/products/eritritol-main.png",
      alt: "Bolsa de eritritol RAIAN 500 g",
      label: "Eritritol 500 g",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Eritritol"),
    uses: [
      "Repostería sin azúcar: bizcochos, galletas, magdalenas, tartas.",
      "Bebidas: limonadas, chocolate caliente, batidos, horchata.",
      "Helados, sorbetes y granitas sin azúcar.",
      "Mermeladas y conservas sin azúcar añadido.",
      "Dietas keto, cetogénicas y bajas en carbohidratos."
    ],
    howToUse: [
      "Equivalencia con azúcar: 100 g azúcar = 130 g eritritol (multiplica por 1,3).",
      "1 cucharada de azúcar = 1,3 cucharadas de eritritol. 1 taza de azúcar = 1,3 tazas de eritritol.",
      "Comparativa calórica: azúcar ~387 kcal/100 g · eritritol ~20 kcal/100 g (96 % menos).",
      "Índice glucémico: azúcar IG 65 · eritritol IG 0 (sin impacto en glucemia).",
      "Puede cristalizar al enfriarse en preparaciones con alta concentración — es normal y no afecta al sabor. Calentar ligeramente para re-disolver.",
      "Sin efecto laxante a dosis habituales. Cantidades muy elevadas (>50 g de golpe) pueden causar leve malestar en personas muy sensibles.",
      "Seguro para perros (a diferencia del xilitol)."
    ],
    technicalSheet: technicalSheetFor("Eritritol", "Edulcorante (poliol)", "Eritritol (E968)"),
    nutrition: [
      { label: "Valor energético", value: "20 kcal / 84 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "100 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Polialcoholes", value: "100 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten.",
    conservation: "Conservar por debajo de 40 °C con humedad relativa < 70 %. Mantener en lugar fresco, seco y alejado de la luz solar directa. Cerrar bien el envase tras cada uso. Vida útil: 36 meses desde la fecha de fabricación.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["xilitol", "inulina-de-agave", "dextrosa"],
    recipeSlugs: [
      "bizcocho-esponjoso-sin-azucar-con-eritritol",
      "galletas-mantequilla-sin-azucar-con-eritritol",
      "magdalenas-naranja-sin-azucar-con-eritritol",
      "tarta-queso-sin-azucar-con-eritritol",
      "brownies-chocolate-sin-azucar-con-eritritol",
      "cheesecake-limon-sin-horno-con-eritritol",
      "carrot-cake-sin-azucar-con-eritritol",
      "muffins-arandanos-sin-azucar-con-eritritol",
      "polvorones-sin-azucar-con-eritritol",
      "limonada-sin-azucar-con-eritritol",
      "chocolate-caliente-sin-azucar-con-eritritol",
      "batido-vainilla-sin-azucar-con-eritritol",
      "horchata-chufa-sin-azucar-con-eritritol",
      "mermelada-fresa-sin-azucar-con-eritritol",
      "mermelada-naranja-amarga-sin-azucar-con-eritritol",
      "salsa-caramelo-sin-azucar-con-eritritol",
      "compota-manzana-sin-azucar-con-eritritol",
      "helado-vainilla-sin-azucar-con-eritritol",
      "sorbete-fresa-sin-azucar-con-eritritol",
      "granita-limon-sin-azucar-con-eritritol",
      "mousse-chocolate-sin-azucar-con-eritritol",
      "panna-cotta-coco-sin-azucar-con-eritritol",
      "natillas-vainilla-sin-azucar-con-eritritol",
      "flan-sin-azucar-con-eritritol",
      "granola-keto-sin-azucar-con-eritritol",
      "barrita-avena-sin-azucar-con-eritritol",
      "polo-yogur-fresa-sin-azucar-con-eritritol",
      "cookies-chocolate-nueces-sin-azucar-con-eritritol",
      "bizcocho-limon-amapola-sin-azucar-con-eritritol",
      "agua-frutas-sin-azucar-con-eritritol",
      "cacao-frio-proteico-sin-azucar-con-eritritol",
      "tarta-manzana-sin-azucar-con-eritritol"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary" as const
      }
    ],
    seoTitle: "Eritritol 500 g | Edulcorante 0 calorías IG 0 | RAIAN Foods",
    seoDescription:
      "Eritritol RAIAN: índice glucémico 0, prácticamente 0 calorías. 100 g azúcar = 130 g eritritol. Ideal para repostería keto, diabéticos y dietas sin azúcar. Sin gluten. Vegano.",
    faqs: [
      {
        question: "¿Qué es el eritritol?",
        answer:
          "El eritritol (E968) es un poliol (alcohol de azúcar) de origen natural obtenido por fermentación de glucosa. Endulza aproximadamente un 70 % de lo que endulza el azúcar, tiene un índice glucémico de 0, prácticamente 0 calorías (0,2 kcal/g) y no provoca picos de insulina. Es uno de los edulcorantes más usados en repostería keto y dietas sin azúcar."
      },
      {
        question: "¿Cuánto eritritol equivale al azúcar? (Tabla de equivalencias)",
        answer:
          "El eritritol endulza el 70 % de lo que endulza el azúcar, por lo que necesitas un poco más. Equivalencia: 100 g azúcar = 130 g eritritol. 50 g azúcar = 65 g eritritol. 1 cucharada azúcar (12 g) = 1,3 cucharadas eritritol (16 g). 1 taza azúcar (200 g) = 1,3 tazas eritritol (260 g). Comparativa calórica: 100 g de azúcar = ~387 kcal · 100 g de eritritol = ~20 kcal (96 % menos). Índice glucémico: azúcar IG 65 · eritritol IG 0."
      },
      {
        question: "¿El eritritol es apto para diabéticos?",
        answer:
          "El eritritol tiene un índice glucémico de 0 y no eleva la glucosa en sangre ni estimula la secreción de insulina, lo que lo convierte en uno de los edulcorantes más seguros para personas con diabetes. No obstante, siempre es recomendable consultarlo con el médico o nutricionista antes de incorporarlo de forma habitual."
      },
      {
        question: "¿El eritritol tiene efecto laxante como el xilitol?",
        answer:
          "No a dosis normales. El eritritol se absorbe mayoritariamente en el intestino delgado y se excreta sin metabolizar por la orina, por lo que llega muy poco al colon (donde se produciría el efecto laxante). Solo cantidades muy elevadas (más de 50 g de golpe) podrían causar leve malestar digestivo en personas muy sensibles. Es el poliol mejor tolerado por el sistema digestivo."
      },
      {
        question: "¿El eritritol es seguro para perros?",
        answer:
          "Sí. A diferencia del xilitol, el eritritol no es tóxico para perros ni mascotas. Es una diferencia importante si tienes animales en casa, ya que el xilitol sí es extremadamente peligroso para ellos incluso en pequeñas cantidades."
      },
      {
        question: "¿Por qué cristaliza el eritritol al enfriarse?",
        answer:
          "El eritritol tiene una tendencia natural a cristalizar cuando la solución se concentra y se enfría. Es una característica química normal del producto, no un defecto. Si ocurre en tu receta (por ejemplo en una mermelada o un caramelo), puedes calentarla suavemente para que los cristales se disuelvan. Mezclar eritritol con otros edulcorantes como la inulina o la alulosa reduce esta tendencia."
      }
    ]
  },
  {
    slug: "goma-xantana",
    name: "Goma xantana",
    shortDescription:
      "Espesante y estabilizante natural sin gluten, imprescindible en repostería sin gluten, salsas, helados y emulsiones. Actúa desde 0,1 % de la cantidad total.",
    description:
      "La goma xantana (E415) es un polisacárido natural producido por fermentación de la bacteria Xanthomonas campestris. Es el aditivo alimentario espesante más versátil del mercado: actúa en cantidades mínimas (0,1–0,5 % del peso total), es estable en frío y en caliente, resiste la congelación y el ciclo de descongelación, y funciona igual en medio ácido que en neutro. En repostería sin gluten es insustituible: aporta la elasticidad y la cohesión que el gluten daría de forma natural, logrando masas que no se desmigan. En cocina profesional se usa para espesar salsas, gelificar líquidos, estabilizar emulsiones y dar textura a helados y sorbetes sin añadir calorías significativas.",
    category: "Espesantes y estabilizantes",
    tags: ["Goma xantana", "Espesante", "Sin gluten", "E415", "Repostería", "Salsas", "Helados", "100 g"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: [
      "Sin gluten: imprescindible en masas y repostería sin gluten",
      "Actúa desde 0,1 g por cada 100 g de mezcla",
      "Estable en frío, caliente y ciclos de congelación-descongelación",
      "Sin sabor ni color propios — no altera el sabor del plato"
    ],
    mainImage: {
      src: "/images/products/goma-xantana-main.png",
      alt: "Bote de goma xantana RAIAN 100 g",
      label: "Goma xantana 100 g",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Goma xantana"),
    uses: [
      "Repostería sin gluten: pan, bizcochos, galletas, pizza.",
      "Espesar salsas, cremas y caldos.",
      "Estabilizar vinagretas y emulsiones.",
      "Mejorar la textura de helados y sorbetes.",
      "Espesar batidos proteicos y bebidas vegetales.",
      "Cocina de vanguardia: esferificaciones y gelificaciones."
    ],
    howToUse: [
      "Medir con precisión: entre 0,1 g y 0,5 g por cada 100 g de mezcla (1–5 g por kg).",
      "Para masas sin gluten: usar 1–2 g por cada 100 g de harina sin gluten.",
      "Para salsas y cremas: añadir 0,1–0,3 g por 100 ml y batir bien.",
      "Para helados: incorporar 0,2–0,5 g por 100 ml antes de turbinar.",
      "Mezclar siempre en seco con los demás polvos antes de añadir líquido — evita grumos.",
      "Una báscula de precisión (0,1 g) es imprescindible para dosificar correctamente."
    ],
    technicalSheet: technicalSheetFor("Goma xantana", "Espesante y estabilizante (E415)", "Goma xantana (Xanthomonas campestris)"),
    nutrition: [
      { label: "Valor energético", value: "10 kcal / 42 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "6 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "67 g" },
      { label: "Proteínas", value: "7 g" },
      { label: "Sal", value: "7 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten (apta para celíacos). Puede estar producida en instalaciones que manejan soja.",
    conservation: "Conservar en lugar fresco y seco, alejado de la humedad. Cerrar bien el envase tras cada uso — la goma xantana absorbe la humedad del ambiente.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["harina-de-almendra", "inulina-de-agave", "gelatina-neutra-bovina"],
    recipeSlugs: [
      "pan-blanco-sin-gluten-con-goma-xantana",
      "pizza-sin-gluten-con-goma-xantana",
      "tortillas-de-maiz-sin-gluten-con-goma-xantana",
      "pasta-fresca-sin-gluten-con-goma-xantana",
      "brioche-sin-gluten-con-goma-xantana",
      "bechamel-sin-gluten-con-goma-xantana",
      "salsa-de-tomate-espesa-con-goma-xantana",
      "mayonesa-estabilizada-con-goma-xantana",
      "salsa-teriyaki-espesa-con-goma-xantana",
      "helado-de-fresa-sin-azucar-con-goma-xantana",
      "sorbete-de-limon-sin-heladera-con-goma-xantana",
      "crema-de-calabaza-espesa-con-goma-xantana",
      "batido-proteico-espeso-con-goma-xantana",
      "mermelada-baja-en-azucar-con-goma-xantana",
      "natillas-ligeras-sin-almidon-con-goma-xantana",
      "gelatina-de-mango-estabilizada-con-goma-xantana",
      "emulsion-de-vinagreta-con-goma-xantana",
      "aderezo-cesar-sin-gluten-con-goma-xantana",
      "smoothie-de-mango-y-espinacas-espeso-con-goma-xantana",
      "pan-de-molde-sin-gluten-con-goma-xantana",
      "magdalenas-sin-gluten-con-goma-xantana",
      "galletas-de-mantequilla-sin-gluten-con-goma-xantana",
      "tortitas-sin-gluten-con-goma-xantana",
      "crepes-sin-gluten-con-goma-xantana",
      "bizcocho-de-limon-sin-gluten-con-goma-xantana",
      "crema-pastelera-sin-gluten-con-goma-xantana",
      "nata-vegetal-montada-estabilizada-con-goma-xantana",
      "focaccia-sin-gluten-con-goma-xantana",
      "alioli-vegano-estabilizado-con-goma-xantana",
      "gazpacho-espesado-con-goma-xantana"
    ],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Goma xantana 100 g | Espesante sin gluten E415 | RAIAN Foods",
    seoDescription:
      "Goma xantana RAIAN 100 g. Espesante natural E415 sin gluten para repostería, salsas, helados y emulsiones. Actúa desde 0,1 g por cada 100 g de mezcla.",
    faqs: [
      {
        question: "¿Qué es la goma xantana?",
        answer:
          "La goma xantana (E415) es un espesante y estabilizante natural obtenido por fermentación bacteriana. Se usa en cantidades muy pequeñas (0,1–0,5 g por cada 100 g) para espesar, dar cohesión y mejorar la textura de todo tipo de preparaciones, sin aportar sabor ni color."
      },
      {
        question: "¿Para qué sirve la goma xantana en repostería sin gluten?",
        answer:
          "El gluten es lo que da elasticidad y cohesión a las masas tradicionales. Sin él, el pan y los bizcochos se desmigan. La goma xantana replica ese papel: aporta la red estructural que mantiene la masa unida, mejora la esponjosidad y evita que el producto final quede seco o quebradizo. La dosis habitual es 1–2 g por cada 100 g de harina sin gluten."
      },
      {
        question: "¿Cuánta goma xantana se usa?",
        answer:
          "La dosis varía según la aplicación: masas sin gluten (1–2 g/100 g harina), salsas y cremas (0,1–0,3 g/100 ml), helados y sorbetes (0,2–0,5 g/100 ml), vinagretas (0,1–0,2 g/100 ml). Siempre se mide en báscula de precisión (0,1 g) porque excederse da una textura pegajosa o mucilaginosa."
      },
      {
        question: "¿La goma xantana es apta para celíacos?",
        answer:
          "Sí. La goma xantana no contiene gluten y es ampliamente usada precisamente en productos aptos para celíacos. Es uno de los ingredientes básicos de la repostería sin gluten."
      },
      {
        question: "¿Se puede usar en frío y en caliente?",
        answer:
          "Sí, esa es una de sus grandes ventajas frente a otros espesantes. La goma xantana es estable a temperaturas de 0 °C a más de 100 °C, soporta ciclos de congelación y descongelación, y funciona tanto en medios ácidos como neutros. A diferencia del almidón, no pierde eficacia al enfriar o recalentar."
      },
      {
        question: "¿En qué se diferencia de otros espesantes como la maicena o la gelatina?",
        answer:
          "La maicena necesita calor para activarse y pierde parte de su efecto al enfriar. La gelatina es de origen animal y forma geles sólidos. La goma xantana actúa en frío y en caliente, es vegana, no gelifica sino que espesa y estabiliza, y actúa con cantidades hasta 10–20 veces menores que la maicena. Cada espesante tiene su uso ideal; la xantana destaca por su versatilidad y la precisión de sus resultados."
      }
    ]
  },
  {
    slug: "msm",
    name: "MSM — Metilsulfonilmetano",
    shortDescription:
      "Azufre orgánico biodisponible de pureza >99,9 %. Apoya la salud articular, la piel, el cabello y la recuperación muscular. Sin alérgenos, sin GMO, apto para veganos.",
    description:
      "El MSM (metilsulfonilmetano, también conocido como dimetilsulfona) es un compuesto orgánico azufrado de origen natural con una pureza superior al 99,9 %. Es una de las fuentes de azufre biodisponible más estudiadas en nutrición deportiva y salud articular. El azufre es un elemento esencial para la síntesis de colágeno, queratina y glutatión — tres moléculas clave para la salud de las articulaciones, la piel, el cabello, las uñas y el sistema antioxidante del organismo. El MSM RAIAN está fabricado por Hansen Chemicals (China) según el estándar HS60-80MESH, con pureza GC >99,9 %, libre de metales pesados, sin alérgenos, sin GMO, sin aditivos y sin BSE/TSE.",
    category: "Suplementos y complementos",
    tags: ["MSM", "Metilsulfonilmetano", "Azufre orgánico", "Articulaciones", "Colágeno", "Deporte", "Piel", "Vegano", "250 g"],
    dietFilters: ["Sin gluten", "Vegano", "Sin azúcar añadido"],
    highlights: [
      "Pureza >99,9 % (verificada por cromatografía de gases)",
      "Fuente de azufre orgánico biodisponible para síntesis de colágeno",
      "Sin alérgenos · Sin GMO · Sin aditivos · Sin BSE/TSE",
      "Apoya articulaciones, piel, cabello, uñas y recuperación muscular",
      "Soluble en agua — fácil de incorporar en bebidas y batidos"
    ],
    mainImage: {
      src: "/images/products/msm-main.png",
      alt: "Bolsa de MSM metilsulfonilmetano RAIAN 250 g",
      label: "MSM 250 g",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("MSM Metilsulfonilmetano"),
    uses: [
      "Disuelto en agua, zumo o batido (1–3 g/día según necesidad).",
      "Como suplemento diario para la salud articular y el colágeno.",
      "En nutrición deportiva para la recuperación muscular post-entreno.",
      "Para la salud de la piel, el cabello y las uñas.",
      "En combinación con colágeno hidrolizado o vitamina C para potenciar su efecto."
    ],
    howToUse: [
      "Dosis habitual: 1–3 g/día (1/4 a 3/4 de cucharadita rasa).",
      "Disolver en agua, zumo, batido o infusión. El MSM tiene sabor ligeramente amargo — mezclarlo con cítricos lo neutraliza.",
      "Empezar con 500 mg–1 g/día e ir aumentando progresivamente para que el organismo se adapte.",
      "Se puede tomar en cualquier momento del día, con o sin alimentos.",
      "Para uso articular prolongado, los estudios sugieren un mínimo de 12 semanas para valorar resultados.",
      "Conservar en lugar fresco y seco, alejado de la luz. Una vez abierto, cerrar bien el envase."
    ],
    technicalSheet: technicalSheetFor(
      "MSM — Metilsulfonilmetano",
      "Suplemento de azufre orgánico (dimetilsulfona)",
      "Metilsulfonilmetano (C₂H₆O₂S) >99,9 %"
    ),
    nutrition: [
      { label: "Valor energético", value: "0 kcal / 0 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "0 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sal", value: "0 g" },
      { label: "Azufre (S)", value: "34 % (340 mg/g)" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten. Sin GMO. Sin BSE/TSE.",
    conservation: "Conservar en lugar fresco y seco, alejado del calor y la luz directa. Cerrar bien el envase tras cada uso. Vida útil: 4 años desde la fecha de fabricación.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["gelatina-neutra-bovina", "inulina-de-agave", "harina-de-almendra"],
    recipeSlugs: [],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary" as const
      }
    ],
    seoTitle: "MSM Metilsulfonilmetano 250 g | Azufre orgánico >99,9 % | RAIAN",
    seoDescription:
      "MSM (metilsulfonilmetano) RAIAN: azufre orgánico biodisponible de pureza >99,9 %. Para articulaciones, colágeno, piel y recuperación muscular. Sin alérgenos. Vegano.",
    faqs: [
      {
        question: "¿Qué es el MSM (metilsulfonilmetano)?",
        answer:
          "El MSM (metilsulfonilmetano o dimetilsulfona, CAS 67-71-0) es un compuesto orgánico azufrado que se encuentra de forma natural en frutas, verduras, cereales y carnes. Como suplemento se obtiene por síntesis a partir de DMSO, con una pureza superior al 99,9 %. Es una fuente de azufre biodisponible muy bien tolerada por el organismo, sin olor ni sabor intenso en su forma pura."
      },
      {
        question: "¿Para qué sirve el MSM?",
        answer:
          "El azufre del MSM es esencial para la síntesis de colágeno (salud articular y de la piel), queratina (cabello y uñas) y glutatión (principal antioxidante celular). Los estudios clínicos más relevantes lo relacionan con: reducción del dolor e inflamación articular (especialmente en artrosis de rodilla), mejora de la recuperación muscular post-ejercicio, apoyo a la salud de la piel y reducción de marcadores de oxidación celular."
      },
      {
        question: "¿Cuánto MSM se toma al día?",
        answer:
          "La dosis habitual en adultos es de 1 a 3 g/día, repartida en 1 o 2 tomas. Los estudios clínicos más frecuentemente usados emplean 3 g/día (1,5 g mañana + 1,5 g noche) durante 12 semanas. Se recomienda empezar con 500 mg–1 g/día e ir aumentando progresivamente. No existe una dosis máxima establecida, pero dosis superiores a 4–6 g/día no aportan beneficio adicional probado."
      },
      {
        question: "¿Tiene efectos secundarios?",
        answer:
          "El MSM es generalmente muy bien tolerado. A dosis normales (1–3 g/día) los efectos adversos son raros. Algunas personas pueden experimentar leve malestar digestivo al inicio — empezar con dosis bajas y aumentar gradualmente lo minimiza. No se han descrito efectos secundarios graves a las dosis habituales. Como precaución, consultar con médico en caso de embarazo, lactancia o tratamiento anticoagulante (el MSM puede potenciar levemente el efecto de anticoagulantes)."
      },
      {
        question: "¿Cuánto tiempo hay que tomarlo para notar efectos?",
        answer:
          "Para la salud articular los estudios sugieren un mínimo de 12 semanas de uso continuado para valorar resultados. Para la recuperación muscular y la piel algunos usuarios notan mejoría antes, entre 4 y 8 semanas. El MSM no es un analgésico de acción inmediata — actúa de forma gradual apoyando la síntesis de colágeno y reduciendo el estrés oxidativo."
      },
      {
        question: "¿El MSM RAIAN es vegano y sin alérgenos?",
        answer:
          "Sí. El MSM RAIAN (fabricado por Hansen Chemicals, código HS60-80MESH, pureza >99,9 %) está certificado como libre de alérgenos, libre de GMO, libre de aditivos y libre de BSE/TSE. Es apto para veganos y no contiene gluten."
      }
    ]
  },
  {
    slug: "creatina-monohidrato",
    name: "Creatina Monohidrato",
    shortDescription:
      "Creatina monohidrato 200 mesh de pureza 99,5–102 % (base seca), estándar USP. Fabricada por Inner Mongolia ChengXin YongAn Chemical Co., Ltd. Sin impurezas, sin E. coli, sin Salmonella. Ideal para rendimiento deportivo y recuperación muscular.",
    description:
      "La creatina monohidrato es el suplemento deportivo más estudiado y eficaz para mejorar el rendimiento en ejercicios de alta intensidad. Esta creatina 200 mesh está fabricada por Inner Mongolia ChengXin YongAn Chemical Co., Ltd. con una pureza de 99,5–102 % en base seca, cumpliendo la farmacopea USP (USP<621>). Granulometría 200 mesh (≥ 70 % pasa malla 200) que garantiza una disolución rápida y completa. Libre de E. coli, Salmonella y Staphylococcus aureus. Metales pesados por debajo de los límites USP. Sin sabor, sin aroma, ideal para mezclar con agua, zumo o batido de proteína.",
    category: "Suplementos y complementos",
    tags: ["Creatina", "Creatina monohidrato", "Deportes", "Fuerza", "Músculo", "200 mesh", "USP", "500 g"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: [
      "Pureza 99,5–102 % (base seca) · estándar USP",
      "Granulometría 200 mesh — disolución rápida",
      "Libre de E. coli, Salmonella y Staphylococcus aureus",
      "Sin sabor ni aroma — mezcla con cualquier bebida",
      "El suplemento deportivo más respaldado por la ciencia"
    ],
    mainImage: {
      src: "/images/products/creatina-monohidrato-main.png",
      alt: "Bolsa de creatina monohidrato RAIAN 500 g",
      label: "Creatina Monohidrato 500 g",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Creatina Monohidrato"),
    uses: [
      "Suplementación pre o post entreno para mejorar la fuerza y potencia.",
      "Fase de carga y mantenimiento en rutinas de fuerza e hipertrofia.",
      "Recuperación muscular tras ejercicio intenso.",
      "Deportes de equipo y disciplinas explosivas (sprint, natación, ciclismo).",
      "Mezclar con agua, zumo, batido de proteína o cualquier bebida."
    ],
    howToUse: [
      "Dosis de mantenimiento (más habitual): 3–5 g/día, cualquier momento del día.",
      "Fase de carga opcional: 20 g/día repartidos en 4 tomas de 5 g durante 5–7 días, seguidos de 3–5 g/día de mantenimiento.",
      "Disolver 1 cucharadita (≈ 5 g) en 200–300 ml de agua, zumo o batido.",
      "Tomarla junto con carbohidratos o proteína puede mejorar su absorción.",
      "Mantener una buena hidratación (al menos 2 litros de agua al día) durante la suplementación.",
      "No es necesario hacer ciclos de descanso — el uso continuado es seguro y eficaz."
    ],
    technicalSheet: technicalSheetFor("Creatina Monohidrato", "Suplemento deportivo", "Creatina monohidrato (C4H9N3O2·H2O)"),
    nutrition: [
      { label: "Valor energético", value: "0 kcal / 0 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "0 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Creatina", value: "≈ 88 g / 100 g (base húmeda)" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten.",
    conservation: "Conservar en lugar fresco y seco, alejado de la luz intensa y del calor. Mantener el envase bien cerrado. Vida útil: 2 años desde la fecha de fabricación.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["msm", "gelatina-neutra-bovina", "inulina-de-agave"],
    recipeSlugs: [],
    certifications: [],
    seoTitle: "Creatina Monohidrato 200 Mesh | Pureza USP 99,5 % | RAIAN",
    seoDescription:
      "Creatina monohidrato 200 mesh de pureza 99,5–102 % (USP). Sin sabor, sin aroma, disolución rápida. Ideal para fuerza, potencia y recuperación muscular.",
    faqs: [
      {
        question: "¿Qué es la creatina monohidrato?",
        answer:
          "La creatina monohidrato es un compuesto natural que el cuerpo produce en el hígado, riñones y páncreas a partir de los aminoácidos arginina, glicina y metionina. En forma de suplemento, incrementa las reservas de fosfocreatina en el músculo, lo que permite regenerar ATP (energía) más rápidamente durante esfuerzos de alta intensidad y corta duración."
      },
      {
        question: "¿Para qué sirve la creatina?",
        answer:
          "Está respaldada por más de 500 estudios clínicos. Sus beneficios principales son: aumento de la fuerza y potencia muscular, mayor rendimiento en ejercicios explosivos (sprints, levantamiento de pesas, saltos), mejora de la recuperación entre series, y un leve incremento de la masa muscular a largo plazo. También hay investigación prometedora sobre beneficios cognitivos."
      },
      {
        question: "¿Cuánta creatina hay que tomar al día?",
        answer:
          "La dosis de mantenimiento estándar es de 3–5 g/día. Opcionalmente se puede hacer una fase de carga de 20 g/día (4 × 5 g) durante 5–7 días para saturar más rápido el músculo, seguida de 3–5 g/día. Ambas estrategias llevan al mismo nivel de saturación; la carga solo lo acelera."
      },
      {
        question: "¿Cuándo se toma — antes o después de entrenar?",
        answer:
          "El momento exacto importa poco. La creatina actúa por acumulación en el músculo, no de forma aguda. Tomarla justo después del entreno con proteína o carbohidratos puede mejorar levemente su absorción, pero lo más importante es tomarlo de forma consistente cada día, entrenes o no."
      },
      {
        question: "¿La creatina es segura? ¿Daña los riñones?",
        answer:
          "Sí, es segura. Décadas de investigación en adultos sanos no han encontrado efectos adversos en el riñón a las dosis recomendadas (3–5 g/día). Las personas con enfermedad renal preexistente deben consultar con su médico antes de tomarla. El aumento de creatinina en sangre que puede aparecer es una consecuencia esperada del metabolismo de la creatina, no un signo de daño renal."
      },
      {
        question: "¿Esta creatina es vegana y está libre de contaminantes?",
        answer:
          "Sí. La creatina monohidrato RAIAN está fabricada por síntesis química (no de origen animal), por lo que es apta para veganos. Cumple la farmacopea USP y está libre de E. coli, Salmonella, Staphylococcus aureus, y los niveles de metales pesados (plomo, arsénico, mercurio, cadmio) están muy por debajo de los límites legales."
      }
    ]
  },
  {
    slug: "acido-ascorbico",
    name: "Ácido Ascórbico (Vitamina C)",
    shortDescription:
      "Vitamina C pura en polvo cristalino, pureza 99–100,5 % (USP/EP/FCC). Fabricada por Shandong Tianli Pharmaceutical. Antioxidante, potenciador del colágeno y del sistema inmune. Vida útil 36 meses.",
    description:
      "El ácido ascórbico (E300) es la forma pura de la vitamina C, uno de los antioxidantes más estudiados y esenciales para el ser humano. Fabricado por Shandong Tianli Pharmaceutical Co., Ltd. (Shouguang, China) con una pureza de 99,0–100,5 %, cumpliendo las farmacopeas BP2021 / USP43 / FCC12 / EP10 y la normativa E300. En uso alimentario actúa como antioxidante natural que prolonga la vida útil de los alimentos, potenciador del sabor en bebidas ácidas y coadyuvante en la absorción del hierro no hemo. A nivel nutricional, es cofactor imprescindible para la síntesis de colágeno, refuerzo del sistema inmune y reducción del cansancio. Se disuelve fácilmente en agua y es estable al calor moderado.",
    category: "Suplementos y complementos",
    tags: ["Vitamina C", "Ácido ascórbico", "Antioxidante", "Colágeno", "Inmunidad", "E300", "Polvo", "500 g"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: [
      "Pureza 99–100,5 % · estándar USP / EP / FCC",
      "Antioxidante natural (E300) — prolonga la frescura de los alimentos",
      "Potencia la síntesis de colágeno y el sistema inmune",
      "Mejora la absorción del hierro no hemo",
      "Sin alérgenos · Apto para veganos · Vida útil 36 meses"
    ],
    mainImage: {
      src: "/images/products/acido-ascorbico-main.svg",
      alt: "Bolsa de ácido ascórbico (vitamina C) RAIAN 500 g",
      label: "Ácido Ascórbico 500 g",
      available: true,
      fit: "contain"
    },
    gallery: galleryFor("Ácido Ascórbico"),
    uses: [
      "Antioxidante en jugos, mermeladas, conservas y repostería (E300).",
      "Suplemento de vitamina C en batidos, limonadas y bebidas.",
      "Potenciar la absorción del hierro en comidas ricas en este mineral.",
      "Elaboración de vitamina C efervescente casera.",
      "Conservante natural en frutas cortadas para evitar el pardeamiento."
    ],
    howToUse: [
      "Dosis diaria recomendada (UE): 80 mg/día para adultos. Los estudios de soporte inmune y antioxidante usan 200–1000 mg/día.",
      "Referencia por peso corporal: aprox. 1–2 mg/kg/día para mantenimiento general; 5–10 mg/kg/día en situaciones de mayor demanda (estrés, ejercicio intenso, enfermedad). Ejemplo: 70 kg → 70–140 mg/día mantenimiento; hasta 500–700 mg/día en fases de mayor necesidad.",
      "Límite superior seguro (UE/EFSA): 2000 mg/día en adultos. Por encima pueden aparecer molestias digestivas (diarrea osmótica). Dividir la dosis total en 2–3 tomas mejora la absorción, ya que el intestino satura la captación activa a partir de ~200 mg por toma.",
      "Para el sistema inmune (temporada de frío): 500–1000 mg/día repartidos en 2 tomas (mañana y tarde).",
      "Para síntesis de colágeno: tomar junto con gelatina o colágeno hidrolizado — la vitamina C es cofactor imprescindible. 250–500 mg en el mismo momento.",
      "Como antioxidante en alimentos (E300): 0,05–0,1 % del peso total del producto.",
      "Para evitar pardeamiento en frutas cortadas: disolver 1–2 g en 1 litro de agua y sumergir la fruta.",
      "Disolver siempre en agua o zumo antes de tomar — el polvo puro es muy ácido (pH ~2,5). Tomar con las comidas si hay sensibilidad gástrica."
    ],
    technicalSheet: technicalSheetFor("Ácido Ascórbico", "Vitamina / Antioxidante (E300)", "Ácido ascórbico (C6H8O6) · CAS 50-81-7"),
    nutrition: [
      { label: "Valor energético", value: "0 kcal / 0 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "0 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Vitamina C (ácido ascórbico)", value: "≈ 99 g / 100 g" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten.",
    conservation: "Conservar en envase no metálico, protegido de la luz y alejado del calor. Cerrar bien el envase tras cada uso y consumir lo antes posible una vez abierto. Vida útil: 36 meses desde la fecha de fabricación.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["msm", "creatina-monohidrato", "inulina-de-agave"],
    recipeSlugs: [],
    certifications: [],
    seoTitle: "Ácido Ascórbico (Vitamina C) en Polvo | Pureza USP 99 % | RAIAN",
    seoDescription:
      "Vitamina C pura en polvo cristalino, pureza 99–100,5 % (USP/EP/FCC). Antioxidante E300, potencia el colágeno y la inmunidad. Sin alérgenos, apto para veganos.",
    faqs: [
      {
        question: "¿Qué es el ácido ascórbico?",
        answer:
          "El ácido ascórbico es la forma pura y sintética de la vitamina C, con número CAS 50-81-7 y fórmula C6H8O6. Es idéntico a nivel molecular a la vitamina C natural y tiene la misma actividad biológica. Como aditivo alimentario se denomina E300 y se utiliza como antioxidante."
      },
      {
        question: "¿Para qué sirve la vitamina C?",
        answer:
          "La vitamina C es cofactor esencial para la síntesis de colágeno (piel, cartílago, huesos), contribuye al funcionamiento normal del sistema inmune, reduce el cansancio y la fatiga, protege las células frente al estrés oxidativo y mejora la absorción del hierro no hemo de los alimentos vegetales."
      },
      {
        question: "¿Cuánto ácido ascórbico se puede tomar al día y cómo calcularlo por peso?",
        answer:
          "La IDR de la UE es 80 mg/día. Como referencia por peso corporal: 1–2 mg/kg/día para mantenimiento general (70 kg → ~100–140 mg). En situaciones de mayor demanda (estrés, ejercicio intenso, resfriado) se emplean 5–10 mg/kg/día (70 kg → 350–700 mg). Para soporte inmune activo se usan habitualmente 500–1000 mg/día repartidos en 2 tomas. El límite superior seguro (EFSA) es 2000 mg/día en adultos — superarlo puede causar diarrea osmótica. El intestino satura su captación activa a partir de ~200 mg por toma, por lo que dividir la dosis total en 2–3 tomas a lo largo del día maximiza la absorción."
      },
      {
        question: "¿Se puede usar como conservante en mermeladas y conservas?",
        answer:
          "Sí. Como aditivo E300 está autorizado en la UE para uso como antioxidante en una amplia variedad de alimentos. Para mermeladas y conservas caseras se usan dosis de 0,05–0,1 % del peso total. En frutas peladas se disuelven 1–2 g por litro de agua para evitar el pardeamiento enzimático."
      },
      {
        question: "¿El ácido ascórbico es ácido? ¿Puede irritar el estómago?",
        answer:
          "Sí, el ácido ascórbico puro tiene un pH de ~2,5 en solución acuosa. Tomado con el estómago vacío puede causar molestias en personas sensibles. Se recomienda disolver siempre en agua o zumo y tomarlo con las comidas. Si hay sensibilidad gástrica, existe la opción del ascorbato de sodio (vitamina C tamponada, menos ácida)."
      },
      {
        question: "¿El ácido ascórbico RAIAN es vegano y cumple estándares farmacéuticos?",
        answer:
          "Sí. Está fabricado por Shandong Tianli Pharmaceutical Co., Ltd. mediante síntesis química sin ingredientes de origen animal, cumpliendo las farmacopeas BP2021, USP43, FCC12 y EP10, así como la normativa de aditivos alimentarios E300. Sin alérgenos y apto para veganos."
      }
    ]
  },
  {
    slug: "glicina",
    name: "Glicina",
    shortDescription:
      "Aminoácido más simple y abundante del colágeno. Pureza 98,5–101 % (EP 9.0 / E640 / USP / FCC). Fabricada por Shijiazhuang Shixing Amino Acid Co., Ltd. Kosher, Halal, sin alérgenos, sin GMO. Ideal para sueño, colágeno y recuperación.",
    description:
      "La glicina (E640, CAS 56-40-6) es el aminoácido no esencial más sencillo y el más abundante en el colágeno humano. Fabricada por Shijiazhuang Shixing Amino Acid Co., Ltd. (China) con una pureza de 98,5–101 % en base seca, cumpliendo las farmacopeas EP 9.0, USP, FCC y la normativa europea E640 / (UE) n.º 231/2012. Certificada Kosher y Halal, libre de alérgenos, sin GMO, sin irradiación y producida en condiciones GMP. En polvo cristalino blanco, sabor ligeramente dulce, de fácil disolución en agua. Como suplemento apoya la calidad del sueño, la síntesis de colágeno, la salud articular y la recuperación muscular. Como aditivo alimentario se usa como potenciador del sabor, estabilizante y nutriente (E640).",
    category: "Suplementos y complementos",
    tags: ["Glicina", "Aminoácido", "Colágeno", "Sueño", "E640", "USP", "Kosher", "Halal", "500 g"],
    dietFilters: ["Sin gluten", "Vegano"],
    highlights: [
      "Pureza 98,5–101 % · EP 9.0 / E640 / USP / FCC",
      "Apoya la síntesis de colágeno y la salud articular",
      "Mejora la calidad del sueño a 3 g antes de acostarse",
      "Kosher · Halal · Sin alérgenos · Sin GMO",
      "Producida en condiciones GMP · Vida útil 2 años"
    ],
    mainImage: {
      src: "/images/products/glicina-main.png",
      alt: "Bolsa de glicina RAIAN 500 g",
      label: "Glicina 500 g",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Glicina"),
    uses: [
      "Suplemento para mejorar la calidad del sueño (3 g antes de dormir).",
      "Apoyo a la síntesis de colágeno para piel, articulaciones y huesos.",
      "Recuperación muscular post-entreno.",
      "Aditivo alimentario E640: potenciador del sabor en bebidas, caldos y confitería.",
      "Mezclar con batidos de proteína o colágeno para potenciar sus efectos."
    ],
    howToUse: [
      "Para el sueño: 3 g (≈ ½ cucharadita) disueltos en agua o infusión, 30–60 min antes de acostarse.",
      "Para colágeno y articulaciones: 5–10 g/día repartidos en 1–2 tomas, junto con vitamina C.",
      "Para recuperación deportiva: 3–5 g post-entreno mezclados en el batido de proteína.",
      "Como aditivo E640 en alimentos: según la normativa vigente (dosis habitual 0,05–0,2 %).",
      "Disolver siempre en agua u otra bebida. Sabor ligeramente dulce, sin amargor.",
      "Una vez abierto el envase, usar lo antes posible y mantener bien cerrado."
    ],
    technicalSheet: technicalSheetFor("Glicina", "Aminoácido / Aditivo alimentario (E640)", "Glicina (C2H5NO2) · CAS 56-40-6"),
    nutrition: [
      { label: "Valor energético", value: "0 kcal / 0 kJ" },
      { label: "Grasas", value: "0 g" },
      { label: "De las cuales saturadas", value: "0 g" },
      { label: "Hidratos de carbono", value: "0 g" },
      { label: "De los cuales azúcares", value: "0 g" },
      { label: "Fibra alimentaria", value: "0 g" },
      { label: "Proteínas / Aminoácidos", value: "≈ 98,5 g / 100 g" },
      { label: "Sal", value: "0 g" }
    ],
    allergens: "Sin alérgenos de declaración obligatoria. Sin gluten. Kosher y Halal certificado.",
    conservation: "Conservar en lugar fresco y seco (por debajo de 35 °C), en envase bien cerrado. El almacenamiento prolongado puede causar apelmazamiento — es normal y no afecta a la calidad. Una vez abierto, consumir lo antes posible. Vida útil: 2 años desde la fecha de fabricación.",
    amazonUrl: null,
    amazonAsin: pending,
    relatedSlugs: ["creatina-monohidrato", "msm", "gelatina-neutra-bovina"],
    recipeSlugs: [],
    certifications: [],
    seoTitle: "Glicina en Polvo | Aminoácido E640 · Pureza EP 98,5 % | RAIAN",
    seoDescription:
      "Glicina pura en polvo, pureza 98,5–101 % (EP/USP/FCC). Apoya el sueño, el colágeno y la recuperación. Kosher, Halal, sin alérgenos. Apto para veganos.",
    faqs: [
      {
        question: "¿Qué es la glicina?",
        answer:
          "La glicina (E640) es el aminoácido más simple que existe y el componente más abundante del colágeno (≈ 33 % del total). El cuerpo puede sintetizarla, pero en cantidades insuficientes para cubrir todas sus funciones. Se obtiene de forma industrial mediante síntesis química o hidrólisis de proteínas, y es apta para veganos."
      },
      {
        question: "¿Para qué sirve la glicina?",
        answer:
          "Sus principales beneficios estudiados son: mejora de la calidad del sueño (reduce la temperatura corporal central facilitando el sueño profundo), soporte a la síntesis de colágeno (piel, cartílago, huesos, tendones), protección hepática, función como neurotransmisor inhibidor en el sistema nervioso central y reducción del daño muscular post-ejercicio."
      },
      {
        question: "¿Cuánta glicina se toma al día?",
        answer:
          "Para el sueño: 3 g antes de acostarse, respaldados por varios estudios clínicos. Para colágeno y articulaciones: 5–10 g/día. Para uso general como suplemento: 3–5 g/día. Es un aminoácido con un perfil de seguridad excelente; dosis de hasta 90 g/día se han empleado en ensayos clínicos sin efectos adversos graves."
      },
      {
        question: "¿La glicina mejora realmente el sueño?",
        answer:
          "Sí, hay evidencia clínica. Varios estudios (Bannai et al., 2012; Inagawa et al., 2006) muestran que 3 g de glicina tomados antes de dormir reducen la somnolencia diurna, mejoran la sensación de descanso al despertar y aceleran el inicio del sueño, sin causar dependencia ni efecto de resaca."
      },
      {
        question: "¿Puedo mezclar la glicina con colágeno hidrolizado?",
        answer:
          "Sí, y es una combinación muy habitual. El colágeno hidrolizado ya contiene glicina, pero añadir glicina extra maximiza la disponibilidad de este aminoácido limitante para la síntesis de colágeno propio. Combínala también con vitamina C, que es cofactor imprescindible para la hidroxilación del colágeno."
      },
      {
        question: "¿La glicina RAIAN es apta para veganos y tiene certificaciones?",
        answer:
          "Sí. La glicina RAIAN está fabricada por Shijiazhuang Shixing Amino Acid Co., Ltd. mediante síntesis química (sin ingredientes de origen animal). Tiene certificación Kosher y Halal, está libre de alérgenos, sin GMO, sin irradiación y libre de BSE/TSE. Cumple EP 9.0, USP, FCC y E640."
      }
    ]
  },
  {
    slug: "chocolate-a-la-taza",
    name: "Chocolate a la Taza en Polvo",
    shortDescription:
      "Preparado en polvo para chocolate a la taza, con cacao de alta calidad. Listo en minutos, textura espesa y sabor intenso. Formato 1 kg para un rendimiento excelente.",
    description:
      "Chocolate a la Taza en Polvo RAIAN, elaborado con cacao de calidad para conseguir una bebida espesa, cremosa y con sabor intenso a chocolate. Se disuelve fácilmente en leche caliente sin grumos y no necesita ningún aditivo extra: solo calentar, remover y disfrutar. El formato de 1 kg es perfecto tanto para uso doméstico intensivo como para hostelería y pequeña cafetería. Sin colorantes artificiales. Una forma cómoda y deliciosa de preparar el chocolate caliente clásico de toda la vida.",
    category: "Chocolates y coberturas",
    tags: ["Chocolate a la taza", "Cacao", "Bebida caliente", "Polvo", "1 kg", "Desayuno"],
    dietFilters: [],
    highlights: [
      "Textura espesa y cremosa — como el chocolate de siempre",
      "Se disuelve sin grumos en leche caliente",
      "Formato 1 kg con gran rendimiento",
      "Sin colorantes artificiales"
    ],
    mainImage: {
      src: "/images/products/chocolate-a-la-taza-main.png",
      alt: "Chocolate a la Taza en Polvo RAIAN 1 kg",
      label: "Chocolate a la Taza · 1 kg",
      available: false,
      fit: "contain"
    },
    gallery: galleryFor("Chocolate a la taza"),
    uses: [
      "Chocolate a la taza clásico espeso.",
      "Bebida caliente de desayuno o merienda.",
      "Base para fondue de chocolate líquido.",
      "Ingrediente en recetas de repostería que necesiten cacao líquido espeso.",
      "Uso en hostelería y cafeterías."
    ],
    howToUse: [
      "Calentar 200–250 ml de leche entera hasta que esté caliente (sin hervir).",
      "Añadir 2–3 cucharadas soperas (40–60 g) de chocolate en polvo.",
      "Remover con varillas o batidor hasta disolver completamente.",
      "Ajustar la cantidad al gusto: más polvo para una textura más espesa, menos para una bebida más ligera.",
      "Para conseguir la textura espesa tradicional, calentar a fuego medio removiendo continuamente durante 1–2 minutos hasta que espese."
    ],
    technicalSheet: technicalSheetFor("Chocolate a la Taza en Polvo", "Preparado en polvo para bebida de chocolate", "Cacao en polvo, azúcar, almidón de maíz"),
    nutrition: nutritionPlaceholder,
    allergens: "Puede contener trazas de leche, gluten, frutos secos y soja. Consultar etiqueta del producto.",
    conservation: "Conservar en lugar seco y fresco, alejado de la humedad y de fuentes de calor. Mantener el envase bien cerrado tras cada uso.",
    amazonUrl: "https://www.amazon.es/dp/B0HSK8299B",
    amazonAsin: "B0HSK8299B",
    amazonReviewUrl: "https://www.amazon.es/review/create-review/?asin=B0HSK8299B",
    relatedSlugs: ["cacao-en-polvo-alcalino", "cobertura-negra", "cobertura-negro-70"],
    recipeSlugs: [],
    certifications: [
      {
        name: "Registro Sanitario de Empresa",
        issuer: "España · Unión Europea",
        certNumber: "ES 40.098583/V CE",
        description:
          "RAIAN está registrada como empresa alimentaria ante las autoridades sanitarias españolas y europeas. Número de establecimiento autorizado: ES 40.098583/V CE.",
        badge: "sanitary"
      }
    ],
    seoTitle: "Chocolate a la Taza en Polvo 1 kg | RAIAN Foods",
    seoDescription:
      "Chocolate a la taza en polvo RAIAN, 1 kg. Textura espesa, cremosa y sabor intenso a cacao. Se disuelve fácilmente en leche caliente. Sin colorantes artificiales.",
    faqs: [
      {
        question: "¿Cuánto polvo se pone por taza?",
        answer:
          "Para una taza estándar de 200–250 ml, entre 2 y 3 cucharadas soperas (40–60 g). Ajusta al gusto: más cantidad si prefieres la textura bien espesa, menos si lo quieres más ligero."
      },
      {
        question: "¿Se puede preparar con leche vegetal?",
        answer:
          "Sí. Funciona bien con leche de avena o leche de soja, que aportan cremosidad. Con leches más líquidas (arroz, almendra) la textura puede quedar algo más fina."
      },
      {
        question: "¿Sirve para hacer fondue de chocolate?",
        answer:
          "Puede usarse como base para fondue líquido caliente, aunque para una fondue más intensa y con mayor porcentaje de cacao es mejor usar la cobertura en gotas fundida con un poco de nata."
      }
    ]
  }
];

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);

export const getRelatedProducts = (product: Product) =>
  product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((relatedProduct): relatedProduct is Product => Boolean(relatedProduct));
