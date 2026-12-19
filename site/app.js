
const PALS = [
  ['Grafito', 'Monocromo puro, como el lápiz; la obra pone el tono', '#f3f1ed', '#dedad3', '#161616', '#5c5953', '#161616', '#ffffff'],
  ['Papel de algodón', 'Blanco cálido de papel de dibujo con sepia', '#f8f4ec', '#e7dfd1', '#2a2522', '#6b6159', '#7c5a3c', '#ffffff'],
  ['Tinta y hueso', 'Negro de tinta con un hueso suave', '#0f0f0f', '#242322', '#ece6db', '#a39d93', '#d9cdb8', '#111111'],
  ['Carbón y bermellón', 'Oscuro con el rojo del tatuaje tradicional', '#141414', '#262626', '#efefef', '#a3a3a3', '#d2482f', '#ffffff'],
  ['Noche estrellada', 'Guiño al Van Gogh que aparece en sus fotos', '#0e1a2b', '#1d2c44', '#eceadf', '#a6aec0', '#f0c84b', '#0e1a2b'],
  ['Óleo barroco', 'Sombra de taller y carmesí de arte sacro', '#1b1411', '#2e231d', '#f0e5d3', '#b3a28c', '#c0443a', '#ffffff'],
  ['Mármol y salvia', 'Claro, sereno, como una galería de escultura', '#eeede8', '#d9d9d1', '#1f241e', '#596056', '#56664f', '#ffffff'],
  ['Piedra y cobalto', 'Gris piedra con un azul firme y moderno', '#ecebe7', '#d6d5d0', '#111318', '#575a62', '#2441a8', '#ffffff'],
  ['Vino y pergamino', 'Pergamino y vino profundo, muy literario', '#f2ece2', '#e0d5c5', '#2a181c', '#6c5a58', '#6d1d2c', '#ffffff'],
  ['Editorial rojo', 'Blanco de revista de arte, negro y un rojo seco', '#fafaf8', '#e6e6e2', '#0b0b0b', '#5f5f5b', '#b3221a', '#ffffff'],
  ['Jade y obsidiana', 'Oscuro verdoso con jade, sobrio y distinto', '#0f1513', '#1f2926', '#e6ece8', '#9fb0a8', '#6fae94', '#0f1513'],
  ['Niebla y ciruela', 'Gris niebla con ciruela, íntimo y culto', '#e3e2e6', '#cfcdd4', '#19171d', '#59555f', '#5b3f6e', '#ffffff'],
  ['Obsidiana y oro', 'La del sitio actual, como referencia', '#080808', '#1c1c1c', '#f2f2f2', '#a8a8a8', '#c9a84c', '#080808'],
  ['Plata y negro', 'Negro profundo con plata pulida, elegante y sobrio', '#0a0a0b', '#1c1d1f', '#f1f2f4', '#9a9ea5', '#c4c8ce', '#0a0a0b'],
  ['Plata sobre carbón', 'Carbón suave con plata fría; menos contraste, más calma', '#1a1b1d', '#2a2c2f', '#e9ebee', '#a2a7ae', '#b8c0c9', '#16171a'],
  ['Negro sobre plata', 'Fondo plateado claro con negro de tinta como acento', '#e4e6e9', '#cfd2d6', '#0c0c0d', '#53575d', '#0c0c0d', '#e9ebee'],
  ['Plata y cromo', 'Negro azulado con plata brillante, aire de metal y estudio', '#0b0d10', '#1b1f25', '#eef1f5', '#97a0ab', '#dfe4ea', '#0b0d10'],
  ['Plata y ónix con rojo', 'Negro y plata con un toque mínimo de rojo tatuaje', '#0d0d0e', '#202123', '#eceef0', '#9ca0a6', '#c63a2f', '#ffffff'],
  ['Arena y terracota', 'Cálido, de barro y taller, cercano', '#f1e9de', '#e0d2bf', '#2b211b', '#6e5d50', '#b4532f', '#ffffff'],
  ['Medianoche y cobre', 'Azul muy oscuro con cobre envejecido', '#0f141c', '#1e2632', '#ebe7e1', '#a3a8b0', '#c27a4a', '#0f141c']
];
const STEP_EDIT = 'edit', STEP_BODY = 'body', PRICE_RATE = 'rate', STEP_FLAG = 4, RATE_UNIT = ' por cm², ejemplo', SCREEN_STEPS = 1, STEP_SUBJ = 'subj', M3_KEY_M = 'M';
const DESIGN_WORKS = 'works', MERCH_DESIGN_STEP = 3, ISO_DATE_LEN = 10, MS_PER_MIN = 60000;
const MERCH_OWN = 0, MERCH_CUSTOM = 2, SUBJECT_ONE = 1, TEXTS_MIN = 1;
const MERCH_ED = { 0: 'mug', 1: 'tee', 5: 'hoodie' }, MERCH_ED_ORD = [0, 1, 3, 2], MERCH_REF_FIELD = 2, MERCH_HIDE_FIELDS = [0, 1, 3], MERCH_ED_SCREENS = [['Cantidad y entrega', 3]];
const MERCH_SIDES = [['Frente', 0], ['Espalda', 180]], MERCH_ZONES = { tee: MERCH_SIDES, hoodie: MERCH_SIDES, mug: [['Lado A', 35], ['Lado B', 215]] }, MERCH_AREA = { tee: [30, 38], hoodie: [28, 32], mug: [9, 9] };
const MERCH_DARK = [1, 3, 4], MERCH_PEN_LITE = '#f2f2f2', MERCH_PEN_DARK = '#1d1d1d', MERCH_ZONES_LAB = 'Zona de impresión', MERCH_ZONE_GO = 'Diseñar en ', MERCH_ZONE_EXTRA = [0.3, 0.4], MERCH_EXTRA_K = 'Zona extra', MERCH_EXTRA_ONE = ' zona extra', MERCH_EXTRA_MANY = ' zonas extra', MERCH_EXTRA_PCT = '% por pieza', MERCH_EXTRA_TO = ' a ', MERCH_EXTRA_PLUS = ', +';
const UPLOADS_MAX = 10, DRAW_UPLOADS_MAX = 5, FIELD_COLS = 2, SEP = ', ', UP_TO_PREFIX = 'hasta ', UP_TO = UP_TO_PREFIX + UPLOADS_MAX;
const pickedIn = (step, opts) => (c) => opts.indexOf(c.sel[step]) >= 0;
const rateOpt = (t, sub, lo, hi) => [t, sub + SEP + '$' + lo + '–' + hi + RATE_UNIT, lo, hi];
const oneSubject = (c) => c.subjects <= SUBJECT_ONE, manySubjects = (c) => c.subjects > SUBJECT_ONE;
const TAT_COLOR = ['Color', '¿Negro y grises o color?', 'El color suma tiempo y tinta al precio', [['Negro y grises', 'Sombras en tinta negra', 1, 1], ['Color', 'Paleta completa', 1.15, 1.25]]];
const CTX_SUB = 'Estás configurando tu ';
const DUE_T = 'Fecha tentativa de entrega', FIELD_MUST = 5, DET_STEP_T = 'Fotos y detalles', SKIP_T = 'Omitir', REQ_TITLE = 'Para continuar', REQ_HINT = 'Necesitamos esto para avanzar', OPT_TITLE = 'Cuéntanos un poco más', DUE_HINT = 'Obligatoria. El artista te confirma la fecha final.';
const OLD_PHOTO = 'Foto de tu tatuaje actual' + SEP + UP_TO_PREFIX + DRAW_UPLOADS_MAX, PATH_ASK = '¿Qué quieres hacer?', PATH_SUB = 'Elige una opción para empezar';
const IL_TOP = 'M24 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M20 26Q32 22 44 26L44 72Q32 75 20 72ZM44 26Q50 25 51 31L54 50L57 78L51 79L47 53L44 36ZM20 26Q14 25 13 31L10 50L7 78L13 79L17 53L20 36ZM50 84a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 84a4 4 0 1 0 8 0a4 4 0 1 0-8 0', IL_NEW = 'new', IL_OLD = 'old', IL_FIX = 'fix', IL_ZONE = 'zone', STEP_IL = 5;
const IL_UPPER = 'M45 27Q50 26 51 31L53.6 49L46.6 50L44 36Z', IL_LOWER = 'M47.2 54L54.1 52L56.6 76L50.9 77Z', IL_FULL = 'M45 27Q50 26 51 31L54 50L56.6 76L50.9 77L47 53L44 36Z';
const IL_PATCH = 'M48 58L54.9 57.5L55.9 69.5L49.6 70.5Z', IL_SPOT = 'M48.9 61.5L55.2 61L55.6 66.5L49.4 67.2Z', IL_WIDE = 'M47.6 55.5L54.6 54.5L56.3 73.5L50.4 74.5Z';
const IL_FLIP = 'matrix(-1 0 0 1 64 0)', IL_VB_W = 64, IL_NUM = /-?\d+(?:\.\d+)?/g, STEP_ZONE = 'zone', OPT_SIDES = 5, ZONE_SIDE_R = 1, ZONE_K = 'Zona', ZONE_SIDE_SEP = ' ';
const SIDE_F = ['izquierda', 'derecha'], SIDE_M = ['izquierdo', 'derecho'], SIDE_T = ['Izq', 'Der'], IL_CAP_EMPTY = 'Tu selección se marca aquí', ZONE_HINT = 'En brazos, manos, piernas y pies elige el lado';
const IL_THIGH = 'M33 74.4Q38.5 74.2 44 72L43.6 101L33.6 101Z', IL_SHIN = 'M33.6 101L43.6 101L41.6 127L35.2 127Z', IL_LEG = 'M33 74.4Q38.5 74.2 44 72L43.6 101L41.6 127L35.2 127L33.6 101Z', IL_FOOT = 'M35.2 127L41.6 127L44.4 132Q44.6 134 42.6 134L35.2 134Z';
const IL_HAND = 'M50 82L52 80L56 80L58 82L58 86L56 88L52 88L50 86Z', IL_CHEST = 'M21 28Q32 24.5 43 28L43 46Q32 48 21 46Z', IL_NECK = 'M28.5 19.2Q32 20.6 35.5 19.2L36 25.6Q32 24.8 28 25.6Z', IL_BACK = 'M21 28Q32 24.5 43 28L43 71Q32 74 21 71Z';
const ilMir = (d) => { let k = 0; return d.replace(IL_NUM, (n) => k++ % 2 ? n : String(IL_VB_W - Number(n))); };
const IL_BODY = IL_TOP + IL_LEG + ilMir(IL_LEG) + IL_FOOT + ilMir(IL_FOOT), zil = (c, ds) => ds.map((d) => [[d, c]]);
const SPOT_ZONES = [['Brazo', 'Del hombro al codo', 1, 1, null, SIDE_M], ['Antebrazo', 'Del codo a la muñeca', 1, 1, null, SIDE_M], ['Mano', 'Dorso y dedos', 1, 1, null, SIDE_F], ['Pecho', 'De hombro a hombro', 1, 1], ['Espalda', 'De los hombros a la cintura', 1, 1], ['Cuello', 'Frente, lados o nuca', 1, 1], ['Muslo', 'De la cadera a la rodilla', 1, 1, null, SIDE_M], ['Pantorrilla', 'De la rodilla al tobillo', 1, 1, null, SIDE_F], ['Pie', 'Empeine y dedos', 1, 1, null, SIDE_M]];
const SPOT_ILS = [IL_UPPER, IL_LOWER, IL_HAND, IL_CHEST, IL_BACK, IL_NECK, IL_THIGH, IL_SHIN, IL_FOOT];
const ilOf = (rs) => rs.map(([d, c]) => ({ d, c: 'q-il-' + c }));
const TAT_PATHS = [
  { card: ['Tatuarme algo nuevo', 'Armas tu diseño, eliges la zona y la técnica', [[IL_PATCH, IL_NEW]]] },
  { card: ['Retocar un tatuaje viejo', 'Le devolvemos color y definición', [[IL_SPOT, IL_FIX]]], over: { kind: 'Retoque de tatuaje', noun: 'retoque',
    steps: [
      ['Tamaño', '¿Qué tan grande es tu tatuaje?', '', [['Pequeño', 'Hasta 5 cm', 400, 600], ['Mediano', 'De 5 a 12 cm', 600, 950], ['Grande', 'De 12 a 20 cm', 950, 1600], ['Muy grande', 'Más de 20 cm', 1600, 2600]]],
      [ZONE_K, '¿Dónde está tu tatuaje?', ZONE_HINT, SPOT_ZONES, STEP_ZONE, zil(IL_ZONE, SPOT_ILS)],
      ['Retoque', '¿Qué necesita?', '', [['Avivar color o negro', 'Las líneas siguen bien', 1, 1], ['Repasar líneas y sombras', 'Se ve borroso o deslavado', 1.2, 1.4]]],
      TAT_COLOR
    ], screens: [['Tu retoque', 0, 1, 2, 3]], fields: [[OLD_PHOTO, 'files', '', null, DRAW_UPLOADS_MAX], ['Qué le quieres mejorar', 'area', 'Ej. las letras ya se ven borrosas']] } },
  { card: ['Blackout', 'Negro sólido en una zona: manga, pierna, pecho, espalda y más', [[IL_FULL, IL_OLD], [IL_CHEST, IL_OLD]]], over: { kind: 'Blackout', noun: 'blackout',
    steps: [
      [ZONE_K, '¿Qué zona va en negro?', ZONE_HINT, [['Manga completa', 'Del hombro a la muñeca', 6500, 10500, null, SIDE_F], ['Media manga superior', 'Del hombro al codo', 3500, 5800, null, SIDE_F], ['Media manga inferior', 'Del codo a la muñeca', 3200, 5300, null, SIDE_F], ['Mano', 'Dorso y dedos', 1400, 2400, null, SIDE_F], ['Pecho', 'De hombro a hombro', 3800, 6300], ['Espalda completa', 'De los hombros a la cintura', 7500, 12500], ['Pierna completa', 'De la cadera al tobillo', 8500, 14500, null, SIDE_F], ['Media pierna', 'De la rodilla al tobillo', 4300, 7300, null, SIDE_F], ['Pie', 'Empeine y dedos', 1200, 2000, null, SIDE_M], ['Cuello', 'Frente, lados o nuca', 1900, 3200]], STEP_ZONE, zil(IL_ZONE, [IL_FULL, IL_UPPER, IL_LOWER, IL_HAND, IL_CHEST, IL_BACK, IL_LEG, IL_SHIN, IL_FOOT, IL_NECK])],
      ['Acabado', '¿Cómo lo quieres?', '', [['Negro sólido', 'Toda la zona parejo', 1, 1], ['Con diseño en negativo', 'Líneas o figuras en piel dentro del negro', 1.25, 1.45], ['Sobre un tatuaje viejo', 'El negro cubre lo que ya tienes', 1.1, 1.25]]]
    ], screens: [['Tu blackout', 0, 1]], fields: [['Fotos de la zona o de referencia' + SEP + UP_TO, 'files', ''], ['Cuéntanos tu idea', 'area', 'Ej. manga completa en negro con una franja en piel en el codo']] } },
  { card: ['Cubrir o transformar un tatuaje viejo', 'Lo tapamos o lo convertimos en algo nuevo', [[IL_WIDE, IL_NEW], [IL_SPOT, IL_OLD]]], over: { kind: 'Cover de tatuaje', noun: 'cover',
    steps: [
      ['Tamaño', '¿Qué tan grande es el tatuaje que quieres cambiar?', '', [['Pequeño', 'Hasta 5 cm', 1000, 1500], ['Mediano', 'De 5 a 12 cm', 1500, 2600], ['Grande', 'De 12 a 20 cm', 2600, 4300], ['Muy grande', 'Más de 20 cm', 4300, 7000]]],
      [ZONE_K, '¿Dónde está el tatuaje que quieres cambiar?', ZONE_HINT, SPOT_ZONES, STEP_ZONE, zil(IL_ZONE, SPOT_ILS)],
      ['Objetivo', '¿Qué quieres lograr?', '', [['Cubrirlo por completo', 'Un diseño nuevo encima', 1.1, 1.3], ['Transformarlo', 'Lo integramos en algo nuevo', 1, 1.2]]],
      TAT_COLOR
    ], screens: [['Tu cover', 0, 1, 2, 3]], fields: [[OLD_PHOTO, 'files', '', null, DRAW_UPLOADS_MAX], ['Qué te gustaría en su lugar', 'area', 'Ej. un lobo que cubra el nombre del antebrazo']] } }
];
const QUOTES = {
  tattoo: { paths: TAT_PATHS, noun: 'tatuaje', title: 'Cotiza tu tatuaje', cName: 'DICIEMBRE', cPct: 15, cUntil: '31 de diciembre', pre: 'T', unit: '', kind: 'Tatuaje', ask: 'Quiero agendar mi valoración sin costo.', stage: [STEP_BODY, STEP_EDIT],
    steps: [
      ['Diseño', STEP_EDIT],
      ['Lugar', STEP_BODY],
      ['Técnica', '¿Qué técnica buscas?', 'Tarifa de ejemplo: se cobra por cm² de tinta, no por el fondo de tu imagen', [rateOpt('Línea fina', 'Trazos delgados y detalle', 45, 60), rateOpt('Tradicional', 'Línea gruesa y relleno sólido', 30, 40), rateOpt('Sombras y realismo', 'Degradados y volumen', 38, 52)], PRICE_RATE],
      TAT_COLOR
    ], screens: [['Diseño y zona', 0, 1], ['Técnica y color', 2, 3]], fields: [['Fotos de referencia' + SEP + UP_TO, 'files', ''], ['Tu idea en pocas palabras', 'area', 'Ej. una golondrina con letras en el antebrazo']] },
  drawing: { title: 'Cotiza tu retrato', noun: 'retrato', cName: 'RETRATO10', cPct: 10, cUntil: '15 de enero', pre: 'D', unit: '', kind: 'Retrato', ask: 'Quiero confirmar mi retrato.',
    steps: [
      ['Formato', '¿Qué tamaño de papel?', '', [['Carta', '21.6 × 27.9 cm', 650, 950], ['Doble carta', '28 × 43 cm', 950, 1500], ['Pliego medio', '50 × 70 cm', 1700, 2600]]],
      ['Quiénes', STEP_SUBJ],
      ['Técnica', '¿Qué técnica prefieres?', '', [['Grafito', 'Detalle fino, tonos suaves', 1, 1], ['Carbón', 'Contraste profundo', 1.05, 1.1], ['Grafito y carbón', 'Lo mejor de ambos', 1.1, 1.2], ['Color', 'Lápices de color', 1.25, 1.4]]]
    ], screens: [['Técnica y fecha', 2]], fields: [['Fotos de quien vamos a dibujar' + SEP + 'persona o mascota' + SEP + UP_TO_PREFIX + DRAW_UPLOADS_MAX, 'files', '', oneSubject, DRAW_UPLOADS_MAX], ['Fotos de quienes vamos a dibujar' + SEP + 'una por persona o mascota' + SEP + UP_TO_PREFIX + DRAW_UPLOADS_MAX, 'files', '', manySubjects, DRAW_UPLOADS_MAX], [DUE_T, 'date'], ['Algo más que debamos saber', 'area', 'Ej. es un regalo de aniversario, quiero que se vea su sonrisa']] },
  merch: { m3k: M3_KEY_M, title: 'Cotiza tu impresión', noun: 'impresión', cName: 'MAYOREO', cPct: 8, cUntil: '20 de diciembre', pre: 'I', unit: ' por pieza', kind: 'Impresión', ask: 'Quiero confirmar mi pedido.',
    steps: [
      ['Producto', '¿Qué quieres personalizar?', '', [['Taza', 'Cerámica 11 oz', 130, 180], ['Playera', 'Algodón, varias tallas', 170, 250], ['Termo', 'Acero, 500 ml', 240, 350], ['Gorra', 'Gabardina, ajustable', 150, 220], ['Tote bag', 'Manta, 38 x 42 cm', 120, 170], ['Sudadera', 'Con capucha, algodón', 380, 520], ['Vaso térmico', 'Con tapa, 400 ml', 200, 300], ['Libreta', 'Pasta dura, A5', 110, 170], ['Mouse pad', 'Base de hule, 22 x 18 cm', 90, 130], ['Funda de celular', 'Rígida, varios modelos', 160, 240], ['Almohada', 'Funda con relleno, 40 x 40 cm', 190, 280], ['Botella de agua', 'Aluminio, 600 ml', 190, 280], ['Póster enmarcado', 'Lienzo con marco, 30 x 40 cm', 320, 470]]],
      ['Color', '¿De qué color?', '', [['Blanco', '', 1, 1], ['Negro', '', 1.05, 1.08], ['Arena', '', 1.05, 1.08], ['Gris', '', 1.03, 1.05], ['Termocromático', 'Cambia de color con el calor', 1.25, 1.35], ['Fluorescente', 'Neón, brilla con luz negra', 1.15, 1.25]]],
      ['Cantidad', '¿Cuántas piezas?', '', [['1 a 5', '', 1, 1], ['6 a 20', '', 0.88, 0.92], ['21 a 50', '', 0.78, 0.84], ['Más de 50', '', 0.7, 0.76]]],
      ['Diseño', '¿De dónde sale el diseño?', '', [['Tengo mi diseño', 'Subes ' + UP_TO + ' fotos o logos', 1, 1], ['Obra de RM21', 'Del portafolio del artista', 1.1, 1.2, DESIGN_WORKS], ['Diseño a medida', 'El artista lo crea con tus referencias', 1.25, 1.45]]]
    ], screens: [['Cantidad y entrega', 2, MERCH_DESIGN_STEP]], fields: [['Textos que van impresos', 'texts', 'Ej. «Campeones 2026» y el número 10', pickedIn(MERCH_DESIGN_STEP, [MERCH_OWN, MERCH_CUSTOM])],
      ['Tus figuras' + SEP + UP_TO + ' fotos o logos', 'files', '', pickedIn(MERCH_DESIGN_STEP, [MERCH_OWN]), UPLOADS_MAX, true],
      ['Fotos de referencia' + SEP + UP_TO, 'files', '', pickedIn(MERCH_DESIGN_STEP, [MERCH_CUSTOM])],
      ['Cuéntanos la idea', 'area', 'Ej. playera de fútbol con mi nombre, el 10 y el escudo de mi equipo', pickedIn(MERCH_DESIGN_STEP, [MERCH_CUSTOM])],
      [DUE_T, 'date'],
      ['Detalles del pedido', 'area', 'Ej. 2 M y 1 G, figuras en collage al frente, texto en la espalda']] }
};
const MERCH_ED_Q = { steps: [QUOTES.merch.steps[0], QUOTES.merch.steps[1], ['Diseño', STEP_EDIT], QUOTES.merch.steps[2]], screens: MERCH_ED_SCREENS,
  fields: QUOTES.merch.fields.map((fd, i) => i === MERCH_REF_FIELD ? fd.slice(0, 3) : MERCH_HIDE_FIELDS.indexOf(i) >= 0 ? [fd[0], fd[1], fd[2], () => false] : fd) };
const FIELD = { TEXT: 'text', TEXTS: 'texts', AREA: 'area', DATE: 'date', FILES: 'files' };
const BLANK_TEXT = { t: '', f: 0 }, PRINT_ROUND = 10, TEXTS_MAX = 6, TEXTS_ADD = '+ Agregar otro texto', TEXTS_DROP = 'Quitar texto ', TEXTS_NTH = 'Texto ', TEXTS_SEP = ' / ';
const PRINT_FONTS = [['Moderna', 'Helvetica, Arial, sans-serif'], ['Clásica', 'Georgia, "Times New Roman", serif'], ['Manuscrita', '"Brush Script MT", "Segoe Script", cursive'], ['Máquina', '"Courier New", Courier, monospace'], ['Impacto', 'Impact, "Arial Black", sans-serif'], ['Elegante', 'Didot, "Bodoni 72", "Bodoni MT", serif'], ['Caligráfica', '"Snell Roundhand", "Apple Chancery", "Lucida Handwriting", cursive'], ['Grabada', 'Copperplate, "Copperplate Gothic Light", serif'], ['Antigua', 'Palatino, "Palatino Linotype", "Book Antiqua", serif'], ['Marcador', '"Marker Felt", "Chalkboard SE", "Comic Sans MS", cursive'], ['Redonda', '"Arial Rounded MT Bold", "Avenir Next Rounded", "Trebuchet MS", sans-serif'], ['Condensada', '"Avenir Next Condensed", "Arial Narrow", sans-serif'], ['Gótica', '"UnifrakturMaguntia", serif'], ['Chicana', '"Grenze Gotisch", serif'], ['Romántica', '"Great Vibes", cursive'], ['Retro', 'Pacifico, cursive'], ['Graffiti', '"Sedgwick Ave Display", cursive'], ['Cartel', '"Abril Fatface", serif'], ['Refinada', '"Cormorant Garamond", serif'], ['Romana', 'Cinzel, serif'], ['Geométrica', 'Jost, sans-serif']];
const FONT_LAB = 'Fuente del texto ', FONT_PICK = 'Usar fuente ', TXT_OPEN = '«', TXT_MID = '» (', TXT_END = ')', TEXTS_UP = 'Subir texto ';
const TEXTS_DRAG = 'Arrastra los textos sobre la vista previa para acomodarlos.', TEXTS_RESET = 'Reacomodar';
const fontChips = (cur, pick) => PRINT_FONTS.map((x, j) => ({ t: x[0], on: j === cur ? 'true' : 'false', aria: FONT_PICK + x[0], st: 'font-family:' + x[1], pick: () => pick(j) }));
const quoted = (t, f, sum) => TXT_OPEN + t.split(TXT_NL).map((x) => x.trim()).filter(Boolean).join(TXT_LINE_SEP) + TXT_MID + PRINT_FONTS[f][0] + (sum ? TXT_SUM_SEP + sum : '') + TXT_END;
const TEXTS_MORE_PH = 'Otro texto, ej. «Familia López» en la espalda';
const UPLOADS_ADD = 'Agregar fotos', UPLOADS_FULL = 'Llegaste al máximo', UPLOADS_OF = ' de ', UPLOADS_DROP = 'Quitar ', FILE_LIST_SEP = ', ';
const FILE_ACCEPT = 'image/*,.pdf,.svg,.ai,.psd';
const IMG_MIME = 'image/', TEXT_MAX = 120, AREA_MAX = 600, AREA_ROWS = 3;
const Q_WORK = 'q-work', Q_LATE = ' q-late', Q_SOLO = ' q-solo', TOP_H_VAR = '--q-top-h', Q_FIELD = 'q-field', Q_WIDE = ' q-wide';
const Q_OPEN_T = 'Cotizador gratuito', Q_MODALS = ['tattoo', 'drawing', 'merch'], Q_MODAL = '.q-modal', Q_MODAL_SHUT = 'dialog.q-modal:not([open])', Q_CLOSE_BTN = '.q-close', TAB_GO = 'Volver a ', STEP_CUR = 'step', SUM_STEP_T = 'Resumen', Q_CLOSE_T = 'Cerrar cotización', Q_SECTION = 'section', Q_OPEN_BTN = '.act-big', Q_PANEL = '.quote', DETAILS_HINT = 'Opcional' + SEP + 'llena solo lo que aplique a tu pedido';
const WA_URL = 'https://wa.me/', WA_PHONE = '5215511467856', WA_HI = 'Hola RM21, creé mi orden (folio ', WA_RANGE = 'Rango aproximado: ', WA_NL = '\n', WA_QUERY = '?text=', WA_HI_END = ').', WA_KV = ': ';
const DONE_T = 'Creaste tu orden', DONE_SUB = 'Se abrió WhatsApp con tu orden lista: solo envía el mensaje. Folio ', DONE_AGAIN = 'Abrir WhatsApp otra vez';
const SEC_HASH = '#', TOP_HASH = '#top', IN_LINK = 'a[href^="#"]', BRAND = 'RM21 Studio & Art', BRAND_SUB = 'Studio & Art', JUMP_BLOCK = 'start', JUMP_BEHAVIOR = 'instant', JUMP_PAD_VAR = '--jump-pad', PX = 'px', SEC_INNER = '.sec';
const CT_SERVICES = ['Tatuaje', 'Retrato', 'Impresión'];
const CT_NAME_MAX = 60, CT_IDEA_MAX = 500, CT_IDEA_ROWS = 3, CT_NEED_T = 'Llena los datos obligatorios para agendar', CT_MISS_T = 'falta ', CT_AND = ' y ';
const CT_MISS = { n: 'tu nombre', i: 'tu idea', d: 'la fecha' };
const IG_URL = 'https://www.instagram.com/reyesm__21/', WA_BOOK = 'Hola RM21, quiero agendar una cita', WA_BOOK_SEP = ': ';
const secPad = (el) => { const cs = (n) => n ? parseFloat(getComputedStyle(n).paddingTop) || 0 : 0; const inner = el.firstElementChild && el.firstElementChild.matches(SEC_INNER) ? el.firstElementChild : null; return cs(el) + cs(inner); };
const jumpTo = (el, behavior) => { if (el !== document.documentElement) el.style.setProperty(JUMP_PAD_VAR, secPad(el) + PX); el.scrollIntoView({ block: JUMP_BLOCK, behavior }); };
const waLink = (txt) => WA_URL + WA_PHONE + WA_QUERY + encodeURIComponent(txt);
const TATTOO_PROGRESS_CAPTIONS = [
  ['Boceto', 'Reyes dibuja tu idea a mano'],
  ['En la piel', 'El diseño pasa a tu piel, trazo por trazo'],
  ['Terminado', 'El resultado final, listo para lucir']
];
const DRAW_PROGRESS_CAPTIONS = [
  ['Trazo', 'Reyes encaja el retrato a lápiz desde tu foto'],
  ['Sombras', 'El rostro gana volumen, capa por capa'],
  ['Terminado', 'Tu retrato listo para enmarcar']
];
const PROGRESS_SEP = ' / ', PROGRESS_PAD = 2, PROGRESS_PAD_CH = '0';
const progressSteps = (caps) => caps.map(([s, d], i) => ({ n: String(i + 1).padStart(PROGRESS_PAD, PROGRESS_PAD_CH) + PROGRESS_SEP + String(caps.length).padStart(PROGRESS_PAD, PROGRESS_PAD_CH), s, d }));
const GAL_KEYS = ['tattoo', 'drawing', 'merch'], MURAL_N = 8, MURAL_BG = '--img:url("', MURAL_PO = '--po:url("', MURAL_BG_END = '")', MURAL_FP = ';--fp:', MURAL_COUNT = { drawing: 12 };
const GAL_TITLES = { tattoo: 'Tatuaje: obras', drawing: 'Dibujo: obras', merch: 'Impresión: pedidos' };
const GAL_DIR = 'img/', GAL_EXT = '.jpg', GAL_PAD = 2, GAL_SEP = '-', GAL_ZERO = '0';
const GAL_IMG = (k, n) => GAL_DIR + k + GAL_SEP + String(n).padStart(GAL_PAD, GAL_ZERO) + GAL_EXT;
const TL_BASE = 'drawing-tl', VID_EXT = '.mp4', VID_SM = '-sm', FP_LEFT = '0% 35%';
const TL_ITEM = (t, n) => { const b = GAL_IMG(TL_BASE, n).slice(0, -GAL_EXT.length); return { t, src: b + GAL_EXT, vid: b + VID_EXT, vsm: b + VID_SM + VID_EXT }; };
const TL_ITEMS = [[1, 'Timelapse: futbolista a lápiz', 1], [4, 'Timelapse: retrato a lápiz', 2], [8, 'Timelapse: del boceto al retrato', 3]];
const PATH_IMGS = { tattoo: GAL_DIR + 'tattoo-stage-03' + GAL_EXT, drawing: GAL_IMG('drawing', 9) };
const PATH_VIDS = { tattoo: GAL_DIR + 'tattoo-card' + VID_SM + VID_EXT, drawing: GAL_DIR + 'drawing-card' + VID_SM + VID_EXT };
const GAL_ITEMS = {
  tattoo: [['Tribal blackwork', 1], ['Geométrico tribal', 2], ['Colibrí y flores', 3], ['Figura oscura', 4], ['Flecha y humo', 5], ['Realismo B&G'], ['Rosa y golondrina'], ['Lettering']].map(([t, n]) => ({ t, src: n ? GAL_IMG('tattoo', n) : '' })),
  drawing: TL_ITEMS.reduce((a, [at, t, n]) => { a.splice(at, 0, TL_ITEM(t, n)); return a; }, [['Retrato a lápiz: niño', 1], ['Retrato: chica con mascota', 2], ['Ilustración clásica', 3], ['Retrato: abuela', 4, FP_LEFT], ['Retrato: pareja', 5], ['Retrato: chica con samoyedo', 6], ['Retrato: mujer', 7, FP_LEFT], ['Cine: astronauta', 8], ['Escultura clásica a lápiz', 10], ['Retrato en proceso: niño en brazos', 11]].map(([t, n, fp]) => ({ t, src: GAL_IMG('drawing', n), fp }))),
  merch: ['Tazas', 'Playeras', 'Termos', 'Obra de RM21', 'Pedidos entregados', 'Tazas personalizadas'].map((t) => ({ t, src: '' }))
};
const NEED_PICK = 'Elige una opción para continuar', NEED_DATE = 'Elige una fecha para continuar', NEED_FILES = 'Sube tu diseño para continuar', NEED_ZONE = 'Elige una zona para continuar', NEED_EL = 'Agrega un elemento', NEED_SUBJ = 'Agrega al menos un sujeto para continuar';
const DATE_NOON = 'T12:00:00', DATE_FMT = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
const ASSETS = [
  ['Rosa', 'M50 18a16 16 0 1 1-.1 0M50 27a7 7 0 1 1-.1 0M50 50v40M50 66q-16-8-24 2q10 6 24-2M50 76q16-8 24 2q-10 6-24-2'],
  ['Golondrina', 'M8 46Q34 26 50 42Q64 24 92 34Q72 44 62 50L80 78L54 60L34 82L42 54Q24 56 8 46Z'],
  ['Mandala', 'M50 8a42 42 0 1 1-.1 0M50 24a26 26 0 1 1-.1 0M50 40a10 10 0 1 1-.1 0M50 8V24M50 76V92M8 50H24M76 50H92M20 20L32 32M68 68L80 80M80 20L68 32M32 68L20 80'],
  ['Letras', 'M10 64Q16 30 24 62Q30 40 36 62Q42 34 50 60Q54 44 60 62Q68 28 74 60Q80 46 90 58M14 74H86'],
  ['Retrato', 'M50 12a24 30 0 1 0 .1 0M38 40h7M55 40h7M50 46v10M42 64q8 6 16 0M26 92q4-16 24-18q20 2 24 18']
];
const KIND_SHAPE = 'shape', KIND_TEXT = 'text', KIND_FACE = 'face', FACE_ASSET = 4, TEXT_ASSET = 3, ELS_MAX = 3;
const BLACKWORK = [
  ['Picos', 'M4 84L14 30L24 84L34 16L44 84L50 6L56 84L66 16L76 84L86 30L96 84Z'],
  ['Rombos', 'M50 2L64 18L50 34L36 18ZM50 34L66 50L50 66L34 50ZM50 66L64 82L50 98L36 82Z'],
  ['Tribal', 'M14 94C22 62 40 36 86 6C66 34 58 52 64 74C52 64 40 70 30 82C30 70 24 74 14 94Z'],
  ['Brazalete', 'M2 34H98V66H2ZM16 50L26 41L36 50L26 59ZM40 50L50 41L60 50L50 59ZM64 50L74 41L84 50L74 59Z'],
  ['Sol negro', 'M50 2L58 30L84 16L70 42L98 50L70 58L84 84L58 70L50 98L42 70L16 84L30 58L2 50L30 42L16 16L42 30ZM50 38A12 12 0 1 0 50.1 38Z'],
  ['Lanza', 'M50 2L68 40L56 36V98H44V36L32 40Z'],
  ['Llama', 'M50 96C26 96 16 74 30 54C34 64 40 66 40 56C40 38 52 28 50 4C68 22 82 46 76 70C72 88 62 96 50 96Z'],
  ['Hexágono', 'M50 4L90 27V73L50 96L10 73V27ZM50 30L70 64H30Z'],
  ['Gota', 'M50 4C66 30 80 48 80 64a30 30 0 0 1-60 0C20 48 34 30 50 4Z'],
  ['Corona', 'M8 80L14 26L34 52L50 16L66 52L86 26L92 80ZM8 86H92V96H8Z'],
  ['Murciélago', 'M50 34L56 26L58 36C70 26 86 26 98 40C88 42 84 50 84 58C76 52 66 54 62 64C58 58 54 58 50 66C46 58 42 58 38 64C34 54 24 52 16 58C16 50 12 42 2 40C14 26 30 26 42 36L44 26Z'],
  ['Cruz', 'M40 4H60V30H86V50H60V96H40V50H14V30H40Z']
];
const SHAPES = ASSETS.slice(0, TEXT_ASSET).concat([
  ['Calavera', 'M50 14C30 14 20 28 20 44c0 10 5 17 12 21v13h36V65c7-4 12-11 12-21 0-16-10-30-30-30ZM31 44a6 6 0 1 0 12 0a6 6 0 1 0-12 0M57 44a6 6 0 1 0 12 0a6 6 0 1 0-12 0M50 54l-4 8h8ZM41 78v-8M50 78v-8M59 78v-8'],
  ['Corazón', 'M50 84C20 62 12 46 12 34a19 19 0 0 1 38-6a19 19 0 0 1 38 6c0 12-8 28-38 50Z'],
  ['Ancla', 'M43 18a7 7 0 1 0 14 0a7 7 0 1 0-14 0M50 25v63M34 38h32M18 60c0 16 14 28 32 28s32-12 32-28M18 60l-6 7M18 60l9 3M82 60l6 7M82 60l-9 3'],
  ['Luna', 'M62 12a38 38 0 1 0 26 58A30 30 0 1 1 62 12Z'],
  ['Sol', 'M32 50a18 18 0 1 0 36 0a18 18 0 1 0-36 0M50 8v14M50 78v14M8 50h14M78 50h14M20 20l10 10M70 70l10 10M80 20L70 30M30 70L20 80'],
  ['Estrella', 'M50 10l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3Z'],
  ['Serpiente', 'M16 88C40 88 52 74 40 62S22 40 44 34s34-2 36-16M80 18c-2-6-10-8-14-4M66 14l-4-6M86 22l6-2'],
  ['Mariposa', 'M50 30v46M50 36C40 14 12 14 14 34c2 14 22 16 36 10M50 36c10-22 38-22 36-2-2 14-22 16-36 10M50 52c-12-2-30 6-26 20 4 12 20 6 26-8M50 52c12-2 30 6 26 20-4 12-20 6-26-8M50 30l-8-12M50 30l8-12'],
  ['Daga', 'M50 8l8 14v44H42V22ZM30 66h40M50 66v12M44 78h12v12H44Z'],
  ['Rayo', 'M58 8L24 56h22l-8 36 38-50H54Z'],
  ['Ola', 'M8 70c10-30 40-46 62-30-14 0-22 10-16 20 8 12 28 6 36-8M8 70h84M8 84c10-6 18-6 28 0s18 6 28 0 18-6 28 0'],
  ['Pluma', 'M80 12C44 16 24 40 22 78l-6 12M22 78C46 74 70 54 80 12M36 62l14-2M42 48l16-2M52 34l14-2'],
  ['Flecha', 'M14 86L84 16M84 16H66M84 16v18M14 86v-14M14 86h14M24 76H12M24 76v12'],
  ['Diamante', 'M30 18h40l18 22-38 46L12 40ZM12 40h76M38 18l-8 22 20 46 20-46-8-22'],
  ['Ojo', 'M8 50Q50 12 92 50Q50 88 8 50ZM38 50a12 12 0 1 0 24 0a12 12 0 1 0-24 0M50 46a4 4 0 1 0 .1 0']
]).concat(BLACKWORK.map((x) => [x[0], x[1], true]));
const BLACK_AT = SHAPES.length - BLACKWORK.length, SOLID_ARTS = new Set(BLACKWORK.map((x) => x[1])), FILL_NONE = 'none', FILL_CUR = 'currentColor', FILL_RULE = 'evenodd';
const SHAPE_GROUPS = [['Clásicas', 0, BLACK_AT], ['Figuras sólidas', BLACK_AT, SHAPES.length]];
const SHAPE_GROUPS_LAB = 'Tipo de figura', SHAPES_LAB = 'Figuras';
const DESIGN_KINDS = [['Formas', KIND_SHAPE, ASSETS[0][1], 'Calavera, rosa, serpiente…'], ['Texto', KIND_TEXT, ASSETS[TEXT_ASSET][1], 'Un nombre, una fecha o una frase'], ['Retrato', KIND_FACE, ASSETS[FACE_ASSET][1], 'Una persona o una mascota']];
const ELS_NONE = 'Por definir', ELS_JOIN = ' + ';
const ELS_TEXT_PH = 'Ej. «Mamá», una fecha o una frase', FACE_HINT = 'Sube una foto de la persona o mascota; la usamos de referencia para el retrato', FACE_ADD_T = 'Subir foto';
const FS_OPEN = 'Editar en pantalla completa', FS_VIEW = 'Ver en pantalla completa', FS_CLOSE = 'Salir de pantalla completa', FS_CLOSE_SHORT = 'Cerrar', FS_OPEN_ICON = 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', STAGE_CLS = 'q-stage', STAGE_FS_CLS = 'q-stage q-stage-fs', FS_POP = '.q-stage-fs', FS_X_SEL = '.q-fs-x', FS_BTN_SEL = '.q-fs-open', OPEN_SEL = '[open]', FOCUSABLE = 'button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])', TAB_KEY = 'Tab', FS_ROLE_ON = 'dialog', FS_ROLE_OFF = 'group', FS_FIT_X = '--q-fs-kx:', FS_FIT_Y = ';--q-fs-ky:';
KIND_IMG = 'img', IMG_NAME = 'Tu imagen', IMG_ACCEPT = 'image/*', EL_LAYOUT = [[[50, 50]], [[32, 32], [68, 68]], [[50, 26], [26, 72], [74, 72]]], EL_SC = 1, EL_SC_MULTI = 0.42, EL_SC_MIN = 0.1, EL_GEST_PREC = 100, EL_DEG = 360, EL_DUP_OFF = 12, EL_BOX = 100, EL_PREC = 10, EL_OVER = 8, EL_SC_MAX = (EL_BOX + 2 * EL_OVER) / EL_BOX;
const KIND_ONE = { [KIND_SHAPE]: 'Forma', [KIND_TEXT]: 'Texto', [KIND_FACE]: 'Retrato', [KIND_IMG]: 'Foto' };
const scWant = (e) => e.sw != null ? e.sw : e.sc;
const CM_MIN = 3, CM_MAX = 40, DIM_MIN = 1, TAT_MIN = [600, 800], INK_FILL = 0.5, AREA_PRE = '≈ ', AREA_UNIT = ' cm² de tinta';
const LOCALE_MX = 'es-MX', RATE_NOTE = 'Calculado con tarifas de ejemplo en pesos mexicanos: área de tinta × técnica × color × zona, con un mínimo de $' + TAT_MIN.map((v) => v.toLocaleString(LOCALE_MX)).join('–') + ' por tatuaje.', MERCH_K = 'merch', MERCH_RATE_NOTE = 'Precios de ejemplo por pieza; el precio final depende del producto disponible, la técnica de impresión y la cantidad.';
const LOCK_D = 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', UNLOCK_D = 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2';
const EL_TOOLS = { flip: 'Invertir', dup: 'Duplicar', up: 'Enviar adelante', back: 'Enviar atrás', del: 'Eliminar', menu: 'Opciones del elemento', lock: 'Bloquear', unlock: 'Desbloquear' };
const SQUARE_ASP = [1, 1], DEG_RAD = 180 / Math.PI, DIM_SEP = ' × ', DEG_SIGN = '°';
const LAZY_VID = 'video[data-lazy-src]', LAZY_SRC = 'data-lazy-src', LAZY_SRC_SM = 'data-lazy-src-sm', LAZY_SM_MQ = '(max-width: 640px)', LAZY_VID_RATIO = 0.25, LAZY_MARGIN = '300px 0px', VID_ON = 'data-on', VID_MAX_PLAY = 3, VID_OFF_EVS = ['pause', 'emptied', 'error', 'waiting'], MODAL_OPEN_SEL = 'dialog[open]';
const STEP_OPTS = 3, CP_OPEN = '.q-cpw:has(.q-cplist)', CP_BTN = '.q-cpbtn', CP_LIST = '.q-cpw .q-cplist', CP_WRAP = '.q-cpw', CP_BLOCK = 'nearest', SMOOTH = 'smooth', REDUCED_MQ = '(prefers-reduced-motion: reduce)', ESC_KEY = 'Escape', KEEP_SEL = '.q-where .q-chips,.q-shgrid,.q-car-d', KEEP_ON = ':scope>[data-on="true"],:scope>[aria-pressed="true"]', KEEP_AT = 'data-on-i', KEEP_SLACK = 2;
const TAT_ONE = 'Tatuaje';
const DEL_ICON = 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3';
const WHERE_LAB = 'Zona';
const Q_ED_SEL = '.quote-t, .quote-m';
const NAV_KEYS = ['st', 'sub', 'path'], OVERLAYS_OFF = { ied: null, ieu: null, tse: null }; const CT_DATE_TAT = 'Fecha preferida', CT_DATE_DEL = '¿Para cuándo?'; const SUB_ZONE = 'zone', SUB_EDIT = 'edit', EDIT_HDR_T = 'Estás editando tu tatuaje', ZONE_ASK = '¿Dónde lo quieres?', GO_EDIT_T = 'Continuar con el diseño', ADD_EL_T = 'Agregar elemento';
const LONG_PRESS_MS = 480, PENCIL_D = 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4', EL_STYLE_T = 'Editar estilo', EL_OPTS_SEL = 'button', LP_SKIP_SEL = 'textarea, input, select, .q-tool, .q-more', LP_TA_SEL = 'textarea', LP_FIRED = 'data-lpf', PT_MOUSE = 'mouse', EL_MENU_CLS = 'q-elmenu', EL_MENU_GAP = 8, EL_MENU_W = 180, EL_MENU_H = 256, DEG_HALF = 180, ROT_TIP_GAP = 28, ROT_TIP_MS = 900, Z_FRONT = 1, Z_BACK = -1;
const ADD_PHOTO = 'Foto', IMG_SWAP_T = 'Cambiar imagen', ADD_PHOTO_D = 'Tu imagen o dibujo', UNDO_T = 'Deshacer', REDO_T = 'Rehacer', ZOOM_DBL = 2, M3_WHEEL_STEP = 1.12, WHEEL_ZOOM_K = 0.002, PINCH_WHEEL_K = 0.01, PINCH_MIN_D = 0.02, PINCH_END_MS = 80, FLAT_ZOOM_MAX = 4, FLAT_FRAME_PAD = 0.08, ZOOM_PREC = 100, M3_KEY_T = 'T', NEXT_T = 'Siguiente', OPTS_CLS = 'q-opts', OPTS_SW_CLS = ' q-opts-sw', OPTS_TWO_CLS = ' q-opts-two', HIST_MAX = 50, HIST_GAP_MS = 500;
const ZOOM_LENS = 'M10.5 3.5a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15.5 15.5L21 21M7.5 10.5h6', ZOOM_IN_ICON = ZOOM_LENS + 'M10.5 7.5v6', FLAT_SKIN = '#a39d95', FLAT_INK = '#151515', FLAT_FIT = 84, M3_ROLL_MIN = 0.2, M3_ROLL_EXP = 3, M3_ZOOM_MAX = 4, FLAT_MID = 50, FLAT_VB = 100, HD_PX = 8, HD_FRAC = 0.22, ROT_PX = 16, ROT_FRAC = 0.4, ROT_OUT = 0.7, FLAT_PX_DEF = 420, HD_REACH_PX = 18, HD_CORNERS = [[0, 0, 'nw'], [1, 0, 'ne'], [0, 1, 'sw'], [1, 1, 'se']], ROT_CORNER = 'nw', ROT_ICON = 24, ROT_CLICK_DEG = 25, ROT_DRAG_PX = 4, ROT_T = 'Girar: toca para ' + ROT_CLICK_DEG + DEG_SIGN + ', arrastra para girar libre', TEXT_FS_MAX = 34;
const ZONE_DIMS = { Antebrazo: [9, 26], Brazo: [11, 30], Hombro: [16, 18], Pecho: [34, 22], Costillas: [18, 25], Abdomen: [30, 26], Espalda: [40, 45], 'Espalda baja': [36, 20], Cuello: [12, 10], Cabeza: [16, 18], Mano: [9, 10], Nuca: [12, 10], Muslo: [18, 40], Pantorrilla: [12, 35], Pie: [9, 22], Cintura: [14, 18] }, ZONE_DEF = [20, 20];
const SEL_PH = 'Ver tu selección', CM_UNIT = ' cm', IMG_ICON = 'M4 6h16v12H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5a1.5 1.5 0 1 0 0.01 0';
const ZONE_GROUPS = ['Superior', 'Medio', 'Inferior'], ZG_TOP = 0, ZG_MID = 1, ZG_LOW = 2;
const ZONE_FIG = 'M17.2 9.7C17.65 10 16.97 11.07 17.5 11.5C18.03 11.93 19.55 12.05 20.4 12.3C21.25 12.55 22.05 12.62 22.6 13C23.15 13.38 23.38 13.83 23.7 14.6C24.02 15.37 24.23 16.53 24.5 17.6C24.77 18.67 25.08 19.83 25.3 21C25.52 22.17 25.65 23.43 25.8 24.6C25.95 25.77 26.05 27 26.2 28C26.35 29 26.7 29.9 26.7 30.6C26.7 31.3 26.43 31.95 26.2 32.2C25.97 32.45 25.57 32.33 25.3 32.1C25.03 31.87 24.83 31.48 24.6 30.8C24.37 30.12 24.13 29.03 23.9 28C23.67 26.97 23.4 25.77 23.2 24.6C23 23.43 22.9 22.17 22.7 21C22.5 19.83 22.22 18.3 22 17.6C21.78 16.9 21.58 16.48 21.4 16.8C21.22 17.12 21.05 18.55 20.9 19.5C20.75 20.45 20.5 21.5 20.5 22.5C20.5 23.5 20.77 24.5 20.9 25.5C21.03 26.5 21.25 27.25 21.3 28.5C21.35 29.75 21.27 31.58 21.2 33C21.13 34.42 20.95 35.67 20.9 37C20.85 38.33 20.93 39.67 20.9 41C20.87 42.33 20.48 43.98 20.7 45C20.92 46.02 22 46.58 22.2 47.1C22.4 47.62 22.4 47.93 21.9 48.1C21.4 48.27 19.73 48.45 19.2 48.1C18.67 47.75 18.85 47.18 18.7 46C18.55 44.82 18.38 42.5 18.3 41C18.22 39.5 18.32 38.5 18.2 37C18.08 35.5 17.87 33.1 17.6 32C17.33 30.9 16.87 30.7 16.6 30.4C16.33 30.1 16.2 30.2 16 30.2C15.8 30.2 15.67 30.1 15.4 30.4C15.13 30.7 14.67 30.9 14.4 32C14.13 33.1 13.92 35.5 13.8 37C13.68 38.5 13.78 39.5 13.7 41C13.62 42.5 13.45 44.82 13.3 46C13.15 47.18 13.33 47.75 12.8 48.1C12.27 48.45 10.6 48.27 10.1 48.1C9.6 47.93 9.6 47.62 9.8 47.1C10 46.58 11.08 46.02 11.3 45C11.52 43.98 11.13 42.33 11.1 41C11.07 39.67 11.15 38.33 11.1 37C11.05 35.67 10.87 34.42 10.8 33C10.73 31.58 10.65 29.75 10.7 28.5C10.75 27.25 10.97 26.5 11.1 25.5C11.23 24.5 11.5 23.5 11.5 22.5C11.5 21.5 11.25 20.45 11.1 19.5C10.95 18.55 10.78 17.12 10.6 16.8C10.42 16.48 10.22 16.9 10 17.6C9.78 18.3 9.5 19.83 9.3 21C9.1 22.17 9 23.43 8.8 24.6C8.6 25.77 8.33 26.97 8.1 28C7.87 29.03 7.63 30.12 7.4 30.8C7.17 31.48 6.97 31.87 6.7 32.1C6.43 32.33 6.03 32.45 5.8 32.2C5.57 31.95 5.3 31.3 5.3 30.6C5.3 29.9 5.65 29 5.8 28C5.95 27 6.05 25.77 6.2 24.6C6.35 23.43 6.48 22.17 6.7 21C6.92 19.83 7.23 18.67 7.5 17.6C7.77 16.53 7.98 15.37 8.3 14.6C8.62 13.83 8.85 13.38 9.4 13C9.95 12.62 10.75 12.55 11.6 12.3C12.45 12.05 13.97 11.93 14.5 11.5C15.03 11.07 14.35 10 14.8 9.7C15.25 9.4 16.75 9.4 17.2 9.7ZM16 2a3.7 4.1 0 1 0 0.01 0Z';
const ZONES = [
  ['Cabeza', 'head', 90, 30, ZG_TOP, 'M16 6m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0'], ['Nuca', 'neck', 180, 70, ZG_TOP, 'M16 10v3'],
  ['Hombro', 'shR', 75, 92, ZG_TOP, 'M10 13h2.5'], ['Brazo', 'uarmR', 35, 0.45, ZG_TOP, 'M10 13l-2 8'], ['Antebrazo', 'farmR', 0, 0.5, ZG_TOP, 'M8 21l-1 7'], ['Mano', 'handR', 180, 0.5, ZG_TOP, 'M7 28l-0.5 3'],
  ['Pecho', 'torso', 25, 110, ZG_TOP, 'M12.2 15h7.6l-0.2 4h-7.2z'], ['Espalda', 'torso', 180, 120, ZG_TOP, 'M11 13h10l-1 15h-8z'],
  ['Costillas', 'torso', 90, 128, ZG_MID, 'M11.6 16l0.4 7'], ['Abdomen', 'abdomen', 0, 190, ZG_MID, 'M13 21h6v6h-6z'], ['Cintura', 'abdomen', 90, 200, ZG_MID, 'M12.1 24l0.2 4'],
  ['Muslo', 'legR', 20, 0.5, ZG_LOW, 'M13 28l-0.5 9'], ['Pantorrilla', 'calfR', 180, 0.45, ZG_LOW, 'M12.5 37v8'], ['Pie', 'footR', 0, 0.5, ZG_LOW, 'M12.5 45l-1.5 2.5']
];
const ZROW_SEL = '.q-zrow', SIDE_R = 'R', SIDE_L = 'L', SIDE_RE = /[LR]$/, SIDES = [[SIDE_L, 'Izquierda', ' izq.', 'izquierdo', 'Izq.'], [SIDE_R, 'Derecha', ' der.', 'derecho', 'Der.']], FULL_TURN = 360, ZROW_STEP_PX = 160, ZROW_PREV = 'Zonas anteriores', ZROW_NEXT = 'Más zonas', ICON_FLIP = 'translate(32 0) scale(-1 1)';
const sideOf = (dec) => (dec && SIDE_RE.test(dec.part) ? dec.part.slice(-1) : '');
const zoneTxt = (dec) => { const sd = SIDES.find((x) => x[0] === sideOf(dec)); return zoneOf(dec)[0] + (sd ? sd[2] : ''); };
const zoneSided = (zn, side) => (SIDE_RE.test(zn[1]) && side === SIDE_L ? [zn[0], zn[1].replace(SIDE_RE, SIDE_L), (FULL_TURN - zn[2]) % FULL_TURN].concat(zn.slice(3)) : zn);
const RIB_TOP_Y = 108; const NAPE_MIN_DEG = 120;
const FAMILY = { head: ['Cabeza', 1.2, 1.3], hand: ['Mano', 1.15, 1.25], foot: ['Pie', 1.15, 1.25], calf: ['Pantorrilla', 1, 1.05], leg: ['Muslo', 1, 1.05], farm: ['Antebrazo', 1, 1], uarm: ['Brazo', 1, 1.05], sh: ['Hombro', 1.05, 1.1], neck: ['Cuello', 1.1, 1.2] };
const SIL = (half) => half.concat(half.slice(1, -1).reverse().map((q) => [-q[0], q[1]]));
const PROF_I = 13, FLAT_I = 14, SEG_RINGS = 16, CYL_SUB = 5, SEG_THIN = 3, CAP_FINE = 6, CAP_THIN = 3, RING_FINE = 44, CYL_N_FINE = 64, CYL_N_BASE = 48, ELL_LAT = 16, ELL_LON = 32, CYL_N_UPC = 5, QUAD = 4, ARM_CHAIN_RE = /^(uarm|farm|hand|fg)/, VN_Q = 100, SMOOTH_MIN_PX = 3, ZONE_FRAME = 0.48, ZONE_FRAME_TORSO = 0.36, TORSO_PARTS = new Set(['torso', 'abdomen']), RING_THIN = 8, NO_PICK_RE = /^hd|^fg|straw|^_/;
const BUILDS = [['Delgado', 0.86], ['Medio', 1], ['Amplio', 1.2]], BUILD_DEF = 1;
const buildK = (bd) => (BUILDS[bd == null ? BUILD_DEF : bd] || BUILDS[BUILD_DEF])[1];
const knot = (ks, x, j) => {
  const n = ks.length; if (x <= ks[0][0]) return ks[0][j]; if (x >= ks[n - 1][0]) return ks[n - 1][j];
  let i = 0; while (x > ks[i + 1][0]) i++;
  const a = ks[i], b = ks[i + 1], h = b[0] - a[0], u = (x - a[0]) / h, u2 = u * u, u3 = u2 * u;
  const m = (k) => { const lo = ks[Math.max(0, k - 1)], hi = ks[Math.min(n - 1, k + 1)]; return (hi[j] - lo[j]) / (hi[0] - lo[0]) * h; };
  return (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * m(i) + (-2 * u3 + 3 * u2) * b[j] + (u3 - u2) * m(i + 1);
};
const SG = (n, A, B, r0, r1, dark, prof, flat) => { const s = [n, A, B, r0, r1, 0, 0, 0, 0, 's', dark ? 'dark' : '', null, null]; if (prof) s[PROF_I] = prof; if (flat) s[FLAT_I] = flat; return s; };
const segOff = (p, f, r, cp, sp) => { const k = p[FLAT_I] || [1, 1]; return v3.add(v3.mul(f.e1, r * cp * k[0]), v3.mul(f.e2, r * sp * k[1])); };
const segR = (p, t) => (p[3] + (p[4] - p[3]) * t) * (p[PROF_I] ? knot(p[PROF_I], t, 1) : 1);
const PROF = {
  uarm: [[0, 1.04], [0.3, 1.08], [0.65, 0.97], [1, 0.92]], farm: [[0, 1], [0.22, 1.12], [0.6, 0.92], [1, 0.86]], hand: [[0, 0.92], [0.5, 1.04], [1, 1]],
  leg: [[0, 1], [0.35, 0.97], [0.85, 0.88], [1, 0.94]], calf: [[0, 0.98], [0.28, 1.16], [0.7, 0.86], [1, 0.8]], foot: [[0, 1], [0.35, 0.92], [0.8, 1.05], [1, 0.95]], fg: [[0, 1], [1, 0.85]]
};
const HAND_FLAT = [1.55, 0.62], FOOT_FLAT = [0.7, 1.5];
const TORSO_K = [[72, 20, 13, -1], [78, 30, 17, -1], [88, 41, 21, 0], [104, 42, 23, 2], [124, 39, 22.5, 1.5], [142, 35, 21, 0.5], [152, 33.5, 20, 0.5]];
const ABDOMEN_K = [[146, 34, 20.5, 0.5], [166, 32.5, 19.5, 0.5], [186, 33, 20.5, 0], [206, 38, 22.5, -1.5], [224, 41, 23, -2], [236, 39, 21, -1]];
const NECK_K = [[54, 11.5, 12, 1], [72, 12, 12.5, 0], [84, 18, 14, -1]];
const FINGERS = [[5.2, 16, 2.15], [1.8, 18.5, 2.2], [-1.6, 17.5, 2.15], [-4.9, 13.5, 1.9]], THUMB = [0.25, 6.5, 13, 2.5, 0.75, 0.66];
const CYL = (n, x, z, ks, k, cls) => { const sk = ks.map((q) => [q[0], q[1] * k, q[2] * k, q[3] * k]); const ma = Math.max(...sk.map((q) => q[1])), mb = Math.max(...sk.map((q) => q[2])), c = [n, x, z, ks[0][0], ks[ks.length - 1][0], ma, ma, mb, mb, 'c', cls || '', null, null]; c[PROF_I] = sk; return c; };
const OPEN_K = 'open', TRIM = 'trim', OPEN_WALL = 3.5, OPEN_FLOOR = 14, OPEN_SUB = 4, CAV_K = 0.8, ARC_EXP = 0.7, RR_N = 4, HALF_PI = Math.PI / 2, FLAT_CLS = 'c', TOTE_SEG = 14, HANDLE_SEG = 14;
const opened = (p) => { p[12] = OPEN_K; return p; };
const arcSegs = (n, c, rx, ry, a0, a1, k, r, flat, dark) => Array.from({ length: k }, (_, i) => { const at = (j) => { const a = a0 + (a1 - a0) * j / k, cs = Math.cos(a), sn = Math.sin(a); return [c[0] + rx * Math.sign(cs) * Math.abs(cs) ** ARC_EXP, c[1] + ry * Math.sign(sn) * Math.abs(sn) ** ARC_EXP, c[2]]; }; return SG(n + i, at(i), at(i + 1), r, r, dark, null, flat); });
const rrHalf = (hw, y0, y1, r) => { const arc = (cx, cy, a0) => Array.from({ length: RR_N + 1 }, (_, i) => { const a = a0 + HALF_PI * i / RR_N; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }); return [[0, y0]].concat(arc(hw - r, y0 + r, -HALF_PI), arc(hw - r, y1 - r, 0), [[0, y1]]); };
const panel = (n, hw, y0, y1, r, b, cls) => [n, 0, 0, y0, y1, hw, hw, b, b, FLAT_CLS, cls || '', SIL(rrHalf(hw, y0, y1, r))];
const patch = (n, x0, y0, x1, y1, r, b) => { const hw = (x1 - x0) / 2, cx = (x0 + x1) / 2; return [n, 0, 0, y0, y1, hw, hw, b, b, FLAT_CLS, 'dark', SIL(rrHalf(hw, y0, y1, r)).map((q) => [q[0] + cx, q[1]])]; };
const bar = (n, x0, y0, x1, y1, b) => [n, 0, 0, y0, y1, Math.max(Math.abs(x0), Math.abs(x1)), Math.max(Math.abs(x0), Math.abs(x1)), b, b, FLAT_CLS, TRIM, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]];
const bodyParts = (armsUp, legsOpen, k) => {
  const ax = 54 + (k - 1) * 40, sx = 47 + (k - 1) * 36, lx = 19 + (k - 1) * 16, hk = Math.sqrt(k), sr = 13 * k;
  const out = [CYL('abdomen', 0, 0, ABDOMEN_K, k), CYL('torso', 0, 0, TORSO_K, k), CYL('neck', 0, 0, NECK_K, hk), ['head', 0, 1, 8, 64, 19, 19, 22, 22, 'e'],
    ['shL', -sx, 0, 74, 108, sr, sr, sr, sr, 'e'], ['shR', sx, 0, 74, 108, sr, sr, sr, sr, 'e']];
  const add3 = (a, b, m) => [a[0] + b[0] * m, a[1] + b[1] * m, a[2] + b[2] * m];
  const hand = (S, A, B) => {
    const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], L = Math.hypot(d[0], d[1], d[2]) || 1, u = d.map((v) => v / L), z = [0, 0, 1], hb = add3(B, u, -2 * hk);
    FINGERS.forEach((f, i) => { const b0 = add3(hb, z, f[0] * hk); out.push(SG('fg' + i + S, b0, add3(b0, u, f[1]), f[2] * hk, f[2] * hk, false, PROF.fg)); });
    const tb = add3(add3(A, u, L * THUMB[0]), z, THUMB[1] * hk), td = [u[0] * THUMB[4], u[1] * THUMB[4], u[2] * THUMB[4] + THUMB[5]];
    out.push(SG('fgt' + S, tb, add3(tb, td, THUMB[2]), THUMB[3] * hk, THUMB[3] * hk * 0.85, false, PROF.fg));
  };
  [-1, 1].forEach((sg) => {
    const S = sg < 0 ? 'L' : 'R', arm = armsUp ? [[sg * (ax - 4), 92, 0], [sg * (ax + 66), 92, 0], [sg * (ax + 132), 92, 2], [sg * (ax + 152), 92, 3]] : [[sg * ax, 90, 0], [sg * (ax + 2), 162, 0], [sg * (ax + 4), 232, 2], [sg * (ax + 5), 254, 3]];
    out.push(SG('uarm' + S, arm[0], arm[1], 11.5 * k, 9.5 * k, false, PROF.uarm), SG('farm' + S, arm[1], arm[2], 9.5 * k, 6.2 * k, false, PROF.farm), SG('hand' + S, arm[2], arm[3], 5.5 * hk, 5 * hk, false, PROF.hand, HAND_FLAT));
    hand(S, arm[2], arm[3]);
    const fx = legsOpen ? [lx + 1, lx + 15, lx + 27, lx + 29] : [lx, lx, lx - 1, lx - 1];
    out.push(SG('leg' + S, [sg * fx[0], 230, 0], [sg * fx[1], 330, 0], 20.5 * k, 13.5 * k, false, PROF.leg), SG('calf' + S, [sg * fx[1], 330, 1], [sg * fx[2], 412, 1], 14 * k, 8 * k, false, PROF.calf),
      SG('foot' + S, [sg * fx[3], 421, -6], [sg * fx[3], 427, 36], 7.5 * hk, 5.5 * hk, false, PROF.foot, FOOT_FLAT));
  });
  return out;
};
const BODIES = {};
const GIRTHS = [['delgado', 0.8], ['medio-delgado', 0.9], ['medio', 1], ['medio-amplio', 1.15], ['amplio', 1.3]], GIRTH_LAB = 'Grosor de la zona', GIRTH_PRESETS = [0, 2, 4];
const SKIN_TONES = [['Muy claro', '#f1d3bf'], ['Claro', '#e2b99d'], ['Claro medio', '#cf9f7d'], ['Medio', '#b98664'], ['Oliva', '#a07850'], ['Moreno', '#86593b'], ['Moreno oscuro', '#664229'], ['Oscuro', '#4a2f1e']], SKIN_DEF = 3, SKIN_LAB = 'Tono de piel', SKIN_OWN = 'Otro tono', SKIN_OWN_T = 'Personalizado', INK_DARK = '#000000', INK_LIFT_L = 0.22, HEX_RE = /^#[0-9a-f]{6}$/i;
const lumOf = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
const girthK = (i) => (GIRTHS[i] || GIRTHS[0])[1];
const girthNear = (k) => GIRTHS.reduce((b, g, i) => (Math.abs(g[1] - k) < Math.abs(GIRTHS[b][1] - k) ? i : b), 0);
const scalePart = (p, f) => { const q = p.slice(); if (isSeg(q)) { q[3] *= f; q[4] *= f; return q; } [5, 6, 7, 8].forEach((i) => { q[i] *= f; }); if (q[PROF_I]) q[PROF_I] = q[PROF_I].map((r) => [r[0], r[1] * f, r[2] * f, r[3] * f]); return q; };
const shiftPart = (p, dx, dz) => { const q = p.slice(); if (isSeg(q)) { q[1] = [q[1][0] - dx, q[1][1], q[1][2] - dz]; q[2] = [q[2][0] - dx, q[2][1], q[2][2] - dz]; return q; } q[1] -= dx; q[2] -= dz; return q; };
const zoneModel = (mdl, part) => {
  const zc = mdl._zone || (mdl._zone = {}); if (zc[part]) return zc[part];
  const p = mdl.parts.find((q) => q[0] === part); if (!p) return mdl;
  const c = isSeg(p) ? v3.mul(v3.add(p[1], p[2]), 0.5) : [p[1], 0, p[2]];
  return (zc[part] = { upc: mdl.upc, max: mdl.max, zone: true, focus: part, parts: mdl.parts.map((q) => shiftPart(q, c[0], c[2])) });
};
const bodyModel = (armsUp, legsOpen, bd, zk) => {
  const b = bd == null ? BUILD_DEF : bd, ov = zk || {}, ks = Object.keys(ov).filter((n) => ov[n] != null).sort(), key = (armsUp ? 1 : 0) + '' + (legsOpen ? 1 : 0) + b + ks.map((n) => n + ov[n]).join('');
  return BODIES[key] || (BODIES[key] = { upc: 2.45, max: 40, parts: bodyParts(armsUp, legsOpen, buildK(b)).map((p) => (ov[p[0]] != null ? scalePart(p, girthK(ov[p[0]]) / buildK(b)) : p)) });
};
const MODELS = {
  body: bodyModel(false, false, BUILD_DEF),
  mug: { upc: 10, max: 14, persp: true, parts: arcSegs('hd', [47, 195, 0], 39, 58, -HALF_PI, HALF_PI, HANDLE_SEG, 6.5).concat([opened(CYL('mug', 0, 0, [[110, 50.5, 50.5, 0], [113, 52.5, 52.5, 0], [122, 52, 52, 0], [266, 52, 52, 0], [276, 50.5, 50.5, 0], [280, 46, 46, 0]], 1))]) },
  tee: { upc: 3.2, max: 35, parts: [CYL('tee', 0, 0, [[90, 33, 21, 0], [95, 47, 23, 0], [104, 55, 25, 0], [140, 56, 26, 0], [220, 55, 25, 0], [292, 57, 25, 0], [303, 57.5, 24, 0]], 1), opened(CYL('_col', 0, 0, [[85, 31, 20, 0], [91, 33.5, 22, 0]], 1, TRIM))]
    .concat([-1, 1].map((sg) => SG('_sl' + sg, [sg * 46, 104, 0], [sg * 70, 136, 0], 18, 16, false, null, [0.8, 1]))) },
  tumbler: { upc: 11, max: 14, parts: [SG('straw', [10, 130, 0], [17, 84, 0], 4.2, 4.2, true), CYL('tum', 0, 0, [[154, 47, 47, 0], [158, 48, 48, 0], [300, 42, 42, 0], [322, 40.5, 40.5, 0], [330, 37, 37, 0]], 1), CYL('lid', 0, 0, [[128, 44, 44, 0], [131, 48, 48, 0], [138, 50, 50, 0], [150, 50, 50, 0], [156, 48, 48, 0]], 1, 'dark'), ['hole', 10, 0, 128, 128, 6.5, 6.5, 6.5, 6.5, 'cap', 'ink']] },
  gorra: { upc: 6.8, max: 10, parts: [CYL('gorra', 0, 0, [[118, 3, 3, 0], [122, 30, 32, 0], [136, 53, 56, 0], [160, 64, 67, 0], [196, 68, 71, 0]], 1), ['_brim', 0, 64, 193, 199, 60, 60, 58, 58, 'e'], ['_btn', 0, 0, 114, 122, 6, 6, 6, 6, 'e', TRIM]] },
  tote: { upc: 4.5, max: 32, parts: [panel('tote', 86, 124, 304, 4, 5)].concat(arcSegs('_hf', [0, 126, 5.6], 30, 64, Math.PI, 2 * Math.PI, TOTE_SEG, 3.4), arcSegs('_hb', [0, 126, -5.6], 30, 64, Math.PI, 2 * Math.PI, TOTE_SEG, 3.4)) },
  hoodie: { upc: 3.2, max: 35, parts: [CYL('hoodie', 0, 0, [[90, 34, 22, 0], [95, 48, 24, 0], [104, 56, 26, 0], [140, 57, 27, 0], [220, 56, 26, 0], [296, 57, 26, 0]], 1), CYL('_wb', 0, 0, [[294, 56.5, 25.5, 0], [310, 54, 24, 0]], 1, TRIM), opened(CYL('_col', 0, 0, [[85, 32, 21, 0], [91, 34.5, 23, 0]], 1, TRIM)), ['_hood', 0, -18, 74, 118, 38, 38, 26, 26, 'e']]
    .concat([-1, 1].flatMap((sg) => [SG('_au' + sg, [sg * 48, 103, 0], [sg * 74, 200, 3], 17, 13.5, false, null, [0.85, 1]), SG('_af' + sg, [sg * 74, 200, 3], [sg * 77, 280, 8], 13.5, 11.5, false, null, [0.85, 1]), SG('_cf' + sg, [sg * 77, 280, 8], [sg * 77.5, 294, 9], 11.8, 11, true), SG('_ds' + sg, [sg * 11, 94, 24.5], [sg * 13, 150, 27.5], 1.5, 1.5, true)])) },
  vaso: { upc: 10, max: 12, parts: [CYL('vaso', 0, 0, [[150, 45, 45, 0], [154, 46.5, 46.5, 0], [296, 39, 39, 0], [306, 37.5, 37.5, 0], [312, 34, 34, 0]], 1), CYL('_lid', 0, 0, [[124, 39, 39, 0], [127, 43, 43, 0], [136, 47.5, 47.5, 0], [150, 47.5, 47.5, 0], [154, 46, 46, 0]], 1, 'dark'), ['_sip', 0, 26, 124, 124, 9, 9, 4, 4, 'cap', 'ink']].concat(arcSegs('hd', [38, 222, 0], 36, 50, -HALF_PI, HALF_PI, HANDLE_SEG, 6)) },
  libreta: { upc: 9.5, max: 13, parts: [panel('libreta', 70, 100, 300, 5, 7), patch('_el', 54, 100, 60, 300, 1, 7)] },
  mousepad: { upc: 7.8, max: 22, parts: [panel('mousepad', 90, 130, 278, 10, 2)] },
  funda: { upc: 10, max: 7, parts: [panel('funda', 38, 120, 280, 9, 5), patch('_cam', -32, 126, -6, 156, 6, 5)] },
  almohada: { upc: 4.4, max: 38, parts: [CYL('almohada', 0, 0, [[110, 84, 3, 0], [116, 88, 13, 0], [132, 89, 21, 0], [195, 86, 25, 0], [258, 89, 21, 0], [274, 88, 13, 0], [280, 84, 3, 0]], 1)] },
  botella: { upc: 10, max: 9, parts: [CYL('botella', 0, 0, [[96, 14, 14, 0], [104, 15, 15, 0], [116, 16.5, 16.5, 0], [134, 29, 29, 0], [150, 34, 34, 0], [300, 34, 34, 0], [311, 32.5, 32.5, 0], [316, 28, 28, 0]], 1), CYL('_cap', 0, 0, [[74, 13, 13, 0], [77, 15.5, 15.5, 0], [97, 15.5, 15.5, 0]], 1, TRIM)].concat(arcSegs('_lp', [0, 74, 0], 9, 11, Math.PI, 2 * Math.PI, 4, 2.6, null, true)) },
  poster: { upc: 4, max: 48, parts: [panel('poster', 80, 100, 300, 1, 5), bar('_ft', -92, 88, 92, 100, 8), bar('_fb', -92, 300, 92, 312, 8), bar('_fl', -92, 100, -80, 300, 8), bar('_fr', 80, 100, 92, 300, 8)] }
};
const isSeg = (p) => p[9] === 's';
const rotP = (P, th) => { const c = Math.cos(rad(th)), s = Math.sin(rad(th)); return { X: 100 + P[0] * c + P[2] * s, Y: P[1], Z: -P[0] * s + P[2] * c }; };
const segFrame = (p) => {
  const A = p[1], B = p[2], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], L = Math.hypot(u[0], u[1], u[2]) || 1;
  u[0] /= L; u[1] /= L; u[2] /= L;
  let e1 = [0, 0, 1]; const d = u[2]; e1 = [e1[0] - d * u[0], e1[1] - d * u[1], e1[2] - d * u[2]];
  const l1 = Math.hypot(e1[0], e1[1], e1[2]) || 1; e1 = [e1[0] / l1, e1[1] / l1, e1[2] / l1];
  const e2 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]];
  return { A, B, u, e1, e2 };
};
const segAt = (p, t, phi, th) => {
  const f = segFrame(p), r = segR(p, t), cp = Math.cos(rad(phi)), sp = Math.sin(rad(phi));
  const n = [cp * f.e1[0] + sp * f.e2[0], cp * f.e1[1] + sp * f.e2[1], cp * f.e1[2] + sp * f.e2[2]], o = segOff(p, f, r, cp, sp);
  const P = [lerp(f.A[0], f.B[0], t) + o[0], lerp(f.A[1], f.B[1], t) + o[1], lerp(f.A[2], f.B[2], t) + o[2]];
  const q = rotP(P, th), c = Math.cos(rad(th)), s = Math.sin(rad(th));
  const a0 = rotP(f.A, th), b0 = rotP(f.B, th);
  return { X: q.X, Y: q.Y, NZ: -n[0] * s + n[2] * c, n, ang: Math.atan2(b0.Y - a0.Y, b0.X - a0.X) * 180 / Math.PI };
};
const segPath = (p, th) => {
  const a = rotP(p[1], th), b = rotP(p[2], th), r0 = p[3], r1 = p[4];
  const dx = b.X - a.X, dy = b.Y - a.Y, L = Math.hypot(dx, dy);
  if (L < Math.abs(r0 - r1) + 1) { const r = Math.max(r0, r1), cx = (a.X + b.X) / 2, cy = (a.Y + b.Y) / 2; return 'M' + f1(cx - r) + ' ' + f1(cy) + 'a' + r + ' ' + r + ' 0 1 0 ' + f1(2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + f1(-2 * r) + ' 0Z'; }
  const nx = -dy / L, ny = dx / L;
  return 'M' + f1(a.X + nx * r0) + ' ' + f1(a.Y + ny * r0) + 'L' + f1(b.X + nx * r1) + ' ' + f1(b.Y + ny * r1) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + f1(b.X - nx * r1) + ' ' + f1(b.Y - ny * r1) +
    'L' + f1(a.X - nx * r0) + ' ' + f1(a.Y - ny * r0) + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + f1(a.X + nx * r0) + ' ' + f1(a.Y + ny * r0) + 'Z';
};
const partZ = (p, th) => isSeg(p) ? (rotP(p[1], th).Z + rotP(p[2], th).Z) / 2 : projP(p, th).Z;
const mdlBox = (mdl) => {
  let y0 = 1e9, y1 = -1e9, ext = 0;
  mdl.parts.forEach((p) => {
    if (isSeg(p)) { [[p[1], p[3]], [p[2], p[4]]].forEach((e) => { y0 = Math.min(y0, e[0][1] - e[1]); y1 = Math.max(y1, e[0][1] + e[1]); ext = Math.max(ext, Math.hypot(e[0][0], e[0][2]) + e[1]); }); }
    else { y0 = Math.min(y0, p[3]); y1 = Math.max(y1, p[4]); ext = Math.max(ext, Math.hypot(p[1], p[2]) + Math.max(p[5], p[6], p[7], p[8])); }
  });
  return { y0, y1, ext };
};
const darken = (hex) => { const h = (hex || '').replace('#', ''); if (h.length !== 6) return '#2a2a2a'; const v = (i) => Math.round(parseInt(h.substr(i, 2), 16) * 0.62).toString(16).padStart(2, '0'); return '#' + v(0) + v(2) + v(4); };
const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };
const MESHES = {};
const meshOf = (mdl) => {
  if (mdl._mesh) return mdl._mesh;
  const faces = [];
  const push = (p, pts, ctr, nrm, inv) => {
    let n = nrm;
    if (!n) { n = v3.norm(v3.cross(v3.sub(pts[1], pts[0]), v3.sub(pts[pts.length - 1], pts[0]))); const c = pts.reduce((a, q) => v3.add(a, q), [0, 0, 0]).map((v) => v / pts.length); if ((v3.dot(n, v3.sub(c, ctr)) < 0) !== !!inv) n = v3.mul(n, -1); if (!isFinite(n[0])) return; }
    faces.push({ p, pts, n, sm: !nrm && pts.length === QUAD, cav: !!inv });
  };
  const N = mdl.upc > CYL_N_UPC ? CYL_N_FINE : CYL_N_BASE;
  mdl.parts.forEach((p) => {
    const t = p[9];
    if (t === 's') {
      const f = segFrame(p), L = Math.hypot(...v3.sub(f.B, f.A)), ctr = v3.mul(v3.add(f.A, f.B), 0.5), rings = [];
      const thin = p[3] < SEG_THIN, CK = thin ? CAP_THIN : CAP_FINE, ra = segR(p, 0), rb = segR(p, 1);
      for (let k = -CK; k <= 0; k++) { const a = k / CK * Math.PI / 2; rings.push([v3.add(f.A, v3.mul(f.u, ra * Math.sin(a))), ra * Math.cos(a)]); }
      for (let k = 1; k < SEG_RINGS; k++) { const tt = k / SEG_RINGS; rings.push([v3.add(f.A, v3.mul(f.u, L * tt)), segR(p, tt)]); }
      for (let k = 0; k <= CK; k++) { const a = k / CK * Math.PI / 2; rings.push([v3.add(f.B, v3.mul(f.u, rb * Math.sin(a))), rb * Math.cos(a)]); }
      const M = thin ? RING_THIN : RING_FINE, ring = (c, r) => { const out = []; for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2; out.push(v3.add(c, segOff(p, f, r, Math.cos(a), Math.sin(a)))); } return out; };
      const R = rings.map((q) => ring(q[0], q[1]));
      for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < M; i++) { const i2 = (i + 1) % M; const loc = v3.add(rings[j][0], v3.mul(v3.sub(rings[j + 1][0], rings[j][0]), 0.5)); push(p, [R[j][i], R[j][i2], R[j + 1][i2], R[j + 1][i]], loc); }
      return;
    }
    if (t === 'cap') { const pts = []; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; pts.push([p[1] + p[5] * Math.sin(a), p[3] - 0.4, p[2] + p[7] * Math.cos(a)]); } faces.push({ p, pts, n: [0, -1, 0] }); return; }
    if (p[11]) {
      const sil = p[11], b = p[7], z0 = p[2];
      if (p[10] === 'dark') { faces.push({ p, pts: sil.map((q) => [p[1] + q[0], q[1], z0 + b + 0.6]), n: [0, 0, 1] }); return; }
      faces.push({ p, pts: sil.map((q) => [p[1] + q[0], q[1], z0 + b]), n: [0, 0, 1] });
      faces.push({ p, pts: sil.map((q) => [p[1] + q[0], q[1], z0 - b]).reverse(), n: [0, 0, -1] });
      const inside = (x, y) => { let c = false; for (let i = 0, j = sil.length - 1; i < sil.length; j = i++) { const xi = sil[i][0], yi = sil[i][1], xj = sil[j][0], yj = sil[j][1]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; };
      for (let i = 0; i < sil.length; i++) { const a = sil[i], c = sil[(i + 1) % sil.length]; let nx = c[1] - a[1], ny = -(c[0] - a[0]); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; if (inside(mx + nx * 0.8, my + ny * 0.8)) { nx = -nx; ny = -ny; } faces.push({ p, pts: [[p[1] + a[0], a[1], z0 + b], [p[1] + c[0], c[1], z0 + b], [p[1] + c[0], c[1], z0 - b], [p[1] + a[0], a[1], z0 - b]], n: [nx, ny, 0] }); }
      return;
    }
    if (t === 'e') {
      const cx = p[1], cz = p[2], yc = (p[3] + p[4]) / 2, ry = (p[4] - p[3]) / 2, ax = p[5], bz = p[7], LAT = ELL_LAT, LON = ELL_LON, ctr = [cx, yc, cz];
      const P = (i, j) => { const th = i / LAT * Math.PI, ph = j / LON * Math.PI * 2; return [cx + ax * Math.sin(th) * Math.sin(ph), yc - ry * Math.cos(th), cz + bz * Math.sin(th) * Math.cos(ph)]; };
      for (let i = 0; i < LAT; i++) for (let j = 0; j < LON; j++) { const q = i === 0 ? [P(i, j), P(i + 1, j + 1), P(i + 1, j)] : i === LAT - 1 ? [P(i, j), P(i, j + 1), P(i + 1, j)] : [P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)]; push(p, q, ctr); }
      return;
    }
    const ring = (y, d = 0) => { const ab = dims(p, y), out = []; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; out.push([p[1] + (ab[0] - d) * Math.sin(a), y, p[2] + (ab[2] || 0) + (ab[1] - d) * Math.cos(a)]); } return out; };
    const ys = p[PROF_I] ? p[PROF_I].reduce((acc, q, i, ks) => i ? acc.concat(Array.from({ length: CYL_SUB }, (_, j) => ks[i - 1][0] + (q[0] - ks[i - 1][0]) * (j + 1) / CYL_SUB)) : [q[0]], []) : [p[3], p[4]];
    const RS = ys.map((y) => ring(y)), r0 = RS[0], r1 = RS[RS.length - 1], ctr = [p[1], (p[3] + p[4]) / 2, p[2]];
    for (let j = 0; j < RS.length - 1; j++) for (let i = 0; i < N; i++) { const i2 = (i + 1) % N; push(p, [RS[j][i], RS[j][i2], RS[j + 1][i2], RS[j + 1][i]], ctr); }
    if (p[12] !== OPEN_K) faces.push({ p, pts: r0.slice().reverse(), n: [0, -1, 0], top: true });
    else {
      const yIn = Math.max(p[3] + OPEN_WALL, p[4] - OPEN_FLOOR), iy = Array.from({ length: OPEN_SUB + 1 }, (_, j) => p[3] + (yIn - p[3]) * j / OPEN_SUB), IR = iy.map((y) => ring(y, OPEN_WALL));
      for (let i = 0; i < N; i++) { const i2 = (i + 1) % N; faces.push({ p, pts: [r0[i2], r0[i], IR[0][i], IR[0][i2]], n: [0, -1, 0], rim: true }); }
      for (let j = 0; j < IR.length - 1; j++) for (let i = 0; i < N; i++) { const i2 = (i + 1) % N; push(p, [IR[j][i], IR[j][i2], IR[j + 1][i2], IR[j + 1][i]], [p[1], (iy[j] + iy[j + 1]) / 2, p[2]], null, true); }
      faces.push({ p, pts: IR[IR.length - 1].slice().reverse(), n: [0, -1, 0], cav: true });
    }
    faces.push({ p, pts: r1, n: [0, 1, 0] });
  });
  const vk = (f, q) => f.p[0] + q.map((v) => Math.round(v * VN_Q)).join(','), acc = new Map();
  faces.forEach((f) => { if (f.sm) f.pts.forEach((q) => { const key = vk(f, q); acc.set(key, v3.add(acc.get(key) || [0, 0, 0], f.n)); }); });
  faces.forEach((f) => { if (f.sm) f.vn = f.pts.map((q) => v3.norm(acc.get(vk(f, q)))); });
  let y0 = 1e9, y1 = -1e9, rxz = 0;
  faces.forEach((f) => f.pts.forEach((q) => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); rxz = Math.max(rxz, Math.hypot(q[0], q[2])); }));
  const cy = (y0 + y1) / 2; let rb = 0;
  faces.forEach((f) => f.pts.forEach((q) => { rb = Math.max(rb, Math.hypot(q[0], q[1] - cy, q[2])); }));
  mdl._mesh = { faces, y0, y1, cy, rxz, rb };
  return mdl._mesh;
};
const surf = (mdl, dec) => {
  const p = mdl.parts.find((q) => q[0] === dec.part); if (!p) return null;
  if (p[9] === 's') { const f = segFrame(p), t = dec.t == null ? 0.5 : dec.t, r = segR(p, t), cp = Math.cos(rad(dec.phi)), sp = Math.sin(rad(dec.phi)); const n = v3.norm(v3.add(v3.mul(f.e1, cp), v3.mul(f.e2, sp))); const P = v3.add(v3.add(f.A, v3.mul(v3.sub(f.B, f.A), t)), segOff(p, f, r, cp, sp)); const tv = f.u; return { P, n, tv, tu: v3.norm(v3.cross(tv, n)) }; }
  const y = dec.y == null ? (p[3] + p[4]) / 2 : dec.y, sp = Math.sin(rad(dec.phi)), cp = Math.cos(rad(dec.phi));
  if (p[11]) { const s = cp >= 0 ? 1 : -1, ab = dims(p, y); return { P: [p[1] + ab[0] * sp, y, p[2] + s * p[7]], n: [0, 0, s], tu: [s, 0, 0], tv: [0, 1, 0] }; }
  let ab = dims(p, y);
  const P = [p[1] + ab[0] * sp, y, p[2] + (ab[2] || 0) + ab[1] * cp], n = v3.norm([sp / ab[0], 0, cp / ab[1]]);
  return { P, n, tu: v3.norm([cp * ab[0], 0, -sp * ab[1]]), tv: [0, 1, 0] };
};
const frontOf = (mdl, dec, th, wcm) => {
  const p = dec && mdl.parts.find((q) => q[0] === dec.part); if (!p || p[11] || !(isSeg(p) || p[9] === PART_CYL)) return null;
  const c = Math.cos(rad(th || 0)), s = Math.sin(rad(th || 0)), pr = (q) => [q[0] * c + q[2] * s, q[1]], vz = (n) => -n[0] * s + n[2] * c;
  const ax = isSeg(p) ? pr(segFrame(p).u) : [0, 1], al = Math.hypot(ax[0], ax[1]) || 1, nx = -ax[1] / al, ny = ax[0] / al;
  const span = (phis, vis) => { let lo = Infinity, hi = -Infinity; phis.forEach((phi) => { const sf = surf(mdl, Object.assign({}, dec, { phi })); if (!sf || (vis && vz(sf.n) <= FACE_MIN)) return; const q = pr(sf.P), d = q[0] * nx + q[1] * ny; lo = Math.min(lo, d); hi = Math.max(hi, d); }); return hi > lo ? (hi - lo) / mdl.upc : 0; };
  const rr = isSeg(p) ? segR(p, dec.t == null ? SEG_MID : dec.t) : (() => { const ab = dims(p, dec.y == null ? (p[3] + p[4]) / 2 : dec.y); return (ab[0] + ab[1]) / 2; })();
  const ha = wcm * mdl.upc / 2 / rr * DEG_RAD, at = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  return { limb: span(at(FRONT_N, (u) => u * FULL_TURN), false), ink: wcm ? span(at(FRONT_N, (u) => dec.phi - ha + 2 * ha * u), true) : 0, len: isSeg(p) ? Math.hypot(...v3.sub(p[2], p[1])) / mdl.upc : null };
};
const zoneAxis = (mdl) => { const p = mdl.zone && mdl.parts.find((q) => q[0] === mdl.focus); if (!p || !isSeg(p)) return null; const a = v3.norm(v3.sub(p[2], p[1])); return a[1] < 0 ? v3.mul(a, -1) : a; };
const wrapDeg = (d) => ((d + FULL_TURN / 2) % FULL_TURN + FULL_TURN) % FULL_TURN - FULL_TURN / 2;
const zoneMid = (mdl, dec) => { const p = mdl.zone && dec && mdl.parts.find((q) => q[0] === mdl.focus); return p && isSeg(p) ? [0, 1, 2].map((i) => lerp(p[1][i], p[2][i], SEG_MID)) : null; };
const alignUp = (a) => { if (!a) return (v) => v; const k = v3.cross(a, UP), sn = Math.hypot(k[0], k[1], k[2]), cs = a[1]; if (sn < AXIS_EPS) return (v) => v; const u = v3.mul(k, 1 / sn); return (v) => v3.add(v3.add(v3.mul(v, cs), v3.mul(v3.cross(u, v), sn)), v3.mul(u, v3.dot(u, v) * (1 - cs))); };
const viewOf = (st, mesh, ax, free) => { const al = alignUp(ax), un = alignUp(ax && [-ax[0], ax[1], -ax[2]]), ph = free ? st.ph || 0 : Math.max(-PH_MAX, Math.min(PH_MAX, st.ph || 0)), c = Math.cos(rad(st.th)), s = Math.sin(rad(st.th)), c2 = Math.cos(rad(ph)), s2 = Math.sin(rad(ph)), cy = mesh.cy;
  const rot = (q0) => { const q = v3.add(al(v3.sub(q0, [0, cy, 0])), [0, cy, 0]), x1 = q[0] * c + q[2] * s, z1 = -q[0] * s + q[2] * c, dy = q[1] - cy; return [x1, c2 * dy + s2 * z1, -s2 * dy + c2 * z1]; };
  const rotN = (n0) => { const n = al(n0), x1 = n[0] * c + n[2] * s, z1 = -n[0] * s + n[2] * c; return [x1, c2 * n[1] + s2 * z1, -s2 * n[1] + c2 * z1]; };
  const inv = (v) => { const dy = c2 * v[1] - s2 * v[2], z1 = s2 * v[1] + c2 * v[2]; return v3.add(un([v[0] * c - z1 * s, dy, v[0] * s + z1 * c]), [0, cy, 0]); };
  return { rot, rotN, inv };
};
const toRgb = (hex) => { const h = (hex || '').trim().replace('#', ''); if (h.length === 3) return [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16)); if (h.length >= 6) return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); const m = (hex || '').match(/\d+/g); return m ? m.slice(0, 3).map(Number) : [200, 200, 200]; };
const LIGHT = v3.norm([-0.35, -0.55, 0.78]), LIGHT_WRAP = 0.45, SHADE_AMB = 0.62, SHADE_DIF = 0.42, SPEC_EXP = 28, SPEC_K = 10, RIM_EXP = 3, RIM_K = 0.16, DPR_MAX = 2, PH_MAX = 30, ROT_K = 0.7, TILT_K = 0.5, ZONE_TILT_K = 0.35, ZONE_ZOOM_MIN = 0.5, UP = [0, 1, 0], AXIS_EPS = 1e-6;
const decToParams = (p, P) => {
  if (p[9] === 's') { const f = segFrame(p), L = Math.hypot(...v3.sub(f.B, f.A)) || 1; let t = v3.dot(v3.sub(P, f.A), f.u) / L; t = Math.max(0.08, Math.min(0.92, t)); const r = v3.sub(P, v3.add(f.A, v3.mul(f.u, t * L))); return { part: p[0], t: Math.round(t * 100) / 100, phi: Math.round(Math.atan2(v3.dot(r, f.e2), v3.dot(r, f.e1)) * 180 / Math.PI) }; }
  const ab = dims(p, P[1]);
  if (p[11]) { const s = P[2] - p[2] >= 0 ? 1 : -1, sp = Math.max(-0.98, Math.min(0.98, (P[0] - p[1]) / ab[0])); let phi = Math.asin(sp) * 180 / Math.PI; if (s < 0) phi = 180 - phi; return { part: p[0], phi: Math.round(phi), y: Math.round(P[1]) }; }
  return { part: p[0], phi: Math.round(Math.atan2((P[0] - p[1]) / ab[0], (P[2] - p[2] - (ab[2] || 0)) / ab[1]) * 180 / Math.PI), y: Math.round(P[1]) };
};
const DECAL_FACING = 0.06, SEG_MID = 0.5, DIM_PREC = 10, PART_CYL = 'c', FACE_MIN = 0.02, FRONT_N = 48, NEAR_CLIP = 4, PH_ART = 'M24 30H76V70H24Z M31 63L44 47L53 57L61 50L70 63 M62 41a4 4 0 1 0 0.1 0', PH_ALPHA = 0.45;
const PRINT_ART_SHARE = 0.58, PRINT_GAP = 4, PRINT_TOP = -8, PRINT_BOTTOM = 108, PRINT_LINE_MAX = 24, PRINT_EM = 0.8, PRINT_W = 104, ART_BOX = 100, ART_STROKE = 1.9;
const IMGS = new Map();
const imgOf = (u, onLoad) => {
  let im = IMGS.get(u);
  if (!im) { im = new Image(); im.onload = onLoad; im.src = u; IMGS.set(u, im); }
  return im.complete && im.naturalWidth ? im : null;
};
const IE_MAX = 1600, IE_CHUNK = 1 << 17, IE_MERGE_MS = 600, IE_LIVE_MS = 140, IE_TOL_K = 3, IE_LOCAL_K = 3, IE_ISLAND = 0.0015, IE_BG_SHARE = 0.6, IE_Q = 4, IE_HIT = 26, IE_PAD = 14, IE_DPR_MAX = 2, IE_CROP_MIN = 0.06, IE_DIM = 'rgba(0,0,0,.55)', IE_LINE = '#ffffff', IE_BR_K = 1.28, IE_CT_K = 2.55, IE_A = 255, IE_MID = 128, IE_PNG = 'image/png', IE_SOFT = 0.35, IE_STEP = 0.3, IE_PCT = 100, IE_QUARTER = Math.PI / 2, IE_ROTS = 4, IE_HALF_A = 128, IE_HIT_TOUCH = 34, IE_HANDLE_R = 9, IE_ZMAX = 12, IE_WHEEL_K = 0.0022, IE_WHEEL_MOUSE = 40, IE_TAP = 6, IE_LOUPE_R = 58, IE_LOUPE_K = 2.5, IE_LOUPE_CTX = 1.5, IE_LOUPE_M = 10, IE_RING_IN = 1.5, IE_RING_OUT = 3, IE_RING_DARK = 'rgba(0,0,0,.6)', IE_MOUSE = 'mouse', IE_DOT_R = 3.5;
const IE_LUMA = [0.299, 0.587, 0.114], IE_DEF = { rot: 0, cr: [0, 0, 1, 1], op: 100, br: 0, ct: 0, bw: false };
const IE_T = { crop: 'crop', bg: 'bg', brush: 'brush', adj: 'adj' }, IE_ERASE = 'erase', IE_RESTORE = 'restore';
const IE_UI = { tool: IE_T.crop, asp: 0, tol: 30, fe: 1, bs: 28, bm: IE_ERASE };
const ieTick = () => new Promise((r) => setTimeout(r));
const ieDist = (d, i, r, g, b) => { const rm = (d[i] + r) / 2, dr = d[i] - r, dg = d[i + 1] - g, db = d[i + 2] - b; return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db); };
const mkIe = (im, prev, onChange) => {
  const k0 = Math.min(1, IE_MAX / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k0)), h = Math.max(1, Math.round(im.naturalHeight * k0)), n = w * h;
  const sc = document.createElement('canvas'); sc.width = w; sc.height = h; const sg = sc.getContext('2d', { willReadFrequently: true }); sg.drawImage(im, 0, 0, w, h);
  const src = sg.getImageData(0, 0, w, h).data, cc = document.createElement('canvas'); cc.width = w; cc.height = h; const cg = cc.getContext('2d'), out = cg.createImageData(w, h);
  const st0 = prev && prev.m && prev.m.length === n ? Object.assign({}, IE_DEF, prev) : Object.assign({}, IE_DEF, { m: new Uint8Array(n).fill(IE_A) });
  let st = st0, last = 0, cv = null, dpr = 1, run = 0, auto = null, drag = null, lt = 0, cam = { z: 1, cx: 1 / 2, cy: 1 / 2 }, hov = null, cur = null, mouse = true, pinch = null, fitDue = false;
  const pts = new Map(), lc = document.createElement('canvas');
  const past = [], fut = [], ie = { ready: true, busy: false, ui: IE_UI };
  const ping = () => onChange();
  const compose = (r) => {
    const x0 = r ? r[0] : 0, y0 = r ? r[1] : 0, x1 = r ? r[2] : w, y1 = r ? r[3] : h, c = st.ct * IE_CT_K, f = 259 * (c + 255) / (255 * (259 - c)), b = st.br * IE_BR_K, o = st.op / IE_PCT, d = out.data, m = st.m;
    for (let y = y0; y < y1; y++) for (let p = y * w + x0, i = p * 4, e = y * w + x1; p < e; p++, i += 4) {
      let R = (src[i] - IE_MID) * f + IE_MID + b, G = (src[i + 1] - IE_MID) * f + IE_MID + b, B = (src[i + 2] - IE_MID) * f + IE_MID + b;
      if (st.bw) { R = G = B = R * IE_LUMA[0] + G * IE_LUMA[1] + B * IE_LUMA[2]; }
      d[i] = R; d[i + 1] = G; d[i + 2] = B; d[i + 3] = src[i + 3] * m[p] / IE_A * o;
    }
    cg.putImageData(out, 0, 0, x0, y0, x1 - x0, y1 - y0);
  };
  const dims = () => st.rot % 2 ? [h, w] : [w, h];
  const view = () => { const W = cv.width, H = cv.height, dm = dims(), pad = IE_PAD * dpr, s0 = Math.min((W - 2 * pad) / dm[0], (H - 2 * pad) / dm[1]), s = s0 * cam.z; return { s, s0, pad, W, H, ox: W / 2 - cam.cx * dm[0] * s, oy: H / 2 - cam.cy * dm[1] * s, RW: dm[0], RH: dm[1] }; };
  const clamp01 = (x) => Math.max(0, Math.min(1, x)), zClamp = (z) => Math.max(1, Math.min(IE_ZMAX, z));
  const zoomTo = (z, anchor, to) => { const v = view(), u = [(anchor[0] - v.ox) / (v.RW * v.s), (anchor[1] - v.oy) / (v.RH * v.s)], z1 = zClamp(z), s1 = v.s0 * z1; cam = { z: z1, cx: clamp01((v.W / 2 - to[0]) / (v.RW * s1) + u[0]), cy: clamp01((v.H / 2 - to[1]) / (v.RH * s1) + u[1]) }; };
  const fit = () => { if (!cv || !cv.width) { fitDue = true; return; } fitDue = false; const v = view(), c = st.cr; cam = { z: zClamp(Math.min((v.W - 2 * v.pad) / ((c[2] - c[0]) * v.RW * v.s0), (v.H - 2 * v.pad) / ((c[3] - c[1]) * v.RH * v.s0))), cx: (c[0] + c[2]) / 2, cy: (c[1] + c[3]) / 2 }; };
  const dot = (g, p) => { g.beginPath(); g.arc(p[0], p[1], IE_DOT_R * dpr, 0, 2 * Math.PI); g.fillStyle = IE_LINE; g.fill(); g.lineWidth = IE_RING_IN * dpr; g.strokeStyle = IE_RING_DARK; g.stroke(); };
  const brushAt = (W, H) => { if (mouse) return hov || [W / 2, H / 2]; if (!cur) cur = [W / 2, H / 2]; cur = [Math.max(0, Math.min(W, cur[0])), Math.max(0, Math.min(H, cur[1]))]; return cur; };
  const ring = (g, p, R) => { g.lineWidth = IE_RING_OUT * dpr; g.strokeStyle = IE_RING_DARK; g.beginPath(); g.arc(p[0], p[1], R, 0, 2 * Math.PI); g.stroke(); g.lineWidth = IE_RING_IN * dpr; g.strokeStyle = IE_LINE; g.stroke(); };
  const loupe = (g, p, W, H) => {
    const R = IE_LOUPE_R * dpr, m = IE_LOUPE_M * dpr, sr = Math.max(R / IE_LOUPE_K, ie.ui.bs * dpr * IE_LOUPE_CTX), x = p[0] < W / 2 ? W - m - R : m + R, y = p[1] < H / 2 ? H - m - R : m + R;
    if (lc.width !== 2 * R) { lc.width = 2 * R; lc.height = 2 * R; }
    const lg = lc.getContext('2d'); lg.clearRect(0, 0, 2 * R, 2 * R); lg.drawImage(cv, p[0] - sr, p[1] - sr, 2 * sr, 2 * sr, 0, 0, 2 * R, 2 * R);
    g.save(); g.beginPath(); g.arc(x, y, R, 0, 2 * Math.PI); g.clip(); g.clearRect(x - R, y - R, 2 * R, 2 * R); g.drawImage(lc, x - R, y - R); g.restore(); ring(g, [x, y], R);
  };
  const cropPx = (v) => [v.ox + st.cr[0] * v.RW * v.s, v.oy + st.cr[1] * v.RH * v.s, v.ox + st.cr[2] * v.RW * v.s, v.oy + st.cr[3] * v.RH * v.s];
  const toSrc = (X, Y) => [[X, Y], [Y, h - 1 - X], [w - 1 - X, h - 1 - Y], [w - 1 - Y, X]][st.rot];
  const at = (ev) => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) * cv.width / r.width, (ev.clientY - r.top) * cv.height / r.height]; };
  const norm = (v, pt) => [Math.max(0, Math.min(1, (pt[0] - v.ox) / (v.RW * v.s))), Math.max(0, Math.min(1, (pt[1] - v.oy) / (v.RH * v.s)))];
  const paint = (el) => {
    if (el) cv = el; if (!cv) return;
    const r = cv.getBoundingClientRect(); dpr = Math.min(IE_DPR_MAX, window.devicePixelRatio || 1); const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    if (fitDue) fit();
    const g = cv.getContext('2d'), v = view(), c = cropPx(v); g.clearRect(0, 0, W, H);
    g.save(); g.translate(v.ox + v.RW * v.s / 2, v.oy + v.RH * v.s / 2); g.rotate(st.rot * IE_QUARTER); g.scale(v.s, v.s); g.drawImage(cc, -w / 2, -h / 2); g.restore();
    g.fillStyle = IE_DIM; g.beginPath(); g.rect(v.ox, v.oy, v.RW * v.s, v.RH * v.s); g.rect(c[0], c[1], c[2] - c[0], c[3] - c[1]); g.fill('evenodd');
    if (ie.ui.tool === IE_T.brush) { const p = brushAt(W, H); ring(g, p, ie.ui.bs * dpr); if (!mouse) dot(g, p); if (drag && drag.k === 'b') loupe(g, p, W, H); return; }
    if (ie.ui.tool !== IE_T.crop) return;
    g.strokeStyle = IE_LINE; g.fillStyle = IE_LINE; g.lineWidth = dpr; g.strokeRect(c[0], c[1], c[2] - c[0], c[3] - c[1]);
    const hr = IE_HANDLE_R * dpr; [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]].forEach((q) => { g.beginPath(); g.arc(q[0], q[1], hr, 0, 2 * Math.PI); g.fill(); g.lineWidth = IE_RING_IN * dpr; g.strokeStyle = IE_RING_DARK; g.stroke(); });
  };
  const show = (r) => { compose(r); paint(); };
  const push = (keepAuto) => { past.push(st); fut.length = 0; last = Date.now(); if (!keepAuto) auto = null; };
  const travel = (a, b) => { if (!a.length || ie.busy) return; run++; auto = null; b.push(st); st = a.pop(); show(); ping(); };
  const blurKeep = async (keep, fe, tok) => {
    if (!fe) return keep;
    const tmp = new Uint8Array(n), res = new Uint8Array(n), win = fe * 2 + 1;
    for (let y = 0; y < h; y++) { let s = 0; const row = y * w; for (let x = -fe; x <= fe; x++) s += keep[row + Math.max(0, Math.min(w - 1, x))]; for (let x = 0; x < w; x++) { tmp[row + x] = s / win; s += keep[row + Math.min(w - 1, x + fe + 1)] - keep[row + Math.max(0, x - fe)]; } if (y % IE_Q === 0) { await ieTick(); if (tok !== run) return null; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -fe; y <= fe; y++) s += tmp[Math.max(0, Math.min(h - 1, y)) * w + x]; for (let y = 0; y < h; y++) { res[y * w + x] = s / win; s += tmp[Math.min(h - 1, y + fe + 1) * w + x] - tmp[Math.max(0, y - fe) * w + x]; } if (x % IE_Q === 0 && x) { await ieTick(); if (tok !== run) return null; } }
    return res;
  };
  const fill = async (seeds, test, tok, vis) => {
    const q = new Int32Array(n); let qh = 0, qt = 0;
    seeds.forEach((p) => { if (!vis[p]) { vis[p] = 1; q[qt++] = p; } });
    while (qh < qt) {
      const p = q[qh++], x = p % w;
      if (x > 0 && !vis[p - 1] && test(p - 1, p)) { vis[p - 1] = 1; q[qt++] = p - 1; }
      if (x < w - 1 && !vis[p + 1] && test(p + 1, p)) { vis[p + 1] = 1; q[qt++] = p + 1; }
      if (p >= w && !vis[p - w] && test(p - w, p)) { vis[p - w] = 1; q[qt++] = p - w; }
      if (p < n - w && !vis[p + w] && test(p + w, p)) { vis[p + w] = 1; q[qt++] = p + w; }
      if (qh % IE_CHUNK === 0) { await ieTick(); if (tok !== run) return null; }
    }
    return vis;
  };
  const islands = async (bg, tok) => {
    const seen = new Uint8Array(n), q = new Int32Array(n), cap = Math.max(1, Math.round(n * IE_ISLAND));
    for (let s = 0; s < n; s++) {
      if (bg[s] || seen[s]) continue;
      let qh = 0, qt = 0; seen[s] = 1; q[qt++] = s;
      while (qh < qt) { const p = q[qh++], x = p % w; [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p < n - w ? p + w : -1].forEach((t) => { if (t >= 0 && !bg[t] && !seen[t]) { seen[t] = 1; q[qt++] = t; } }); }
      if (qt < cap) for (let i = 0; i < qt; i++) bg[q[i]] = 1;
      if (s % IE_CHUNK === 0) { await ieTick(); if (tok !== run) return null; }
    }
    return bg;
  };
  const apply = async (bg, base, fe, tok) => {
    const keep = new Uint8Array(n); for (let p = 0; p < n; p++) keep[p] = bg[p] ? 0 : IE_A;
    const soft = await blurKeep(keep, fe, tok); if (!soft) return null;
    const m = new Uint8Array(n); for (let p = 0; p < n; p++) m[p] = Math.min(base[p], soft[p]);
    return m;
  };
  const bgSeeds = () => {
    const edge = []; for (let x = 0; x < w; x++) edge.push(x, n - w + x); for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1);
    const sh = 8 - IE_Q, key = (p) => { const i = p * 4; return ((src[i] >> sh) << (IE_Q * 2)) | ((src[i + 1] >> sh) << IE_Q) | (src[i + 2] >> sh); }, cnt = new Map();
    edge.forEach((p) => { const kk = key(p); cnt.set(kk, (cnt.get(kk) || 0) + 1); });
    const keys = [...cnt.entries()].sort((a, b) => b[1] - a[1]), ok = new Set(); let acc = 0;
    for (const e of keys) { if (acc >= edge.length * IE_BG_SHARE) break; ok.add(e[0]); acc += e[1]; }
    return edge.filter((p) => ok.has(key(p)) || src[p * 4 + 3] < IE_HALF_A);
  };
  const autoRun = async (live) => {
    const tok = ++run, thr = ie.ui.tol * IE_TOL_K, fe = ie.ui.fe;
    if (!live) { push(); auto = { base: st.m }; }
    if (!auto) return;
    const base = auto.base; ie.busy = true; ping();
    const seeds = bgSeeds(), ref = new Int32Array(n); seeds.forEach((p) => { ref[p] = p; });
    const test = (t, p) => { const i = t * 4; if (src[i + 3] < IE_HALF_A) { ref[t] = ref[p]; return true; } const r = ref[p] * 4; if (Math.max(ieDist(src, i, src[r], src[r + 1], src[r + 2]), ieDist(src, i, src[p * 4], src[p * 4 + 1], src[p * 4 + 2]) * IE_LOCAL_K) > thr) return false; ref[t] = ref[p]; return true; };
    let bg = await fill(seeds, test, tok, new Uint8Array(n)); if (bg) bg = await islands(bg, tok);
    const m = bg && await apply(bg, base, fe, tok); if (tok !== run || !m) return;
    st = Object.assign({}, st, { m }); ie.busy = false; show(); ping();
  };
  const wand = async (sx, sy) => {
    const tok = ++run, thr = ie.ui.tol * IE_TOL_K, p0 = sy * w + sx, i0 = p0 * 4; push(); ie.busy = true; ping();
    const bg = await fill([p0], (t) => ieDist(src, t * 4, src[i0], src[i0 + 1], src[i0 + 2]) <= thr, tok, new Uint8Array(n));
    const m = bg && await apply(bg, st.m, ie.ui.fe, tok); if (tok !== run || !m) return;
    st = Object.assign({}, st, { m }); ie.busy = false; show(); ping();
  };
  const stamp = (a, b) => {
    const R = Math.max(1, ie.ui.bs * dpr / view().s), m = st.m, er = ie.ui.bm === IE_ERASE, dist = Math.hypot(b[0] - a[0], b[1] - a[1]), steps = Math.max(1, Math.ceil(dist / (R * IE_STEP)));
    const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0]) - R)), y0 = Math.max(0, Math.floor(Math.min(a[1], b[1]) - R)), x1 = Math.min(w, Math.ceil(Math.max(a[0], b[0]) + R + 1)), y1 = Math.min(h, Math.ceil(Math.max(a[1], b[1]) + R + 1));
    for (let s = 0; s <= steps; s++) {
      const cx = a[0] + (b[0] - a[0]) * s / steps, cy = a[1] + (b[1] - a[1]) * s / steps;
      for (let y = Math.max(0, Math.floor(cy - R)); y < Math.min(h, Math.ceil(cy + R + 1)); y++) for (let x = Math.max(0, Math.floor(cx - R)); x < Math.min(w, Math.ceil(cx + R + 1)); x++) {
        const d = Math.hypot(x - cx, y - cy) / R; if (d > 1) continue;
        const t = d < 1 - IE_SOFT ? 1 : (1 - d) / IE_SOFT, p = y * w + x; m[p] = er ? m[p] * (1 - t) : m[p] + (IE_A - m[p]) * t;
      }
    }
    show([x0, y0, x1, y1]);
  };
  const cropFrom = (F, M, dir, v) => {
    const a = ie.ui.asp, lim = [(dir[0] > 0 ? 1 - F[0] : F[0]) * v.RW, (dir[1] > 0 ? 1 - F[1] : F[1]) * v.RH], mn = IE_CROP_MIN * Math.min(v.RW, v.RH);
    let wp = Math.max(mn, Math.min(lim[0], Math.abs(M[0] - F[0]) * v.RW)), hp = Math.max(mn, Math.min(lim[1], Math.abs(M[1] - F[1]) * v.RH));
    if (a) { if (wp / hp > a) wp = hp * a; else hp = wp / a; const k = Math.min(1, lim[0] / wp, lim[1] / hp); wp *= k; hp *= k; }
    const ex = F[0] + dir[0] * wp / v.RW, ey = F[1] + dir[1] * hp / v.RH;
    return [Math.min(F[0], ex), Math.min(F[1], ey), Math.max(F[0], ex), Math.max(F[1], ey)];
  };
  ie.aspect = (a) => {
    const dm = dims(), c = st.cr; push();
    if (a) { let wp = Math.min(dm[0], dm[1] * a), hp = wp / a; const cx = Math.min(Math.max((c[0] + c[2]) / 2 * dm[0], wp / 2), dm[0] - wp / 2), cy = Math.min(Math.max((c[1] + c[3]) / 2 * dm[1], hp / 2), dm[1] - hp / 2); st = Object.assign({}, st, { cr: [(cx - wp / 2) / dm[0], (cy - hp / 2) / dm[1], (cx + wp / 2) / dm[0], (cy + hp / 2) / dm[1]] }); }
    else st = Object.assign({}, st, { cr: IE_DEF.cr });
    paint(); ping();
  };
  ie.rotate = () => { const c = st.cr; push(); st = Object.assign({}, st, { rot: (st.rot + 1) % IE_ROTS, cr: [1 - c[3], c[0], 1 - c[1], c[2]] }); fit(); paint(); ping(); };
  ie.fit = () => { fit(); paint(); };
  ie.adj = (nx) => { if (Date.now() - last > IE_MERGE_MS) push(); last = Date.now(); st = Object.assign({}, st, nx); show(); ping(); };
  ie.auto = () => { if (!ie.busy) autoRun(false); };
  ie.live = () => { if (!auto) return; clearTimeout(lt); lt = setTimeout(() => autoRun(true), IE_LIVE_MS); };
  ie.reset = () => { push(); st = Object.assign({}, IE_DEF, { m: new Uint8Array(n).fill(IE_A) }); fit(); show(); ping(); };
  ie.undo = () => travel(past, fut); ie.redo = () => travel(fut, past);
  ie.cur = () => st; ie.canUndo = () => past.length > 0; ie.canRedo = () => fut.length > 0; ie.changed = () => st !== st0;
  ie.saved = () => ({ m: st.m, rot: st.rot, cr: st.cr, op: st.op, br: st.br, ct: st.ct, bw: st.bw });
  ie.paint = paint;
  ie.exp = () => {
    const dm = dims(), c = st.cr, x0 = Math.round(c[0] * dm[0]), y0 = Math.round(c[1] * dm[1]), o = document.createElement('canvas');
    o.width = Math.max(1, Math.round((c[2] - c[0]) * dm[0])); o.height = Math.max(1, Math.round((c[3] - c[1]) * dm[1]));
    const g = o.getContext('2d'); g.translate(dm[0] / 2 - x0, dm[1] / 2 - y0); g.rotate(st.rot * IE_QUARTER); g.drawImage(cc, -w / 2, -h / 2);
    return new Promise((r) => o.toBlob(r, IE_PNG));
  };
  const px = (v, pt) => { const u = norm(v, pt); return toSrc(Math.min(v.RW - 1, Math.floor(u[0] * v.RW)), Math.min(v.RH - 1, Math.floor(u[1] * v.RH))); };
  const pair = () => { const q = [...pts.values()]; return { d: Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) || 1, mid: [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2] }; };
  const drop = () => { if (drag && drag.pushed) { st = past.pop(); show(); } drag = null; };
  ie.wheel = (ev, el) => {
    cv = el; if (ie.busy || !cv.width) return; ev.preventDefault();
    const pt = at(ev), v = view();
    if (ev.ctrlKey || ev.deltaMode || (!ev.deltaX && Math.abs(ev.deltaY) >= IE_WHEEL_MOUSE)) zoomTo(cam.z * Math.exp(-ev.deltaY * IE_WHEEL_K), pt, pt);
    else { const d = ev.deltaX * dpr, e = ev.deltaY * dpr; cam = { z: cam.z, cx: clamp01(cam.cx + d / (v.RW * v.s)), cy: clamp01(cam.cy + e / (v.RH * v.s)) }; }
    paint();
  };
  ie.ptr = (ev, el) => {
    cv = el; const t = ev.type, pt = at(ev);
    if (t === 'pointerdown') mouse = ev.pointerType === IE_MOUSE;
    if (t === 'pointerleave') { if (ev.pointerType === IE_MOUSE && !drag) { hov = null; paint(); } return; }
    if (t === 'pointerdown') {
      if (ie.busy || !cv.width) return;
      pts.set(ev.pointerId, pt); cv.setPointerCapture(ev.pointerId); ev.preventDefault();
      if (pts.size === 2) { drop(); const pr = pair(); pinch = { d0: pr.d, m0: pr.mid, cam0: cam }; return; }
      if (pts.size > 2) return;
      hov = pt;
      const v = view(), tool = ie.ui.tool, pan = { k: 'p', p0: pt, cam0: cam, moved: false };
      if (tool === IE_T.crop) {
        const c = cropPx(v), hit = (ev.pointerType === IE_MOUSE ? IE_HIT : IE_HIT_TOUCH) * dpr, cs = [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]], ci = cs.findIndex((q) => Math.hypot(q[0] - pt[0], q[1] - pt[1]) <= hit);
        if (ci >= 0) { const o = cs[(ci + 2) % cs.length], F = norm(v, o); drag = { k: 'c', F, dir: [Math.sign(cs[ci][0] - o[0]), Math.sign(cs[ci][1] - o[1])] }; }
        else if (pt[0] > c[0] && pt[0] < c[2] && pt[1] > c[1] && pt[1] < c[3]) drag = { k: 'm', p0: norm(v, pt), cr: st.cr };
        else drag = pan;
      } else if (tool === IE_T.bg) drag = Object.assign(pan, { k: 'w', sp: px(v, pt) });
      else if (tool === IE_T.brush) {
        const c0 = mouse ? pt : brushAt(cv.width, cv.height);
        if (!mouse && Math.hypot(c0[0] - pt[0], c0[1] - pt[1]) > Math.max(ie.ui.bs, IE_HIT_TOUCH) * dpr) drag = Object.assign(pan, { k: 'd' });
        else { const sp = px(v, c0); push(); st = Object.assign({}, st, { m: st.m.slice() }); drag = { k: 'b', last: sp, pushed: true, off: [c0[0] - pt[0], c0[1] - pt[1]] }; stamp(sp, sp); paint(); }
      }
      else drag = pan;
      return;
    }
    if (t === 'pointermove') {
      if (pts.has(ev.pointerId)) pts.set(ev.pointerId, pt);
      if (pinch) { if (pts.size < 2) return; const pr = pair(); cam = pinch.cam0; zoomTo(pinch.cam0.z * pr.d / pinch.d0, pinch.m0, pr.mid); paint(); return; }
      hov = pt;
      if (!drag) { if (ie.ui.tool === IE_T.brush) paint(); return; }
      const v = view();
      if ((drag.k === 'c' || drag.k === 'm') && !drag.pushed) { push(); drag.pushed = true; }
      if (drag.k === 'c') { st = Object.assign({}, st, { cr: cropFrom(drag.F, norm(v, pt), drag.dir, v) }); paint(); }
      else if (drag.k === 'm') { const u = norm(v, pt), c = drag.cr, dx = Math.max(-c[0], Math.min(1 - c[2], u[0] - drag.p0[0])), dy = Math.max(-c[1], Math.min(1 - c[3], u[1] - drag.p0[1])); st = Object.assign({}, st, { cr: [c[0] + dx, c[1] + dy, c[2] + dx, c[3] + dy] }); paint(); }
      else if (drag.k === 'b') { const bp = [pt[0] + drag.off[0], pt[1] + drag.off[1]], sp = px(v, bp); if (!mouse) cur = bp; stamp(drag.last, sp); drag.last = sp; }
      else {
        if (!drag.moved && Math.hypot(pt[0] - drag.p0[0], pt[1] - drag.p0[1]) < IE_TAP * dpr) return;
        drag.moved = true; const c0 = drag.cam0; cam = { z: c0.z, cx: clamp01(c0.cx - (pt[0] - drag.p0[0]) / (v.RW * v.s)), cy: clamp01(c0.cy - (pt[1] - drag.p0[1]) / (v.RH * v.s)) }; paint();
      }
      return;
    }
    pts.delete(ev.pointerId);
    if (pinch) { if (!pts.size) pinch = null; return; }
    if (!drag) return;
    const d = drag; drag = null;
    if (d.k === 'w' && !d.moved && t === 'pointerup') { wand(d.sp[0], d.sp[1]); return; }
    if (d.k === 'd') { if (!d.moved && t === 'pointerup') cur = pt; paint(); return; }
    if (d.k === 'b') paint();
    ping();
  };
  compose();
  return ie;
};
const INK = new Map(), INK_KEY = 'ink:', INK_RES = 2, INK_SPAN = 3, EL_SPREAD = EL_BOX * (INK_SPAN - 1) / 2, INK_ALPHA = 40, INK_WHITE = 235, INK_CACHE = 40, INK_STROKE = 5, INK_CAP = 'round', INK_BASE = 'middle', INK_PX = 'px ', INK_FONTS_OK = 'loaded', RGBA = 4;
let INK_CV = null, INK_SEQ = 0;
const TXT_W = 92, TXT_H = 92, TXT_FS_MIN = 5, TXT_FS_STEP = 0.5, TXT_UL_Y = 0.45, TXT_UL_W = 0.07, TXT_UL_MIN = 0.8, TXT_BOLD = 700, TXT_REG = 400, TXT_ITALIC = 'italic ', TXT_NORMAL = 'normal', TXT_WS = /[ \t]+/, TXT_SP = ' ', TXT_NL = '\n', TXT_LAY_MAX = 80, TXT_LEFT = 'left';
const TXT_AL = { l: 'l', c: 'c', r: 'r', j: 'j' }, TXT_DEF = { al: TXT_AL.c, col: '', b: true, i: false, ul: false, z: 1, lh: 1.2, ls: 0 };
const TXT_MORE_T = 'Personalizar texto', TXT_MORE_HINT = 'Toca Personalizar texto o mantén presionada la tarjeta para fuente, color, tamaño y alineación', TXT_POP_T = 'Estilos del texto', TXT_DONE_T = 'Listo', TXT_PV_T = 'Vista previa', TXT_KEY_SEP = ':', TXT_MOVE_PX = 10;
const TXT_ALIGNS = [[TXT_AL.l, 'Izquierda', 'M4 6h16M4 10h10M4 14h16M4 18h10'], [TXT_AL.c, 'Centro', 'M4 6h16M7 10h10M4 14h16M7 18h10'], [TXT_AL.r, 'Derecha', 'M4 6h16M10 10h10M4 14h16M10 18h10'], [TXT_AL.j, 'Justificado', 'M4 6h16M4 10h16M4 14h16M4 18h16']];
const TXT_INKS = [['Negro', '#151515'], ['Gris', '#6b6b6b'], ['Rojo', '#b3261e'], ['Azul', '#1f4fa8'], ['Verde', '#2e7d32'], ['Café', '#6d4c41'], ['Morado', '#6a3d9a']], TXT_INK_OWN = 'Color propio';
const TXT_TOGGLES = [['b', 'Negrita', 'N', 'font-weight:700'], ['i', 'Cursiva', 'C', 'font-style:italic'], ['ul', 'Subrayado', 'S', 'text-decoration:underline']];
const IE_POP_T = 'Editar imagen', IE_OPEN_T = 'Editar imagen', IE_HINT = 'Mantén presionada la tarjeta o toca Editar imagen para recortar, quitar el fondo, borrar contornos y ajustar la transparencia', IE_CANCEL_T = 'Cancelar', IE_LOAD_T = 'Cargando imagen', IE_BUSY_T = 'Procesando', IE_RESET_T = 'Restablecer todo', IE_SUM = ' (editada)', IE_STAGE_T = 'Imagen en edición';
const IE_TOOLS = [[IE_T.crop, 'Recortar'], [IE_T.bg, 'Fondo'], [IE_T.brush, 'Borrador'], [IE_T.adj, 'Ajustes']], IE_TOOLS_LAB = 'Herramienta';
const IE_ASPECTS = [['Libre', 0], ['1:1', 1], ['4:5', 0.8]], IE_ASP_LAB = 'Proporción', IE_ROT_T = 'Girar 90°', IE_APPLY_T = 'Aplicar recorte', IE_FIT_T = 'Ajustar a pantalla', IE_CROP_HINT = 'Arrastra las esquinas o mueve el recuadro y toca Aplicar recorte. Pellizca o usa la rueda para acercar';
const IE_AUTO_T = 'Quitar fondo automático', IE_WAND_HINT = 'Varita mágica: toca una zona del fondo para quitarla. Arrastra para mover la imagen. Ajusta la tolerancia y el fondo automático se actualiza al momento';
const IE_BG_SLIDERS = [['tol', 'Tolerancia', 1, 100, 1, (v) => String(v)], ['fe', 'Suavizado de borde', 0, 3, 1, (v) => v + ' px']];
const IE_MODES = [[IE_ERASE, 'Borrar'], [IE_RESTORE, 'Restaurar']], IE_MODE_LAB = 'Pincel', IE_BS = ['bs', 'Tamaño del pincel', 6, 90, 1, (v) => v + ' px'], IE_BRUSH_HINT = 'Arrastra el punto para pintar y toca la imagen para llevarlo ahí. Con mouse, pasa el cursor. Usa dos dedos o la rueda para acercar y mover';
const IE_ADJ = [['op', 'Opacidad', 10, 100, 1, (v) => v + '%'], ['br', 'Brillo', -100, 100, 1, (v) => String(v)], ['ct', 'Contraste', -100, 100, 1, (v) => String(v)]], IE_BW_T = 'Blanco y negro';
const TXT_PCT = 100, TXT_SLIDERS = [['z', 'Tamaño', 0.5, 1.5, 0.05, (v) => Math.round(v * TXT_PCT) + '%'], ['lh', 'Interlineado', 0.8, 2, 0.05, (v) => v.toFixed(2)], ['ls', 'Espaciado entre letras', -2, 8, 0.5, (v) => v + ' px']];
const txtSum = (e) => {
  const st = txtSt(e), ink = TXT_INKS.find((c) => c[1] === st.col);
  return [st.al !== TXT_DEF.al && TXT_SUM[st.al], !st.b && TXT_SUM_THIN, st.i && TXT_TOGGLES[1][1].toLowerCase(), st.ul && TXT_TOGGLES[2][1].toLowerCase(), st.col && TXT_INK_LAB.toLowerCase() + ' ' + (ink ? ink[0].toLowerCase() : st.col), st.z !== TXT_DEF.z && TXT_SLIDERS[0][1].toLowerCase() + ' ' + TXT_SLIDERS[0][5](st.z), st.lh !== TXT_DEF.lh && TXT_SLIDERS[1][1].toLowerCase() + ' ' + TXT_SLIDERS[1][5](st.lh), st.ls !== TXT_DEF.ls && TXT_SLIDERS[2][1].toLowerCase() + ' ' + TXT_SLIDERS[2][5](st.ls)].filter(Boolean).join(TXT_SUM_SEP);
};
const TXT_AL_LAB = 'Alineación', TXT_INK_LAB = 'Color', TXT_STY_LAB = 'Estilo', TXT_SUM_THIN = 'sin negrita', TXT_LINE_SEP = ' / ', TXT_SUM_SEP = ', ', TXT_SUM = { [TXT_AL.l]: 'izquierda', [TXT_AL.c]: 'centrado', [TXT_AL.r]: 'derecha', [TXT_AL.j]: 'justificado' };
const txtSt = (e) => Object.assign({}, TXT_DEF, e.st || {});
const txtFont = (st, fs, face) => (st.i ? TXT_ITALIC : '') + (st.b ? TXT_BOLD : TXT_REG) + ' ' + fs + INK_PX + face;
const TXT_LAY = new Map();
const fontReady = (font) => !document.fonts || document.fonts.check(font);
let TXT_CV = null;
const txtLs = (st, fs) => st.ls * fs / TEXT_FS_MAX;
const txtLay = (t, face, st) => {
  const sig = JSON.stringify([t, face, st]); if (TXT_LAY.has(sig)) return TXT_LAY.get(sig);
  if (!TXT_CV) TXT_CV = document.createElement('canvas');
  const g = TXT_CV.getContext('2d'), paras = t.split(TXT_NL);
  const rows = paras.map((p) => p.split(TXT_WS).filter(Boolean).join(TXT_SP));
  const lay = (fs) => {
    g.font = txtFont(st, fs, face);
    const mw = (x) => g.measureText(x).width + txtLs(st, fs) * x.length;
    return rows.map((t, i) => { const m = g.measureText(t), w = mw(t), il = Math.max(0, m.actualBoundingBoxLeft || 0), ir = Math.max(0, (m.actualBoundingBoxRight || 0) - m.width); return { t, w, il, ir, iw: w + il + ir, end: i === rows.length - 1 }; });
  };
  const fit = (ls) => Math.max(...ls.map((l) => l.iw), 0) <= TXT_W && ls.length * fs * st.lh <= TXT_H;
  let fs = TEXT_FS_MAX * st.z, out = lay(fs);
  if (!fit(out)) { fs = Math.max(TXT_FS_MIN, fs * Math.min(TXT_W / Math.max(...out.map((l) => l.iw), 1), TXT_H / (out.length * fs * st.lh))); out = lay(fs); }
  while (fs > TXT_FS_MIN && !fit(out)) { fs = Math.max(TXT_FS_MIN, fs - TXT_FS_STEP); out = lay(fs); }
  const sp = txtLs(st, fs), W = Math.max(...out.map((l) => l.w), 0), IW = Math.max(...out.map((l) => l.iw), 0), lh = fs * st.lh, top = FLAT_MID - (out.length - 1) * lh / 2, x0 = FLAT_MID - W / 2;
  const res = { fs, ls: sp, lines: out.map((l, i) => {
    const jw = st.al === TXT_AL.j && !l.end && l.t.indexOf(TXT_SP) > 0, lw = jw ? W : l.w;
    const ix0 = FLAT_MID - IW / 2, x = jw ? x0 : st.al === TXT_AL.l ? ix0 + l.il : st.al === TXT_AL.r ? ix0 + IW - l.ir - l.w : FLAT_MID - l.iw / 2 + l.il, y = top + i * lh;
    const ws = jw ? l.t.split(TXT_SP) : [l.t], ww = ws.map((x) => g.measureText(x).width + sp * x.length), gap = jw ? (W - ww.reduce((m, v) => m + v, 0)) / (ws.length - 1) : 0;
    let cx = x; const segs = ws.map((t, n) => { const sg = { t, x: cx }; cx += ww[n] + gap; return sg; });
    return { t: l.t, x, y, w: lw, il: jw ? 0 : l.il, ir: jw ? 0 : l.ir, jw, segs, ul: st.ul && !!l.t, uy: y + fs * TXT_UL_Y - Math.max(TXT_UL_MIN, fs * TXT_UL_W) / 2, uh: Math.max(TXT_UL_MIN, fs * TXT_UL_W) };
  }) };
  if (fontReady(txtFont(st, fs, face)) && (!document.fonts || document.fonts.status === INK_FONTS_OK)) { if (TXT_LAY.size >= TXT_LAY_MAX) TXT_LAY.delete(TXT_LAY.keys().next().value); TXT_LAY.set(sig, res); }
  return res;
};
const txtDraw = (t, face, st) => {
  const lay = txtLay(t, face, st);
  return { fs: lay.fs, lines: lay.lines, font: txtFont(st, lay.fs, face), ls: lay.ls, col: st.col, ff: 'font-family:' + face + ';font-weight:' + (st.b ? TXT_BOLD : TXT_REG) + ';font-style:' + (st.i ? TXT_ITALIC.trim() : TXT_NORMAL) + ';letter-spacing:' + lay.ls + 'px' };
};
const TXT_PV_PAD = 0.08, TXT_CAP_EM = 0.7, TXT_CM_DEC = 1, TXT_PCT_U = '%', TXT_SZ_OPEN = ' (', TXT_SZ_CLOSE = ')', TXT_SZ_KEY = 'z', EL_FULL = [0, 0, FLAT_VB, FLAT_VB], TXT_FR_Y = 0.62, TXT_FR_X = 0.12;
const elFrame = (e) => {
  const t = e.k === KIND_TEXT && e.t ? e.t.trim() : ''; if (!t) return EL_FULL;
  const lay = txtLay(t, PRINT_FONTS[e.f][1], txtSt(e)), ls = lay.lines.filter((l) => l.w > 0); if (!ls.length) return EL_FULL;
  const px = lay.fs * TXT_FR_X, py = lay.fs * TXT_FR_Y, cl = (v) => Math.max(0, Math.min(FLAT_VB, v));
  return [cl(Math.min(...ls.map((l) => l.x - l.il)) - px), cl(lay.lines[0].y - py), cl(Math.max(...ls.map((l) => l.x + l.w + l.ir)) + px), cl(lay.lines[lay.lines.length - 1].y + py)];
};
const frUV = (b, u, v) => [b[0] + (b[2] - b[0]) * u, b[1] + (b[3] - b[1]) * v];
const inkRun = (g, x, y, str, ls) => { if (!ls) { g.fillText(str, x, y); return; } Array.from(str).forEach((ch) => { g.fillText(ch, x, y); x += g.measureText(ch).width + ls; }); };
const inkText = (g, dw) => {
  g.font = dw.font; g.textAlign = TXT_LEFT; g.textBaseline = INK_BASE;
  if (dw.col) g.fillStyle = dw.col;
  dw.lines.forEach((l) => {
    if (l.jw) { const ws = l.t.split(TXT_SP), ww = ws.map((x) => g.measureText(x).width + dw.ls * x.length), gap = (l.w - ww.reduce((a, b) => a + b, 0)) / (ws.length - 1); let x = l.x; ws.forEach((wd, i) => { inkRun(g, x, l.y, wd, dw.ls); x += ww[i] + gap; }); }
    else inkRun(g, l.x, l.y, l.t, dw.ls);
    if (l.ul) g.fillRect(l.x, l.uy, l.w, l.uh);
  });
};
const shCol = (e) => (e.k === KIND_SHAPE && SHAPES[e.s][2] && e.st && e.st.col) || '';
const inkOf = (els, draw, onLoad, fr, pen) => {
  const live = els.filter((e) => e.k); if (!live.length) return null;
  const sig = JSON.stringify([fr || 0, pen || FLAT_INK].concat(live.map((e) => [e.k, e.s, e.t, e.f, e.u, e.st, e.x, e.y, e.r, e.sc, e.fx])));
  if (INK.has(sig)) return INK.get(sig);
  const n = INK_SPAN * EL_BOX * INK_RES, org = EL_BOX * INK_RES;
  if (!INK_CV) { INK_CV = document.createElement('canvas'); INK_CV.width = INK_CV.height = n; }
  const g = INK_CV.getContext('2d', { willReadFrequently: true });
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, n, n);
  let wait = !!document.fonts && document.fonts.status !== INK_FONTS_OK;
  if (wait) document.fonts.ready.then(onLoad);
  live.forEach((e) => {
    const dw = draw(e);
    g.setTransform(INK_RES, 0, 0, INK_RES, org, org);
    g.translate(e.x, e.y); g.rotate(e.r / DEG_RAD); g.scale(e.fx ? -e.sc : e.sc, e.sc); g.translate(-FLAT_MID, -FLAT_MID);
    g.fillStyle = g.strokeStyle = shCol(e) || pen || FLAT_INK;
    if (dw.isPath) { const p = new Path2D(dw.d); if (dw.fill !== FILL_NONE) g.fill(p, FILL_RULE); g.lineWidth = INK_STROKE; g.lineCap = g.lineJoin = INK_CAP; g.stroke(p); return; }
    if (dw.isText) { if (!fontReady(dw.font)) { wait = true; document.fonts.load(dw.font).then(() => { TXT_LAY.clear(); onLoad(); }); } inkText(g, dw); return; }
    const im = imgOf(dw.u, onLoad); if (!im) { wait = true; return; }
    const k = Math.min(FLAT_VB / im.naturalWidth, FLAT_VB / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    g.drawImage(im, (FLAT_VB - w) / 2, (FLAT_VB - h) / 2, w, h);
  });
  const px = g.getImageData(0, 0, n, n).data;
  let cnt = 0, x0 = n, y0 = n, x1 = -1, y1 = -1;
  const lite = !!pen && lumOf(pen) > INK_LIFT_L;
  for (let i = 0; i < n * n; i++) {
    const o = i * RGBA;
    if (px[o + 3] < INK_ALPHA || (!lite && Math.min(px[o], px[o + 1], px[o + 2]) > INK_WHITE)) continue;
    const x = i % n, y = (i - x) / n; cnt++;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (cnt && fr) { x0 = Math.max(0, Math.min(x0, Math.floor(fr.x * INK_RES + org))); y0 = Math.max(0, Math.min(y0, Math.floor(fr.y * INK_RES + org))); x1 = Math.min(n - 1, Math.max(x1, Math.ceil((fr.x + fr.w) * INK_RES + org) - 1)); y1 = Math.min(n - 1, Math.max(y1, Math.ceil((fr.y + fr.h) * INK_RES + org) - 1)); }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  let u = '';
  if (cnt && !wait) { const cv = document.createElement('canvas'); cv.width = bw; cv.height = bh; cv.getContext('2d').drawImage(INK_CV, x0, y0, bw, bh, 0, 0, bw, bh); Object.assign(cv, { complete: true, naturalWidth: bw, naturalHeight: bh }); u = INK_KEY + ++INK_SEQ; IMGS.set(u, cv); }
  const res = cnt ? { x: (x0 - org) / INK_RES, y: (y0 - org) / INK_RES, w: bw / INK_RES, h: bh / INK_RES, cov: cnt / (bw * bh), u } : null;
  if (!wait) { if (INK.size >= INK_CACHE) { const old = INK.keys().next().value, o = INK.get(old); if (o) IMGS.delete(o.u); INK.delete(old); } INK.set(sig, res); }
  return res;
};
const MASK = new Map(), MASK_CACHE = 60, MASK_PAD = 5;
const maskOf = (e, draw) => {
  const sig = JSON.stringify([e.k, e.s, e.t, e.f, e.u, e.st]);
  if (MASK.has(sig)) return MASK.get(sig);
  const cv = document.createElement('canvas'); cv.width = cv.height = FLAT_VB;
  const g = cv.getContext('2d', { willReadFrequently: true }), dw = draw(e);
  g.fillStyle = g.strokeStyle = FLAT_INK;
  if (dw.isPath) { const p = new Path2D(dw.d); g.fill(p); g.lineWidth = INK_STROKE; g.lineCap = g.lineJoin = INK_CAP; g.stroke(p); }
  else if (dw.isText) inkText(g, dw);
  else { const im = imgOf(dw.u, () => { }); if (!im) return null; const k = Math.min(FLAT_VB / im.naturalWidth, FLAT_VB / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k; g.drawImage(im, (FLAT_VB - w) / 2, (FLAT_VB - h) / 2, w, h); }
  const px = g.getImageData(0, 0, FLAT_VB, FLAT_VB).data, m = new Uint8Array(FLAT_VB * FLAT_VB);
  for (let i = 0; i < m.length; i++) m[i] = px[i * RGBA + 3] >= INK_ALPHA ? 1 : 0;
  if (MASK.size >= MASK_CACHE) MASK.delete(MASK.keys().next().value);
  MASK.set(sig, m);
  return m;
};
const elInk = (e, draw, lx, ly) => {
  if (lx < 0 || ly < 0 || lx > FLAT_VB || ly > FLAT_VB) return false;
  const m = maskOf(e, draw); if (!m) return true;
  const pad = Math.max(1, Math.round(MASK_PAD / (e.sc || 1))), cx = Math.round(lx), cy = Math.round(ly);
  for (let y = Math.max(0, cy - pad); y <= Math.min(FLAT_VB - 1, cy + pad); y++) for (let x = Math.max(0, cx - pad); x <= Math.min(FLAT_VB - 1, cx + pad); x++) if (m[y * FLAT_VB + x]) return true;
  return false;
};
const PRINT_DET_MIN = 1e-6, PRINT_ART = 'a', PRINT_L = (ART_BOX - PRINT_W) / 2, PRINT_R = ART_BOX - PRINT_L, PRINT_HIT = 3;
const clampTo = (v, lo, hi) => lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v));
const printLayout = (g, c) => {
  const tx = c.texts || [], arts = c.img ? [] : [].concat(c.art || []), hasArt = !!c.img || arts.length > 0;
  const share = tx.length ? (hasArt ? PRINT_ART_SHARE : 0) : 1, ap = c.ap || {}, items = [];
  if (share > 0) items.push({ k: PRINT_ART, s: share, arts, w: ART_BOX * share, h: ART_BOX * share, x: ap.x, y: ap.y });
  const room = PRINT_BOTTOM - PRINT_TOP - (share > 0 ? ART_BOX * share + PRINT_GAP : 0) - PRINT_GAP * Math.max(0, tx.length - 1);
  const lh = tx.length ? Math.min(PRINT_LINE_MAX, room / tx.length) : 0;
  tx.forEach((t, i) => {
    let fs = lh * PRINT_EM; g.font = '700 ' + fs + 'px ' + t.face;
    let w = g.measureText(t.t).width; if (w > PRINT_W) { fs *= PRINT_W / w; w = PRINT_W; }
    items.push({ k: i, t: t.t, face: t.face, fs, w, h: lh, x: t.x, y: t.y });
  });
  const total = items.reduce((a, it) => a + it.h, 0) + PRINT_GAP * Math.max(0, items.length - 1);
  let cur = (PRINT_TOP + PRINT_BOTTOM - total) / 2;
  items.forEach((it, i) => { it.o = i; if (it.y == null) it.y = cur + it.h / 2; cur += it.h + PRINT_GAP; it.x = clampTo(it.x == null ? ART_BOX / 2 : it.x, PRINT_L + it.w / 2, PRINT_R - it.w / 2); });
  const st = items.slice().sort((p, q) => p.y - q.y || p.o - q.o), gap = (p, q) => (p.h + q.h) / 2 + PRINT_GAP;
  st.forEach((it, i) => { it.y = Math.max(it.y, i ? st[i - 1].y + gap(st[i - 1], it) : PRINT_TOP + it.h / 2); });
  for (let i = st.length - 1; i >= 0; i--) st[i].y = Math.min(st[i].y, i < st.length - 1 ? st[i + 1].y - gap(st[i], st[i + 1]) : PRINT_BOTTOM - st[i].h / 2);
  return items;
};
const DEC_X0 = -12, DEC_X1 = 112, DEC_Y0 = -20, DEC_Y1 = 120, DEC_LIFT = 0.3, DEC_BACK = 0.02, DEC_RES_MAX = 2048, DEC_PPU_Q = 2, DEC_ADD = 'lighter', DEC_STRIPS = 18, DEC_CACHE = new WeakMap();
const decRaster = (cv, c, lay, lu, ppu) => {
  const ent = DEC_CACHE.get(cv) || { cv: document.createElement('canvas'), ly: document.createElement('canvas'), key: '', img: null };
  DEC_CACHE.set(cv, ent);
  const q = Math.pow(2, Math.ceil(Math.log2(Math.max(ppu, 1)) * DEC_PPU_Q) / DEC_PPU_Q), uw = DEC_X1 - DEC_X0, uh = DEC_Y1 - DEC_Y0, sc = Math.min(q, DEC_RES_MAX / Math.max(uw, uh));
  const key = [sc, c.ink, Math.round(lu * 100), [].concat(c.art || []).join(), JSON.stringify(lay)].join('|');
  if (ent.key === key && ent.img === c.img) return ent;
  ent.key = key; ent.img = c.img; ent.cv.width = Math.ceil(uw * sc); ent.cv.height = Math.ceil(uh * sc);
  const g = ent.cv.getContext('2d'); g.setTransform(sc, 0, 0, sc, -DEC_X0 * sc, -DEC_Y0 * sc); g.clearRect(DEC_X0, DEC_Y0, uw, uh);
  printDecal(g, c, lu, lay);
  return ent;
};
const printDecal = (g, c, lu, lay) => {
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c.ink; g.fillStyle = c.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  lay.forEach((it) => {
    if (it.k !== PRINT_ART) { g.font = '700 ' + it.fs + 'px ' + it.face; g.fillText(it.t, it.x, it.y); return; }
    g.save(); g.translate(it.x - it.w / 2, it.y - it.h / 2); g.scale(it.s, it.s);
    if (c.img) { const w = c.img.naturalWidth, h = c.img.naturalHeight, f = ART_BOX / Math.max(w, h); g.drawImage(c.img, (ART_BOX - w * f) / 2, (ART_BOX - h * f) / 2, w * f, h * f); }
    else {
      const n = it.arts.length || 1, cell = ART_BOX / n;
      try {
        if (!it.arts.length) { g.lineWidth = ART_STROKE * lu / it.s; g.globalAlpha = PH_ALPHA; g.stroke(new Path2D(PH_ART)); }
        it.arts.forEach((d, j) => { g.save(); g.translate(cell * j, (ART_BOX - cell) / 2); g.scale(1 / n, 1 / n); g.lineWidth = ART_STROKE * lu * n / it.s; if (SOLID_ARTS.has(d)) g.fill(new Path2D(d), FILL_RULE); else g.stroke(new Path2D(d)); g.restore(); });
      } catch (e) { }
    }
    g.restore();
  });
};
const printHit = (dinfo, sx, sy) => {
  if (!dinfo || !dinfo.lay) return null;
  const A = dinfo.A, det = A.a * A.d - A.b * A.c; if (Math.abs(det) < PRINT_DET_MIN) return null;
  const dx = sx - A.o[0], dy = sy - A.o[1], x = ART_BOX / 2 + (A.d * dx - A.c * dy) / det, y = ART_BOX / 2 + (A.a * dy - A.b * dx) / det;
  const it = dinfo.lay.slice().reverse().find((q) => Math.abs(x - q.x) <= q.w / 2 + PRINT_HIT && Math.abs(y - q.y) <= q.h / 2 + PRINT_HIT);
  return { x, y, it };
};
const m3draw = (cv, ctx3) => {
  const mdl = ctx3.mdl, st = ctx3.st, mesh = meshOf(mdl), zax = zoneAxis(mdl), V = viewOf(st, mesh, zax, !!mdl.zone), V0 = mdl.zone ? viewOf(Object.assign({}, st, { ph: 0 }), mesh, zax, true) : V;
  const dpr = Math.min(DPR_MAX, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
  if (!W || !H) return null;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const sf = st.dec ? surf(mdl, st.dec) : null, k0 = Math.min(W / (2 * mesh.rxz + 40), H / (2 * mesh.rb + 30));
  const frame = sf ? (TORSO_PARTS.has(st.dec.part) ? ZONE_FRAME_TORSO : ZONE_FRAME) : 1;
  ctx3.za = ctx3.fit && sf ? Math.max(1, FLAT_FIT / FLAT_VB * frame * Math.min(W, H) / (ctx3.fit * mdl.upc * k0)) : 1;
  const zm = (st.zm || 1) * ctx3.za, k = k0 * zm;
  let F = [0, 0, 0], R = 0; if (sf && (zm > 1 || mdl.zone)) { const pv = V.rot(zoneMid(mdl, st.dec) || sf.P), bl = mdl.zone ? 1 : ctx3.za > 1 ? Math.min(1, (1 - 1 / zm) / (1 - 1 / ctx3.za)) : 1 - 1 / zm; F = v3.mul(pv, bl); const tv = sf.tv ? V0.rotN(sf.tv) : null; if (tv && ctx3.za > 1 && Math.hypot(tv[0], tv[1]) > M3_ROLL_MIN) { const a = Math.atan2(tv[0], tv[1]), keep = ARM_CHAIN_RE.test(st.dec.part); R = (keep ? a : a > Math.PI / 2 ? a - Math.PI : a < -Math.PI / 2 ? a + Math.PI : a) * bl ** M3_ROLL_EXP; } }
  const rc = Math.cos(R), rs = Math.sin(R);
  const S = (v) => { const x = (v[0] - F[0]) * k, y = (v[1] - F[1]) * k; return [W / 2 + x * rc - y * rs, H / 2 + x * rs + y * rc]; };
  const base = toRgb(ctx3.fill), dark = ctx3.fill.charAt(0) === '#' ? toRgb(darken(ctx3.fill)) : base.map((v) => v * 0.55);
  // shadow
  if (!mdl.zone) { g.beginPath(); for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, q = S(V.rot([Math.sin(a) * mesh.rxz * 0.55, mesh.y1 + 4, Math.cos(a) * mesh.rxz * 0.55])); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.fillStyle = 'rgba(0,0,0,.22)'; g.fill(); }
  const items = [];
  const clipZ = sf && ctx3.za > 1 && zm >= ctx3.za ? V.rot(sf.P)[2] + NEAR_CLIP : Infinity, pz = new Map();
  const chainOf = (p) => (ARM_CHAIN_RE.test(p[0]) ? p[0].slice(-1) : p[0]), cut = new Set();
  if (clipZ < Infinity) { mesh.faces.forEach((f) => { const v = V.rot(f.pts[0])[2], m = pz.get(f.p) || 1e9; if (v < m) pz.set(f.p, v); }); const own = chainOf(mdl.parts.find((q) => q[0] === st.dec.part) || [st.dec.part]); pz.forEach((v, p) => { if (v > clipZ && chainOf(p) !== own) cut.add(chainOf(p)); }); }
  const zfo = mdl.zone ? mdl.focus : null;
  mesh.faces.forEach((f) => { if (zfo && f.p[0] !== zfo) return; const nv = V.rotN(f.n); if (nv[2] <= 0.001) return; if (f.p[0] !== st.dec?.part && (pz.get(f.p) > clipZ || cut.has(chainOf(f.p)))) return; const vs = f.pts.map(V.rot); const z = vs.reduce((a, q) => a + q[2], 0) / vs.length; items.push({ f, vs, nv, z }); });
  let dinfo = null;
  const dFlat = !!sf && (() => { const dp = mdl.parts.find((q) => q[0] === st.dec.part); return !dp || !!dp[11]; })();
  if (sf && !(dFlat && V.rotN(sf.n)[2] <= DECAL_FACING)) { let zt = -1e9; items.forEach((it) => { if (it.f && it.f.p[0] === st.dec.part) { const zm2 = Math.max(...it.vs.map((q) => q[2])); if (zm2 > zt) zt = zm2; } }); if (zt < -1e8) zt = V.rot(sf.P)[2]; items.push({ decal: true, z: zt + 0.01 }); }
  const top = (it) => (clipZ < Infinity && (it.decal || it.f.p[0] === st.dec.part) ? 1 : 0);
  items.sort((a, b) => top(a) - top(b) || a.z - b.z);
  const drawn = [];
  items.forEach((it) => {
    if (it.decal) {
      const half = st.cm * mdl.upc / 2, dp = mdl.parts.find((q) => q[0] === st.dec.part);
      const flat = !dp || dp[11], rr = dp ? (dp[9] === 's' ? segR(dp, st.dec.t == null ? SEG_MID : st.dec.t) : (() => { const ab = dims(dp, st.dec.y == null ? (dp[3] + dp[4]) / 2 : st.dec.y); return (ab[0] + ab[1]) / 2; })()) : 1;
      const NS = flat ? 1 : DEC_STRIPS, X0 = DEC_X0, X1 = DEC_X1;
      const aff = (P, tu, tv, n) => { const o = S(V.rot(v3.add(P, v3.mul(n, 0.3)))), pu = S(V.rot(v3.add(P, v3.mul(tu, half)))), pv = S(V.rot(v3.add(P, v3.mul(tv, half)))); return { o, pu, pv, a: (pu[0] - o[0]) / 50, b: (pu[1] - o[1]) / 50, c: (pv[0] - o[0]) / 50, d: (pv[1] - o[1]) / 50 }; };
      const C = aff(sf.P, sf.tu, sf.tv, sf.n), lay = printLayout(g, ctx3);
      const dr = decRaster(cv, ctx3, lay, 1 / Math.max(0.05, Math.hypot(C.c, C.d)), dpr * Math.max(Math.hypot(C.a, C.b), Math.hypot(C.c, C.d)));
      const dg = flat ? g : dr.ly.getContext('2d');
      if (!flat) { if (dr.ly.width !== cv.width || dr.ly.height !== cv.height) { dr.ly.width = cv.width; dr.ly.height = cv.height; } dg.setTransform(1, 0, 0, 1, 0, 0); dg.clearRect(0, 0, cv.width, cv.height); }
      const blit = (T, clip) => { dg.save(); dg.setTransform(dpr * T[0], dpr * T[1], dpr * T[2], dpr * T[3], dpr * T[4], dpr * T[5]); if (clip) { dg.beginPath(); dg.moveTo(clip[0][0], clip[0][1]); dg.lineTo(clip[1][0], clip[1][1]); dg.lineTo(clip[2][0], clip[2][1]); dg.closePath(); dg.clip(); dg.globalCompositeOperation = DEC_ADD; } dg.drawImage(dr.cv, DEC_X0, DEC_Y0, DEC_X1 - DEC_X0, DEC_Y1 - DEC_Y0); dg.restore(); };
      if (flat) blit([C.a, C.b, C.c, C.d, C.o[0] - X0 * C.a - 50 * C.c, C.o[1] - X0 * C.b - 50 * C.d], null);
      else {
        const at = (x) => surf(mdl, Object.assign({}, st.dec, { phi: st.dec.phi + (x - FLAT_MID) * half / FLAT_MID / Math.max(1, rr) * DEG_RAD }));
        const edge = Array.from({ length: NS + 1 }, (_, k) => { const x = X0 + (X1 - X0) * k / NS, sk = at(x); if (!sk) return null; const q = S(V.rot(v3.add(sk.P, v3.mul(sk.n, DEC_LIFT)))), A = aff(sk.P, sk.tu, sk.tv, sk.n); return { x, top: [q[0] + (DEC_Y0 - 50) * A.c, q[1] + (DEC_Y0 - 50) * A.d], bot: [q[0] + (DEC_Y1 - 50) * A.c, q[1] + (DEC_Y1 - 50) * A.d] }; });
        const tri = (p, q) => { const du1 = p[1][0] - p[0][0], dv1 = p[1][1] - p[0][1], du2 = p[2][0] - p[0][0], dv2 = p[2][1] - p[0][1], det = du1 * dv2 - du2 * dv1; if (!det) return; const dx1 = q[1][0] - q[0][0], dy1 = q[1][1] - q[0][1], dx2 = q[2][0] - q[0][0], dy2 = q[2][1] - q[0][1]; const a = (dx1 * dv2 - dx2 * dv1) / det, b = (dy1 * dv2 - dy2 * dv1) / det, c = (dx2 * du1 - dx1 * du2) / det, d = (dy2 * du1 - dy1 * du2) / det; blit([a, b, c, d, q[0][0] - a * p[0][0] - c * p[0][1], q[0][1] - b * p[0][0] - d * p[0][1]], p); };
        for (let j = 0; j < NS; j++) {
          const L = edge[j], R = edge[j + 1]; if (!L || !R) continue;
          const sc = at((L.x + R.x) / 2); if (!sc || V.rotN(sc.n)[2] <= DEC_BACK) continue;
          tri([[L.x, DEC_Y0], [R.x, DEC_Y0], [L.x, DEC_Y1]], [L.top, R.top, L.bot]);
          tri([[R.x, DEC_Y0], [R.x, DEC_Y1], [L.x, DEC_Y1]], [R.top, R.bot, L.bot]);
        }
      }
      if (!flat) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(dr.ly, 0, 0); g.restore(); }
      const o = C.o, pu = C.pu, pv = C.pv;
      const r = Math.max(Math.hypot(pu[0] - o[0], pu[1] - o[1]), Math.hypot(pv[0] - o[0], pv[1] - o[1]));
      dinfo = { o, r: r * 1.15, lay, A: C, back: V.rotN(sf.n)[2] <= DECAL_FACING };
      return;
    }
    const f = it.f, p = f.p, col0 = p[10] === 'ink' ? [17, 17, 17] : (p[10] === 'dark' || p[10] === TRIM) ? dark : base, col = f.cav ? col0.map((v) => v * CAV_K) : col0;
    const tint = (nv) => { const L = Math.max(0, (v3.dot(nv, LIGHT) + LIGHT_WRAP) / (1 + LIGHT_WRAP)), sh = SHADE_AMB + SHADE_DIF * L, spec = Math.pow(L, SPEC_EXP) * SPEC_K, rim = Math.pow(1 - Math.max(0, Math.min(1, nv[2])), RIM_EXP) * RIM_K; return 'rgb(' + col.map((v, i) => Math.min(255, Math.round(v * sh + spec + (255 - v) * rim))).join(',') + ')'; };
    const sp = it.vs.map(S);
    g.beginPath(); sp.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath();
    let cs = tint(it.nv);
    if (f.vn) { const ma = v3.mul(v3.add(sp[0].concat(0), sp[3].concat(0)), 0.5), mb = v3.mul(v3.add(sp[1].concat(0), sp[2].concat(0)), 0.5); if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > SMOOTH_MIN_PX) { const gr = g.createLinearGradient(ma[0], ma[1], mb[0], mb[1]); gr.addColorStop(0, tint(V.rotN(v3.norm(v3.add(f.vn[0], f.vn[3]))))); gr.addColorStop(1, tint(V.rotN(v3.norm(v3.add(f.vn[1], f.vn[2]))))); cs = gr; } }
    g.fillStyle = cs; g.strokeStyle = cs; g.lineWidth = 0.6; g.fill(); g.stroke();
    drawn.push({ sp, it });
  });
  return { drawn, dinfo, k, F, W, H, V, R };
};
const m3pick = (info, mdl, sx, sy) => {
  if (!info) return null;
  for (let i = info.drawn.length - 1; i >= 0; i--) {
    const d = info.drawn[i], sp = d.sp; let c = false;
    for (let a = 0, b = sp.length - 1; a < sp.length; b = a++) { if (((sp[a][1] > sy) !== (sp[b][1] > sy)) && (sx < (sp[b][0] - sp[a][0]) * (sy - sp[a][1]) / (sp[b][1] - sp[a][1]) + sp[a][0])) c = !c; }
    if (!c) continue;
    const p = d.it.f.p; if (d.it.f.cav || d.it.f.rim || (mdl.focus && p[0] !== mdl.focus) || p[10] === 'dark' || p[10] === 'ink' || p[9] === 'cap' || NO_PICK_RE.test(p[0])) return null;
    const R = info.R || 0, ux = sx - info.W / 2, uy = sy - info.H / 2, vx = (ux * Math.cos(R) + uy * Math.sin(R)) / info.k + info.F[0], vy = (uy * Math.cos(R) - ux * Math.sin(R)) / info.k + info.F[1], n = d.it.nv, q = d.it.vs[0];
    const vz = q[2] - (n[0] * (vx - q[0]) + n[1] * (vy - q[1])) / (Math.abs(n[2]) < 1e-3 ? 1e-3 : n[2]);
    return decToParams(p, info.V.inv([vx, vy, vz]));
  }
  return null;
};
const M3_HD_R = 6, M3_ROT_GAP = 24, M3_SEL_W = 1.5, M3_SEL_DASH = [5, 4], M3_HD_FILL = '#ffffff';
const edMap = (ink) => { const F = ART_BOX / Math.max(ink.w, ink.h, 1); return { F, ox: (ART_BOX - ink.w * F) / 2 - ink.x * F, oy: (ART_BOX - ink.h * F) / 2 - ink.y * F }; };
const artScr = (A, ax, ay) => [A.o[0] + (ax - FLAT_MID) * A.a + (ay - FLAT_MID) * A.c, A.o[1] + (ax - FLAT_MID) * A.b + (ay - FLAT_MID) * A.d];
const elLocal = (e, x, y) => { const a = -rad(e.r || 0), dx = x - e.x, dy = y - e.y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (e.sc || 1), (dx * Math.sin(a) + dy * Math.cos(a)) / (e.sc || 1)]; };
const elWorld = (e, u, v) => { const a = rad(e.r || 0), lx = u * (e.sc || 1), ly = v * (e.sc || 1); return [e.x + lx * Math.cos(a) - ly * Math.sin(a), e.y + lx * Math.sin(a) + ly * Math.cos(a)]; };
const hitNext = (hits, sel) => { const i = hits.indexOf(sel); return i < 0 || hits.length < 2 ? null : hits[(i + 1) % hits.length]; };
const edAt = (info, ed, sx, sy) => {
  if (!info || !info.dinfo || !ed || !ed.ink) return null;
  const h = printHit(info.dinfo, sx, sy); if (!h) return null;
  const m = edMap(ed.ink), ex = (h.x - m.ox) / m.F, ey = (h.y - m.oy) / m.F;
  const hits = [];
  for (let j = ed.els.length - 1; j >= 0; j--) { const e = ed.els[j]; if (!e || !e.k) continue; const l = elLocal(e, ex, ey); if (ed.hit(j, e.fx ? FLAT_MID - l[0] : FLAT_MID + l[0], FLAT_MID + l[1])) hits.push(j); }
  const j = hits.includes(ed.sel) ? ed.sel : hits.length ? hits[0] : null;
  return { j, e: j == null ? null : ed.els[j], ex, ey, h, m, next: hitNext(hits, ed.sel) };
};
const edGeo = (info, ed) => {
  const e = ed && ed.els[ed.sel]; if (!info || !info.dinfo || info.dinfo.back || !e || !e.k || !ed.ink) return null;
  const m = edMap(ed.ink), A = info.dinfo.A, sc = (p) => artScr(A, p[0] * m.F + m.ox, p[1] * m.F + m.oy);
  const b = elFrame(e), lw = (p) => sc(elWorld(e, (e.fx ? -1 : 1) * (p[0] - FLAT_MID), p[1] - FLAT_MID)), c = sc([e.x, e.y]), out = (p) => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [p[0] + (p[0] - c[0]) / d * M3_HD_R, p[1] + (p[1] - c[1]) / d * M3_HD_R]; }, cs = FRAME_UV.map((q) => out(lw(frUV(b, q[0], q[1])))), tm = out(lw(frUV(b, 1 / 2, 0)));
  const dl = Math.hypot(tm[0] - c[0], tm[1] - c[1]) || 1, ro = [tm[0] + (tm[0] - c[0]) / dl * M3_ROT_GAP, tm[1] + (tm[1] - c[1]) / dl * M3_ROT_GAP];
  return { j: ed.sel, e, c, cs, tm, ro, flip: A.a * A.d - A.b * A.c < 0 };
};
const m3sel = (cv, info, ed, ac) => {
  const G = edGeo(info, ed); info.sel = G; if (!G) return;
  const g = cv.getContext('2d'); g.save(); g.strokeStyle = ac; g.lineWidth = M3_SEL_W; g.setLineDash(M3_SEL_DASH);
  g.beginPath(); G.cs.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.stroke(); g.setLineDash([]);
  if (!G.e.lk) {
    g.beginPath(); g.moveTo(G.tm[0], G.tm[1]); g.lineTo(G.ro[0], G.ro[1]); g.stroke();
    g.fillStyle = M3_HD_FILL; G.cs.concat([G.ro]).forEach((q) => { g.beginPath(); g.arc(q[0], q[1], M3_HD_R, 0, Math.PI * 2); g.fill(); g.stroke(); });
  }
  g.restore();
};
const ZTINT_A = 0.28, ZLAB_DY = 36, ZLAB_H = 24, ZLAB_PAD = 10, ZLAB_FONT = '600 12px ', ZLAB_BG = 'rgba(0,0,0,.74)';
const m3zone = (cv, info, zd, ac, font) => {
  const g = cv.getContext('2d'); g.save(); g.globalAlpha = ZTINT_A; g.fillStyle = ac;
  info.drawn.forEach((d) => { if (d.it.f.p[0] !== zd.part) return; g.beginPath(); d.sp.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fill(); });
  g.globalAlpha = 1; g.font = ZLAB_FONT + font; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(zd.t).width + ZLAB_PAD * 2, x = Math.max(w / 2, Math.min(info.W - w / 2, zd.at[0])), y = Math.max(ZLAB_H / 2, zd.at[1] - ZLAB_DY);
  g.fillStyle = ZLAB_BG; g.beginPath(); g.roundRect(x - w / 2, y - ZLAB_H / 2, w, ZLAB_H, ZLAB_H / 2); g.fill();
  g.fillStyle = M3_HD_FILL; g.fillText(zd.t, x, y); g.restore();
};
const M3DEF = { body: { th: 20, dec: { part: 'farmR', phi: 0, t: 0.5 }, cm: 12, au: true, lo: true, bd: BUILD_DEF }, mug: { th: -35, ph: 12, dec: { part: 'mug', phi: 35, y: 195 }, cm: 8 }, tee: { th: 0, dec: { part: 'tee', phi: 0, y: 175 }, cm: 22 }, tumbler: { th: 0, dec: { part: 'tum', phi: 0, y: 236 }, cm: 8 },
  gorra: { th: -30, ph: 14, dec: { part: 'gorra', phi: 0, y: 166 }, cm: 7 }, tote: { th: -22, dec: { part: 'tote', phi: 0, y: 214 }, cm: 25 }, hoodie: { th: 0, dec: { part: 'hoodie', phi: 0, y: 178 }, cm: 22 },
  vaso: { th: -30, ph: 10, dec: { part: 'vaso', phi: 30, y: 228 }, cm: 8 }, libreta: { th: -25, ph: 8, dec: { part: 'libreta', phi: 0, y: 200 }, cm: 12 }, mousepad: { th: -20, ph: 10, dec: { part: 'mousepad', phi: 0, y: 204 }, cm: 18 },
  funda: { th: -25, dec: { part: 'funda', phi: 0, y: 210 }, cm: 6 }, almohada: { th: -22, dec: { part: 'almohada', phi: 0, y: 195 }, cm: 30 }, botella: { th: 0, dec: { part: 'botella', phi: 0, y: 214 }, cm: 7 },
  poster: { th: -22, dec: { part: 'poster', phi: 0, y: 200 }, cm: 35 } };
const COUPONS = {
  tattoo: [['DICIEMBRE', 15, 'Vigente hasta el 31 de diciembre'], ['PRIMERTATTOO', 10, 'Tu primer tatuaje en el estudio'], ['FLASH', 20, 'Solo diseños del catálogo flash']],
  drawing: [['RETRATO10', 10, 'Vigente hasta el 15 de enero'], ['DUO', 12, 'Retratos de dos personas o más']],
  merch: [['MAYOREO', 8, 'Pedidos desde 21 piezas'], ['DICIEMBRE', 10, 'Vigente hasta el 31 de diciembre']]
};
const rad = (d) => d * Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const dims = (p, y) => {
  let t = p[4] === p[3] ? 0 : (y - p[3]) / (p[4] - p[3]); t = Math.max(0, Math.min(1, t));
  if (p[9] === 'c' && p[PROF_I]) return [knot(p[PROF_I], y, 1), knot(p[PROF_I], y, 2), knot(p[PROF_I], y, 3)];
  let a = lerp(p[5], p[6], t), b = lerp(p[7], p[8], t);
  if (p[9] === 'e') { const yc = (p[3] + p[4]) / 2, ry = (p[4] - p[3]) / 2, k = Math.sqrt(Math.max(0.05, 1 - Math.pow((y - yc) / ry, 2))); a *= k; b *= k; }
  return [a, b];
};
const projP = (p, th) => { const c = Math.cos(rad(th)), s = Math.sin(rad(th)); return { X: 100 + p[1] * c + p[2] * s, Z: -p[1] * s + p[2] * c, c, s }; };
const wAt = (p, y, c, s) => { const ab = dims(p, y); return Math.sqrt(Math.pow(ab[0] * c, 2) + Math.pow(ab[1] * s, 2)); };
const f1 = (n) => Math.round(n * 10) / 10;
const EL = 0.15;
const partPath = (p, th, persp) => {
  const q = projP(p, th), X = q.X, c = q.c, s = q.s;
  const yc = (p[3] + p[4]) / 2, ry = (p[4] - p[3]) / 2;
  if (p[11]) { const k = wAt(p, yc, c, s) / p[5]; return 'M' + p[11].map((pt) => f1(X + pt[0] * k) + ' ' + pt[1]).join('L') + 'Z'; }
  if (p[9] === 'cap') { const w = wAt(p, p[3], c, s), e = Math.max(0.5, w * (persp || EL)); return 'M' + f1(X - w) + ' ' + p[3] + 'a' + f1(w) + ' ' + f1(e) + ' 0 1 0 ' + f1(2 * w) + ' 0a' + f1(w) + ' ' + f1(e) + ' 0 1 0 ' + f1(-2 * w) + ' 0Z'; }
  if (persp && p[9] === 'c') { const w0 = wAt(p, p[3], c, s), w1 = wAt(p, p[4], c, s);
    const E = persp === true ? EL : persp; return 'M' + f1(X - w0) + ' ' + p[3] + 'A' + f1(w0) + ' ' + f1(w0 * E) + ' 0 0 0 ' + f1(X + w0) + ' ' + p[3] + 'L' + f1(X + w1) + ' ' + p[4] + 'A' + f1(w1) + ' ' + f1(w1 * E) + ' 0 0 1 ' + f1(X - w1) + ' ' + p[4] + 'Z'; }
  const ell = (cx, rx, r2) => 'M' + f1(cx - rx) + ' ' + yc + 'a' + f1(rx) + ' ' + r2 + ' 0 1 0 ' + f1(2 * rx) + ' 0a' + f1(rx) + ' ' + r2 + ' 0 1 0 ' + f1(-2 * rx) + ' 0Z';
  if (p[9] === 'e') return ell(X, wAt(p, yc, c, s), ry);
  if (p[9] === 'h') { const ro = p[5] * Math.abs(c) + p[7], ri = Math.max(0.3, p[5] * Math.abs(c) - p[7]); return ell(X, ro, ry) + ell(X, ri, ry - 2 * p[7]); }
  const w0 = wAt(p, p[3], c, s), w1 = wAt(p, p[4], c, s), k0 = Math.min(w0 * 0.45, 9), k1 = Math.min(w1 * 0.45, 9);
  return 'M' + f1(X - w0) + ' ' + f1(p[3] + k0) + 'Q' + f1(X - w0) + ' ' + p[3] + ' ' + f1(X) + ' ' + p[3] + 'Q' + f1(X + w0) + ' ' + p[3] + ' ' + f1(X + w0) + ' ' + f1(p[3] + k0) +
    'L' + f1(X + w1) + ' ' + f1(p[4] - k1) + 'Q' + f1(X + w1) + ' ' + p[4] + ' ' + f1(X) + ' ' + p[4] + 'Q' + f1(X - w1) + ' ' + p[4] + ' ' + f1(X - w1) + ' ' + f1(p[4] - k1) + 'Z';
};
const decalAt = (p, phi, y, th) => {
  const ab = dims(p, y), a = ab[0], b = ab[1], q = projP(p, th);
  const lx = a * Math.sin(rad(phi)), lz = b * Math.cos(rad(phi));
  const X = 100 + (p[1] + lx) * q.c + (p[2] + lz) * q.s;
  const nx = Math.sin(rad(phi)) / a, nz = Math.cos(rad(phi)) / b;
  return { X, NZ: (-nx * q.s + nz * q.c) / Math.hypot(nx, nz) };
};
const hit3 = (mdl, th, px, py) => {
  const ps = mdl.parts.filter((p) => p[10] !== 'dark' && p[10] !== 'ink' && p[9] !== 'cap' && !NO_PICK_RE.test(p[0])).map((p, i) => ({ p, i, Z: partZ(p, th) })).sort((a, b) => b.Z - a.Z || b.i - a.i);
  for (const o of ps) {
    const p = o.p;
    if (isSeg(p)) {
      const a = rotP(p[1], th), b = rotP(p[2], th), dx = b.X - a.X, dy = b.Y - a.Y, L2 = dx * dx + dy * dy || 1;
      let t = ((px - a.X) * dx + (py - a.Y) * dy) / L2; t = Math.max(0, Math.min(1, t));
      const r = segR(p, t); if (Math.hypot(a.X + dx * t - px, a.Y + dy * t - py) > r) continue;
      const tt = Math.max(0.08, Math.min(0.92, t));
      let best = null, bd = 1e9;
      for (let k = -180; k < 180; k += 4) { const d = segAt(p, tt, k, th); if (d.NZ <= 0.05) continue; const e = Math.hypot(d.X - px, d.Y - py); if (e < bd) { bd = e; best = k; } }
      if (best !== null) return { part: p[0], phi: best, t: Math.round(tt * 100) / 100 };
      continue;
    }
    if (py < p[3] || py > p[4]) continue;
    const q = projP(p, th); if (Math.abs(px - q.X) > wAt(p, py, q.c, q.s)) continue;
    let best = null, bd = 1e9;
    for (let k = -180; k < 180; k += 3) { const d = decalAt(p, k, py, th); if (d.NZ <= 0.05) continue; const e = Math.abs(d.X - px); if (e < bd) { bd = e; best = k; } }
    if (best !== null) return { part: p[0], phi: best, y: Math.round(py) };
  }
  return null;
};
const zoneOf = (dec) => {
  if (!dec) return ['—', 1, 1];
  const fam = dec.part.replace(SIDE_RE, '');
  if (fam === 'torso' || fam === 'abdomen') {
    const a = Math.abs(((dec.phi + 540) % 360) - 180);
    if (a < 55) return fam === 'torso' ? ['Pecho', 1.05, 1.15] : ['Abdomen', 1.1, 1.2];
    if (a < 130) return fam === 'abdomen' ? ['Cintura', 1.1, 1.2] : dec.y < RIB_TOP_Y ? FAMILY.sh : ['Costillas', 1.15, 1.25];
    return fam === 'torso' ? ['Espalda', 1.05, 1.15] : ['Espalda baja', 1.05, 1.15];
  }
  if (fam === 'neck' && Math.abs(((dec.phi + 540) % 360) - 180) >= NAPE_MIN_DEG) return ['Nuca', 1.05, 1.1];
  return FAMILY[fam] || ['Otra zona', 1.1, 1.2];
};
const CR_K = 6, SIL_PREC = 100;
const capsule = (u, v0, v1, w, tip) => [[u - w, v0], [u - w, v1 - tip], [u - w * 0.55, v1 - tip * 0.15], [u, v1], [u + w * 0.55, v1 - tip * 0.15], [u + w, v1 - tip], [u + w, v0]];
const tiltCap = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w, tx = dx / l * w, ty = dy / l * w; return [[a[0] + nx, a[1] + ny], [b[0] + nx - tx * 0.6, b[1] + ny - ty * 0.6], [b[0] + tx * 0.4, b[1] + ty * 0.4], [b[0] - nx - tx * 0.6, b[1] - ny - ty * 0.6], [a[0] - nx, a[1] - ny]]; };
const ribArc = (v, s) => [[-0.92, v + s], [-0.3, v + s * 0.25], [0.35, v - s * 0.1], [0.95, v - s * 0.2]];
const FLAT_SIL = {
  Brazo: { o: [[[-1.1, -0.09], [0.2, -0.11], [1.3, -0.07], [1.42, 0.16], [1.3, 0.46], [1.12, 0.78], [1.06, 0.95], [1.1, 1.09], [0, 1.1], [-1.1, 1.09], [-1.06, 0.92], [-1.12, 0.7], [-1.24, 0.42], [-1.18, 0.15]]], l: [[[-0.55, 1.04], [0, 1], [0.5, 1.04]], [[0.5, -0.05], [1.05, 0.2], [1.24, 0.45]], [[-0.4, 0.2], [-0.5, 0.45], [-0.45, 0.72]]] },
  Antebrazo: { o: [[[-1.2, -0.09], [0, -0.1], [1.26, -0.09], [1.38, 0.14], [1.28, 0.42], [1.12, 0.72], [1.02, 0.94], [0.86, 1.04], [0.8, 1.1], [0, 1.11], [-0.8, 1.1], [-0.86, 1.04], [-1.02, 0.94], [-1.1, 0.7], [-1.24, 0.36], [-1.26, 0.12]]], l: [[[-0.5, 0.01], [0, -0.03], [0.55, 0.02]], [[0.6, 0.05], [0.9, 0.3], [1.0, 0.6]], [[-0.62, 1.03], [0, 1.05], [0.62, 1.03]], [[-0.5, 1.075], [0, 1.09], [0.5, 1.075]]] },
  Mano: { o: [[[-0.7, -0.09], [0, -0.1], [0.72, -0.09], [0.92, 0.12], [1.0, 0.36], [1.0, 0.56], [0.5, 0.6], [-0.5, 0.6], [-0.95, 0.56], [-0.98, 0.3], [-0.86, 0.06]], capsule(-0.71, 0.52, 0.98, 0.19, 0.1), capsule(-0.24, 0.52, 1.06, 0.2, 0.1), capsule(0.23, 0.52, 1.01, 0.19, 0.1), capsule(0.68, 0.5, 0.88, 0.17, 0.09), tiltCap([-0.78, 0.18], [-1.32, 0.58], 0.17)], l: [[[-0.55, -0.03], [0, -0.05], [0.55, -0.03]], [[-0.84, 0.56], [-0.71, 0.53], [-0.58, 0.56]], [[-0.38, 0.57], [-0.24, 0.54], [-0.1, 0.57]], [[0.1, 0.57], [0.23, 0.54], [0.37, 0.57]], [[0.56, 0.55], [0.68, 0.52], [0.8, 0.55]], [[-0.82, 0.77], [-0.71, 0.76], [-0.6, 0.77]], [[-0.36, 0.8], [-0.24, 0.79], [-0.12, 0.8]], [[0.11, 0.78], [0.23, 0.77], [0.35, 0.78]], [[0.58, 0.71], [0.68, 0.7], [0.78, 0.71]]] },
  Hombro: { o: [[[-1.3, 0.02], [-0.6, -0.06], [0.2, -0.1], [0.9, -0.02], [1.14, 0.22], [1.14, 0.6], [1.06, 1.09], [0.2, 1.1], [-0.7, 1.09], [-1.06, 0.8], [-1.12, 0.45], [-1.24, 0.2]]], l: [[[-1.2, 0.12], [-0.6, 0.06], [0.05, 0.1]], [[0.45, 1.02], [0.7, 0.7], [0.98, 0.45]]] },
  Pecho: { o: [[[-0.22, -0.42], [0.22, -0.42], [0.3, -0.26], [0.85, -0.2], [1.12, -0.1], [1.14, 0.45], [1.08, 1.0], [1.04, 1.3], [0, 1.32], [-1.04, 1.3], [-1.08, 1.0], [-1.14, 0.45], [-1.12, -0.1], [-0.85, -0.2], [-0.3, -0.26]]], l: [[[0.12, -0.14], [0.5, -0.2], [0.9, -0.12]], [[-0.12, -0.14], [-0.5, -0.2], [-0.9, -0.12]], [[0.06, 0.82], [0.5, 0.95], [0.92, 0.7]], [[-0.06, 0.82], [-0.5, 0.95], [-0.92, 0.7]], [[0, -0.02], [0, 0.4], [0, 0.72]]] },
  Espalda: { o: [[[-0.2, -0.09], [0.2, -0.09], [0.3, -0.04], [0.9, 0.0], [1.12, 0.06], [1.1, 0.5], [1.04, 0.85], [1.06, 1.09], [0, 1.1], [-1.06, 1.09], [-1.04, 0.85], [-1.1, 0.5], [-1.12, 0.06], [-0.9, 0.0], [-0.3, -0.04]]], l: [[[0, 0.02], [0, 0.5], [0, 1.06]], [[0.25, 0.14], [0.62, 0.1], [0.72, 0.28], [0.4, 0.48]], [[-0.25, 0.14], [-0.62, 0.1], [-0.72, 0.28], [-0.4, 0.48]]] },
  'Espalda baja': { o: [[[-1.04, -0.09], [0, -0.1], [1.04, -0.09], [1.02, 0.4], [1.08, 0.8], [1.14, 1.09], [0, 1.1], [-1.14, 1.09], [-1.08, 0.8], [-1.02, 0.4]]], l: [[[0, -0.06], [0, 0.5], [0, 1.08]], [[0.28, 0.78], [0.31, 0.82]], [[-0.28, 0.78], [-0.31, 0.82]]] },
  Costillas: { o: [[[-1.06, -0.09], [0, -0.1], [1.06, -0.09], [1.12, 0.35], [1.06, 0.75], [1.0, 1.09], [0, 1.1], [-1.0, 1.09], [-1.06, 0.75], [-1.12, 0.35]]], l: [ribArc(0.18, 0.06), ribArc(0.42, 0.07), ribArc(0.66, 0.08), ribArc(0.9, 0.09)] },
  Abdomen: { o: [[[-1.05, -0.09], [0, -0.1], [1.05, -0.09], [1.03, 0.25], [1.0, 0.5], [1.06, 0.8], [1.14, 1.09], [0, 1.1], [-1.14, 1.09], [-1.06, 0.8], [-1.0, 0.5], [-1.03, 0.25]]], l: [[[-0.92, 0.2], [-0.5, 0.06], [-0.12, -0.06]], [[0.92, 0.2], [0.5, 0.06], [0.12, -0.06]], [[0, 0.04], [0, 0.4]], [[0, 0.52], [0.05, 0.56], [0, 0.6], [-0.05, 0.56], [0, 0.52]], [[-0.95, 1.02], [-0.6, 1.06]], [[0.95, 1.02], [0.6, 1.06]]] },
  Cintura: { o: [[[-1.1, -0.09], [0, -0.1], [1.1, -0.09], [1.02, 0.25], [1.0, 0.5], [1.08, 0.8], [1.16, 1.09], [0, 1.1], [-1.16, 1.09], [-1.08, 0.8], [-1.0, 0.5], [-1.02, 0.25]]], l: [[[-0.9, 0.86], [0, 0.76], [0.9, 0.7]], [[-0.85, 0.1], [0, 0.02], [0.85, 0.05]]] },
  Muslo: { o: [[[-1.16, -0.09], [0, -0.11], [1.34, -0.09], [1.4, 0.22], [1.26, 0.6], [1.08, 0.86], [1.04, 0.96], [1.12, 1.09], [0, 1.1], [-1.12, 1.09], [-1.04, 0.96], [-1.06, 0.8], [-1.2, 0.45], [-1.24, 0.12]]], l: [[[-0.45, 1.06], [-0.32, 0.96], [0, 0.93], [0.32, 0.96], [0.45, 1.06]], [[-0.9, -0.05], [0, -0.02], [1.0, -0.06]], [[0.7, 0.1], [0.95, 0.45], [0.9, 0.8]]] },
  Pantorrilla: { o: [[[-1.14, -0.09], [0, -0.1], [1.14, -0.09], [1.34, 0.12], [1.42, 0.28], [1.3, 0.48], [1.1, 0.72], [1.02, 0.9], [1.0, 1.0], [0.78, 1.1], [0, 1.11], [-0.78, 1.1], [-1.0, 1.0], [-1.04, 0.86], [-1.16, 0.62], [-1.44, 0.34], [-1.4, 0.14]]], l: [[[-0.8, 0.01], [0, 0.04], [0.8, 0.01]], [[0, 0.1], [0.03, 0.3], [0, 0.52]], [[-0.3, 0.62], [0, 0.72], [0.3, 0.62]], [[0.88, 1.0], [0.94, 1.06]], [[-0.88, 1.0], [-0.94, 1.06]]] },
  Pie: { o: [[[-0.82, -0.09], [0, -0.1], [0.82, -0.09], [0.96, 0.28], [1.1, 0.6], [1.16, 0.82], [0.4, 0.88], [-0.6, 0.88], [-1.12, 0.84], [-1.1, 0.55], [-0.96, 0.24]], capsule(-0.74, 0.78, 1.06, 0.33, 0.14), capsule(-0.18, 0.82, 1.0, 0.18, 0.08), capsule(0.24, 0.82, 0.97, 0.17, 0.08), capsule(0.6, 0.8, 0.94, 0.16, 0.07), capsule(0.94, 0.78, 0.9, 0.15, 0.06)], l: [[[-0.7, 0.04], [0, 0], [0.7, 0.04]], [[-0.92, 0.08], [-0.97, 0.15]], [[0.88, 0.1], [0.92, 0.17]], [[-0.45, 0.2], [-0.52, 0.5], [-0.66, 0.78]], [[0.05, 0.2], [0.1, 0.5], [0.16, 0.8]], [[-0.94, 0.98], [-0.74, 1.0], [-0.54, 0.98]]] },
  Cabeza: { o: [[[0, -0.1], [0.78, -0.04], [1.14, 0.3], [1.12, 0.7], [0.85, 1.02], [0.5, 1.09], [0.45, 1.2], [-0.45, 1.2], [-0.5, 1.09], [-0.88, 1.0], [-1.14, 0.7], [-1.14, 0.3], [-0.78, -0.04]]], l: [[[-0.1, 0.46], [0.08, 0.42], [0.2, 0.52], [0.18, 0.66], [0.04, 0.76], [-0.08, 0.72]], [[-0.9, 0.5], [-0.4, 0.32], [0.4, 0.3], [0.9, 0.46]]] },
  Nuca: { o: [[[-0.88, -0.18], [0, -0.22], [0.88, -0.18], [1.02, 0.2], [1.06, 0.62], [1.3, 0.95], [1.5, 1.18], [0, 1.2], [-1.5, 1.18], [-1.3, 0.95], [-1.06, 0.62], [-1.02, 0.2]]], l: [[[-0.88, -0.02], [-0.3, 0.08], [0.3, 0.08], [0.88, -0.02]], [[0, 0.88], [0.04, 0.92], [0, 0.96], [-0.04, 0.92], [0, 0.88]], [[-1.1, 0.8], [-0.6, 0.98]], [[1.1, 0.8], [0.6, 0.98]]] }
};
const FLAT_ALIAS = { Cuello: 'Nuca' };
const crPath = (ps, closed) => {
  const n = ps.length, at = (i) => ps[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))], r = (x) => Math.round(x * SIL_PREC) / SIL_PREC;
  let d = 'M' + r(ps[0][0]) + ' ' + r(ps[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
    d += 'C' + [b[0] + (c[0] - a[0]) / CR_K, b[1] + (c[1] - a[1]) / CR_K, c[0] - (e[0] - b[0]) / CR_K, c[1] - (e[1] - b[1]) / CR_K, c[0], c[1]].map(r).join(' ');
  }
  return d + (closed ? 'Z' : '');
};
const cw = (ps) => (ps.reduce((a, q, i) => { const n = ps[(i + 1) % ps.length]; return a + q[0] * n[1] - n[0] * q[1]; }, 0) < 0 ? ps.slice().reverse() : ps);
const silOf = (dec, zx, zy, zw, zh) => {
  const nm = zoneOf(dec)[0], sh = FLAT_SIL[FLAT_ALIAS[nm] || nm], s = sideOf(dec) === SIDE_L ? -1 : 1, cx = zx + zw / 2;
  const map = (ls) => ls.map((q) => [cx + s * q[0] * zw / 2, zy + q[1] * zh]);
  if (!sh) return { sil: crPath(map([[-1, 0], [1, 0], [1, 1], [-1, 1]]), true), lm: '' };
  return { sil: sh.o.map((ls) => crPath(cw(map(ls)), true)).join(''), lm: sh.l.map((ls) => crPath(map(ls), false)).join('') };
};
const TRACE = ['Solicitud', 'Valoración', 'Orden', 'Producción', 'Entrega'];
const PROMO = ['RM21AMIGO', 5];
const FONTS = [
  ['Clásico de museo', 'Cormorant Garamond + Inter', "'Cormorant Garamond', Georgia, serif", "Inter, system-ui, sans-serif", 500, 1.12],
  ['Contemporáneo fino', 'Instrument Serif + Instrument Sans', "'Instrument Serif', Georgia, serif", "'Instrument Sans', system-ui, sans-serif", 400, 1.08],
  ['Moda editorial', 'Bodoni Moda + Jost', "'Bodoni Moda', Didot, serif", "Jost, system-ui, sans-serif", 500, 1],
  ['Inscripción clásica', 'Cinzel + Lato', "Cinzel, 'Trajan Pro', serif", "Lato, system-ui, sans-serif", 500, 0.86],
  ['Galería ligera', 'Italiana + Manrope', "Italiana, Didot, serif", "Manrope, system-ui, sans-serif", 400, 1.05],
  ['Libro de arte', 'Libre Caslon Display + Source Sans 3', "'Libre Caslon Display', Georgia, serif", "'Source Sans 3', system-ui, sans-serif", 400, 1.05],
  ['Cálido con carácter', 'Fraunces + Work Sans', "Fraunces, Georgia, serif", "'Work Sans', system-ui, sans-serif", 400, 0.95],
  ['Estudio contemporáneo', 'Syne + Manrope', "Syne, system-ui, sans-serif", "Manrope, system-ui, sans-serif", 700, 0.9],
  ['Serif de contraste', 'DM Serif Display + DM Sans', "'DM Serif Display', Georgia, serif", "'DM Sans', system-ui, sans-serif", 400, 1],
  ['Sitio actual', 'Playfair Display + Inter', "'Playfair Display', Georgia, serif", "Inter, system-ui, sans-serif", 400, 0.95]
];
const LAYS = [
  ['Galería clásica', 'foto a sangre con tarjeta encima y retículas parejas.'],
  ['Editorial asimétrico', 'títulos fijos a la izquierda mientras la obra corre a la derecha, como libro de arte.'],
  ['Inmersivo', 'una columna centrada, obra grande y carrusel horizontal.'],
  ['Catálogo de museo', 'índice tipográfico enorme y retícula fina de cuatro.'],
  ['Pantalla dividida', 'mitad imagen, mitad texto; el título de cada sección se queda fijo mientras bajas.'],
  ['Mosaico', 'collage de piezas en la portada y galería tipo muro de alturas variadas.'],
  ['Narrativo', 'estilo presentación de producto: frases grandes, la imagen crece al entrar y paneles redondeados.'],
  ['Revista', 'retícula editorial con reglas gruesas, portada en dos columnas y galería jerárquica.']
];
const DEVICES = [['Escritorio', ''], ['Tableta', 'max-width:820px'], ['Móvil', 'max-width:402px;height:874px;overflow-y:auto;overscroll-behavior:contain;--vh:874px;border-radius:44px;border-width:10px;border-color:#1c1c1e;scrollbar-width:none']];
const GROUPS = [['Entrada', ['hero', 'paths']], ['Productos', ['tattoo', 'drawing', 'merch']], ['Confianza', ['about', 'process', 'reviews', 'faq']], ['Cierre', ['contact', 'blog']]];
const TREE = [
  ['nav', 0, 'Navegación', 'Fija arriba al bajar; Agendar y WhatsApp discretos; menú desplegable en móvil', 'use'],
  ['hero', 0, 'Inicio', 'Primera pantalla', 'use'],
  ['heroImg', 1, 'Obra destacada a pantalla completa', 'Foto o video lento de una pieza', 'use'],
  ['heroCta', 1, 'Accesos directos: Agendar y WhatsApp', 'Para quien ya sabe a qué viene', 'use'],
  ['paths', 0, 'Tres caminos', 'Tatuaje, Dibujo e Impresión', 'use'],
  ['tattoo', 0, 'Tatuaje', '', 'use'],
  ['tattooStyle', 1, 'Estilo de trabajo', 'Realismo black & grey, línea fina', 'use'],
  ['tattooMorph', 1, 'Transición del proceso al bajar', 'Boceto, tatuaje fresco y cicatrizado se superponen con el scroll', 'use'],
  ['tattooRecent', 1, 'Trabajo reciente', 'Selección curada de 6 a 9 piezas', 'use'],
  ['tattooGallery', 1, 'Galería completa de tatuaje', 'Página propia con filtros por estilo', 'use'],
  ['tattooQuote', 1, 'Cotizador con cuerpo 3D', 'Paso a paso: idea, lugar y tamaño, diseño por tatuaje y color; cupón y código', 'use'],
  ['tattooCare', 1, 'Cuidados antes del tatuaje', 'Cómo prepararse para la sesión', 'use'],
  ['drawing', 0, 'Dibujo', '', 'use'],
  ['drawingPortrait', 1, 'Retratos a lápiz por encargo', '', 'use'],
  ['drawingClassic', 1, 'Obra clásica y personal', 'Estudios de figura, arte sacro, cine', 'use'],
  ['drawingMorph', 1, 'Transición del proceso al bajar', 'Referencia, boceto y retrato terminado se superponen con el scroll', 'use'],
  ['drawingGallery', 1, 'Galería completa de dibujo', '', 'use'],
  ['drawingQuote', 1, 'Cotizador de dibujo', 'Formato, personas y mascotas, técnica; cupón activo y código promocional', 'use'],
  ['drawingFormats', 1, 'Formatos y precios orientativos', 'Tamaños de papel y tiempos de entrega', 'no'],
  ['merch', 0, 'Impresión personalizada', 'Tazas, playeras, termos y más', 'use'],
  ['merchCatalog', 1, 'Productos disponibles', 'Una tarjeta por producto', 'use'],
  ['merchQuote', 1, 'Cotizador con simulador', 'Paso a paso: producto y color en vivo, cantidad, diseño; cupón y código', 'use'],
  ['merchArt', 1, 'Obra de RM21 en productos', 'Dibujos del artista impresos', 'use'],
  ['merchGallery', 1, 'Pedidos realizados', 'Fotos de trabajos entregados', 'no'],
  ['about', 0, 'Sobre el artista', 'Historia breve y foto en el estudio', 'use'],
  ['process', 0, 'Proceso general', 'Igual para todo producto: solicitud, valoración, orden, producción, entrega', 'use'],
  ['reviews', 0, 'Testimonios', 'Siempre en carrusel, solo reseñas reales', 'use'],
  ['faq', 0, 'Preguntas frecuentes', '', 'use'],
  ['contact', 0, 'Agendar y contacto', 'Una sola acción: agendar valoración sin costo por WhatsApp', 'use'],
  ['contactForm', 1, 'Formulario corto de cita', 'Servicio en botones, nombre, fecha e idea; se envía por WhatsApp con el mensaje ya armado', 'use'],
  ['contactPlace', 1, 'Ubicación y horario', 'Falta confirmar con el cliente', 'use'],
  ['blog', 0, 'Blog y noticias', 'Fuera por ahora', 'no'],
  ['footer', 0, 'Pie de página', 'Íconos de Instagram y WhatsApp, créditos', 'use']
];
const TOPS = {}, KIDS = {};
(function () { let cur = null; TREE.forEach((t) => { if (t[1] === 0) { cur = t[0]; TOPS[cur] = t; KIDS[cur] = []; } else { KIDS[cur].push(t); } }); })();
const DEF = {};
TREE.forEach((t) => { DEF[t[0]] = t[4]; });
const NAVL = { tattoo: 'Tatuaje', drawing: 'Dibujo', merch: 'Impresión', about: 'Sobre Reyes', process: 'Proceso', reviews: 'Testimonios', faq: 'Preguntas', contact: 'Contacto' };
const FLAT_DRAG_MIN = 2, FLAT_SEL = 'svg.q-flat-svg', FLAT_ITEM_SEL = 'g.q-flat-it', FLAT_HIT_SEL = '.q-flat-hit', FLAT_J = 'data-j', FLAT_K = 'data-k', FLAT_HD = 'data-hd', FLAT_ED = 'data-ed', HD_ROT = 'rot', FRAME_UV = [[0, 0], [1, 0], [1, 1], [0, 1]];
const BODY_ICON = 'M10.2 4.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 7v7M12 8.5l-2.5 5.5M12 8.5l2.5 5.5M12 14l-1.2 7M12 14l1.2 7', M3_CV_SEL = 'canvas.m3c', D2_TIP_2D = 'Ver el diseño en lienzo 2D', D2_TIP_3D = 'Ver el diseño en el cuerpo 3D', D2_LAB_2D = '2D', D2_LAB_3D = '3D', ZN_CLS_A = 'm3-note q-znote q-zn-a', ZN_CLS_B = 'm3-note q-znote q-zn-b';
const BUILD_KG = [[50, 65], [65, 85], [85, 110]], BUILD_NOTE = (lab, cm, kg) => lab + '\naprox. ' + cm + ' cm de contorno y ' + kg[0] + ' a ' + kg[1] + ' kg';
const girthCmOf = (dec, gi) => { const mdl = MODELS.body, p = dec && mdl.parts.find((q) => q[0] === dec.part); if (!p) return null; const r = isSeg(p) ? segR(p, dec.t == null ? SEG_MID : dec.t) : ((ab) => (ab[0] + ab[1]) / 2)(dims(p, dec.y == null ? (p[3] + p[4]) / 2 : dec.y)); return Math.round(2 * Math.PI * r * girthK(gi) / mdl.upc); };
const NO_PICK = -1, M3_TAT = 'T', ZV_TIP_ZONE = 'Ver solo la zona', ZV_TIP_BODY = 'Ver cuerpo completo', NEW_CARD_SEL = '.q-el-new', ZNOTE_T = 'Ajustamos el tamaño al máximo de esta zona', ZNOTE_MS = 2600, CAR_SYNC_MS = 120, CAR_HOLD_MS = 700, STACK_DIR = 'column', NEAREST = 'nearest';
const PRODS = [
  ['Taza', 'mug', [96, 88, 88, 108]],
  ['Playera', 'tee', [112, 92, 76, 84]],
  ['Termo', 'tumbler', [122, 96, 56, 100]],
  ['Gorra', 'gorra', [110, 100, 80, 60]],
  ['Tote bag', 'tote', [112, 96, 76, 84]],
  ['Sudadera', 'hoodie', [112, 92, 76, 84]],
  ['Vaso térmico', 'vaso', [122, 96, 56, 96]],
  ['Libreta', 'libreta', [112, 92, 76, 100]],
  ['Mouse pad', 'mousepad', [110, 110, 90, 70]],
  ['Funda', 'funda', [122, 92, 48, 100]],
  ['Almohada', 'almohada', [110, 100, 90, 80]],
  ['Botella', 'botella', [126, 90, 44, 110]],
  ['Póster', 'poster', [112, 92, 80, 100]]
];
const PCOLS = [['Blanco', '#f6f5f1'], ['Negro', '#1d1d1d'], ['Arena', '#d9ccb4'], ['Gris', '#8f9195'], ['Termocromático', '#2a2833', 'linear-gradient(135deg,#1d1b24 45%,#e0457b 50%,#f2c14e)'], ['Fluorescente', '#d4ff3a', 'radial-gradient(circle,#efff8a,#b6ff00)']];
class Component extends DCLogic {
  componentDidMount() { this.watch(); }
  componentDidUpdate() { this.watch(); }
  componentWillUnmount() { if (this.io) this.io.disconnect(); if (this.ro) this.ro.disconnect(); if (this.rvT) clearInterval(this.rvT); if (this.m3ro) this.m3ro.disconnect(); document.removeEventListener('pointerdown', this._emOut, true); }
  fsOpen() {
    this.setState({ qfs: true });
    requestAnimationFrame(() => { const b = document.querySelector(FS_POP + ' ' + FS_X_SEL); if (b) b.focus(); });
  }

  fsClose() {
    if (!(this.state || {}).qfs) return false;
    this.setState({ qfs: false });
    requestAnimationFrame(() => requestAnimationFrame(() => { const b = document.querySelector(Q_MODAL + OPEN_SEL + ' ' + FS_BTN_SEL); if (b) b.focus(); }));
    return true;
  }

  fsTrap(e) {
    const pop = (this.state || {}).qfs && document.querySelector(FS_POP);
    if (!pop) return;
    const f = [...pop.querySelectorAll(FOCUSABLE)].filter((x) => x.offsetParent !== null), a = f[0], z = f[f.length - 1];
    if (!a) return;
    if (!pop.contains(document.activeElement)) { e.preventDefault(); a.focus(); } else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }

  m3Zoom(key, f, abs) {
    const ctx = this._m3 && this._m3[key]; if (!ctx) return;
    const all = (this.state || {}).m3 || {}, zm = Math.max(ctx.mdl && ctx.mdl.zone ? ZONE_ZOOM_MIN : 1 / (ctx.za || 1), Math.min(M3_ZOOM_MAX, abs ? f : (ctx.st.zm || 1) * f));
    this.setState({ m3: Object.assign({}, all, { [ctx.sk]: Object.assign({}, ctx.raw, { zm: Math.round(zm * ZOOM_PREC) / ZOOM_PREC }) }) });
  }

  m3Flip(key) {
    const ctx = this._m3 && this._m3[key]; if (!ctx) return;
    this._m3P = this._m3P || {}; const zm = ctx.st.zm || 1;
    if (zm !== 1) { this._m3P[key] = zm; this.m3Zoom(key, 1, true); } else this.m3Zoom(key, this._m3P[key] || ZOOM_DBL, true);
  }

  elMenuClose() {
    if (!(this.state || {}).em) return false;
    document.removeEventListener('pointerdown', this._emOut, true);
    this.setState({ em: null });
    return true;
  }

  elHold(j, x, y) {
    const q = this._qA, e = q && q.elAt(j);
    if (e && (e.k === KIND_TEXT || e.u)) { q.pickEl(j); q.styleEl(j); return; }
    this.elMenu(j, x, y);
  }

  elMenu(j, x, y) {
    const q = this._qA, e = q && q.elAt(j);
    if (!e || !e.k) return;
    q.pickEl(j);
    this.setState({ em: { j, x: Math.max(EL_MENU_GAP, Math.min(innerWidth - EL_MENU_W - EL_MENU_GAP, x)), y: Math.max(EL_MENU_GAP, Math.min(innerHeight - EL_MENU_H - EL_MENU_GAP, y + EL_MENU_GAP)) } });
    document.removeEventListener('pointerdown', this._emOut, true);
    this._emOut = (ev) => { if (!ev.target.closest('.' + EL_MENU_CLS)) this.elMenuClose(); };
    document.addEventListener('pointerdown', this._emOut, true);
    requestAnimationFrame(() => requestAnimationFrame(() => { const m = document.querySelector('.' + EL_MENU_CLS), em = this.state.em; if (m && em) { const h = m.getBoundingClientRect().height, y = Math.max(EL_MENU_GAP, Math.min(innerHeight - h - EL_MENU_GAP, em.y)); if (y !== em.y) this.setState({ em: Object.assign({}, em, { y }) }); } const b = document.querySelector('.' + EL_MENU_CLS + ' [aria-disabled="false"]'); if (b) b.focus({ preventScroll: true }); }));
  }

  m3down(ev, cv) {
    try {
      const key = cv.getAttribute('data-m'), ctx = this._m3 && this._m3[key];
      if (!ctx || ev.isPrimary === false || this._pinch) return;
      ev.preventDefault();
      const rc = () => cv.getBoundingClientRect();
      const loc = (e) => { const r = rc(); return [e.clientX - r.left, e.clientY - r.top]; };
      const p0 = loc(ev), m0 = Object.assign({}, ctx.st), info = this._m3i && this._m3i[key];
      let mode = 'rot', eh = null, lp = 0, cyc = null;
      const ed = ctx.ed, G = ed && info && info.sel, near = (q) => q && Math.hypot(p0[0] - q[0], p0[1] - q[1]) <= HD_REACH_PX;
      const hit = ctx.move && !ctx.ro ? printHit(info && info.dinfo, p0[0], p0[1]) : null, grab = hit && hit.it ? [hit.it.x - hit.x, hit.it.y - hit.y] : null;
      const eAt = ed && !grab ? edAt(info, ed, p0[0], p0[1]) : null, live = ed ? ed.els.filter((e) => e && e.k).length : 0;
      if (G && !G.e.lk && near(G.ro)) { mode = 'ero'; ed.frz(true); eh = { fz: true, j: G.j, c: G.c, a0: Math.atan2(p0[1] - G.c[1], p0[0] - G.c[0]), r0: G.e.r || 0, fx: G.e.fx, sg: G.flip ? -1 : 1 }; }
      else if (G && !G.e.lk && G.cs.some(near)) { mode = 'ers'; ed.frz(true); eh = { fz: true, j: G.j, c: G.c, d0: Math.max(1, Math.hypot(p0[0] - G.c[0], p0[1] - G.c[1])), v0: scWant(G.e), r0: G.e.r || 0 }; }
      else if (eAt && eAt.j != null) {
        cyc = eAt.j === ed.sel ? eAt.next : null; ed.pick(eAt.j);
        if (ev.pointerType !== PT_MOUSE) { const cx = ev.clientX, cy = ev.clientY; lp = setTimeout(() => { lp = 0; cyc = null; mode = 'lk'; ed.menu(eAt.j, cx, cy); }, LONG_PRESS_MS); }
        if (eAt.e.lk) mode = 'lk';
        else if (live > 1 && !ctx.onZone) { mode = 'em'; ed.frz(true); eh = { fz: true, j: eAt.j, e0: [eAt.e.x, eAt.e.y], q0: [eAt.ex, eAt.ey], m: eAt.m, A: info.dinfo }; }
        else mode = 'mv';
      }
      if (mode === 'rot' && grab) mode = 'it';
      else if (mode === 'rot' && !ctx.zone && !ctx.ro && !ctx.fix && info && info.dinfo && Math.hypot(p0[0] - info.dinfo.o[0], p0[1] - info.dinfo.o[1]) < Math.max(14, info.dinfo.r)) mode = 'mv';
      if (cv.setPointerCapture) cv.setPointerCapture(ev.pointerId);
      document.documentElement.classList.add('m3drag'); try { window.getSelection().removeAllRanges(); } catch (e) { }
      let raf = 0, last = null, moved = false;
      const commit = (nx) => { const S = this.state || {}, all = S.m3 || {}, cur = (this._m3[key] || ctx).raw; this.setState({ m3: Object.assign({}, all, { [ctx.sk]: Object.assign({}, cur, nx) }) }); };
      const apply = () => {
        raf = 0; if (!last || this._pinch) return;
        const R = (info && info.R) || 0, ex = last[0] - p0[0], ey = last[1] - p0[1], dx = ex * Math.cos(R) + ey * Math.sin(R), dy = ey * Math.cos(R) - ex * Math.sin(R);
        if (mode === 'rot') commit({ th: Math.round(m0.th + dx * ROT_K), ph: (this._m3[key] || ctx).mdl.zone ? Math.round(wrapDeg((m0.ph || 0) + dy * ZONE_TILT_K)) : Math.max(-PH_MAX, Math.min(PH_MAX, Math.round((m0.ph || 0) + dy * TILT_K))) });
        else if (mode === 'it') { const q = printHit(info.dinfo, last[0], last[1]), c = this._m3[key] || ctx; if (q) c.move(hit.it.k, q.x + grab[0], q.y + grab[1]); }
        else if (mode === 'em') { const q = printHit(eh.A, last[0], last[1]); if (q) ed.move(eh.j, eh.e0[0] + (q.x - eh.m.ox) / eh.m.F - eh.q0[0], eh.e0[1] + (q.y - eh.m.oy) / eh.m.F - eh.q0[1]); }
        else if (mode === 'ero') { const d = eh.r0 + eh.sg * (Math.atan2(last[1] - eh.c[1], last[0] - eh.c[0]) - eh.a0) * DEG_RAD, r = rc(); ed.gest(eh.j, null, d); this.rotTip(r.left + last[0], r.top + last[1], d); }
        else if (mode === 'ers') ed.gest(eh.j, eh.v0 * Math.hypot(last[0] - eh.c[0], last[1] - eh.c[1]) / eh.d0, eh.r0);
        else if (mode === 'mv') { const c = this._m3[key] || ctx, h = m3pick(this._m3i[key], c.mdl, last[0], last[1]); if (h) { if (c.onZone) this._zdrag = { key, part: h.part, at: last, t: zoneTxt(h) }; commit({ dec: h }); } }
      };
      const mv = (e) => { if (e.isPrimary === false) return; last = loc(e); if (Math.hypot(last[0] - p0[0], last[1] - p0[1]) > ROT_DRAG_PX) { moved = true; clearTimeout(lp); lp = 0; } if (moved && !raf) raf = requestAnimationFrame(apply); };
      const up = (e) => {
        document.documentElement.classList.remove('m3drag'); clearTimeout(lp); if (eh && eh.fz) setTimeout(() => ed.frz(false)); if (raf) { cancelAnimationFrame(raf); raf = 0; if (moved && last) apply(); }
        if (!moved && cyc != null && e && e.type === 'pointerup') ed.pick(cyc);
        if (moved && mode === 'ero') this.rotTipOut();
        if (!moved && mode === 'ero' && e && e.type === 'pointerup') this.rotStep(eh.j, e.clientX, e.clientY, eh.fx ? ROT_CLICK_DEG : -ROT_CLICK_DEG);
        if (!moved && mode === 'rot' && !this._pinch) { const c = this._m3[key] || ctx; if (!c.st.dec && !c.ro && !c.fix) { const h = m3pick(this._m3i && this._m3i[key], c.mdl, p0[0], p0[1]); if (h) commit({ dec: h }); } }
        if (this._zdrag) { this._zdrag = null; const c = this._m3[key] || ctx, r0 = ctx.raw; if (c.onZone && r0.dec && c.raw.dec && zoneTxt(r0.dec) !== zoneTxt(c.raw.dec)) c.onZone({ dec: r0.dec, th: r0.th, cm: r0.cm }); else this.m3paint(); }
        cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up);
      };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    } catch (e) { }
  }
  flatItem(sv, ev) {
    if (sv.getAttribute(FLAT_ED) !== String(true)) return null;
    const near = [...sv.querySelectorAll('[' + FLAT_HD + ']')].map((n) => { const r = n.getBoundingClientRect(); return { n, d: Math.hypot(ev.clientX - r.left - r.width / 2, ev.clientY - r.top - r.height / 2) }; }).filter((o) => o.d <= HD_REACH_PX).sort((u, v) => u.d - v.d)[0];
    const q = this._qA;
    if (!q) return null;
    const hits = [...sv.querySelectorAll(FLAT_ITEM_SEL)].reverse().map((n) => { const k = Number(n.getAttribute(FLAT_J)), cm = n.getScreenCTM(); if (!cm) return null; const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(cm.inverse()); return q.elHit(k, pt.x, pt.y) ? k : null; }).filter((k) => k != null);
    const on = ev.target && ev.target.closest ? ev.target.closest('[' + FLAT_HD + ']') : null, hd = on || (near && !hits.some((k) => k !== q.edSel) ? near.n : null);
    const j = hd ? Number(hd.closest('[' + FLAT_J + ']').getAttribute(FLAT_J)) : hits.includes(q.edSel) ? q.edSel : hits.length ? hits[0] : null;
    const e = j == null ? null : q.edEls && q.edEls[j], it = e ? sv.querySelector(FLAT_ITEM_SEL + '[' + FLAT_J + '="' + j + '"] ' + FLAT_HIT_SEL) : null;
    if (!e || !it) return null;
    const r = it.getBoundingClientRect();
    return { q, j, e, hd: hd && hd.getAttribute(FLAT_HD), c: [r.left + r.width / 2, r.top + r.height / 2], next: j === q.edSel ? hitNext(hits, j) : null };
  }

  rotTip(x, y, deg, out) {
    clearTimeout(this._rtT);
    if (x == null) { if ((this.state || {}).rt) this.setState({ rt: null }); return; }
    this.setState({ rt: { x: Math.round(x), y: Math.round(y - ROT_TIP_GAP), d: deg } });
    if (out) this.rotTipOut();
  }

  rotTipOut() { clearTimeout(this._rtT); this._rtT = setTimeout(() => this.rotTip(), ROT_TIP_MS); }

  rotStep(j, x, y, dl) {
    const q = this._qA, e = q && q.elAt(j);
    q.rotEl(j, dl);
    if (e && e.k && !e.lk) this.rotTip(x, y, (e.r || 0) + dl, true);
  }

  flatMenu(ev, sv) {
    const h = this.flatItem(sv, ev);
    if (!h) return;
    ev.preventDefault(); this.elMenu(h.j, ev.clientX, ev.clientY);
  }

  gestZoom(el, zoomBy) {
    const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    let d0 = 0;
    el.addEventListener('wheel', (e) => { e.preventDefault(); zoomBy(Math.min(M3_WHEEL_STEP, Math.max(1 / M3_WHEEL_STEP, Math.exp(-e.deltaY * (e.ctrlKey ? PINCH_WHEEL_K : WHEEL_ZOOM_K))))); }, { passive: false });
    el.addEventListener('gesturestart', (e) => e.preventDefault());
    el.addEventListener('gesturechange', (e) => e.preventDefault());
    el.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { this._pinch = true; d0 = dist(e.touches); } }, { passive: true });
    el.addEventListener('touchmove', (e) => { if (e.touches.length !== 2 || !d0) return; e.preventDefault(); const d = dist(e.touches); if (Math.abs(d / d0 - 1) > PINCH_MIN_D) { zoomBy(d / d0); d0 = d; } }, { passive: false });
    el.addEventListener('touchend', (e) => { if (e.touches.length < 2) { d0 = 0; setTimeout(() => { this._pinch = false; }, PINCH_END_MS); } });
  }

  flatZoom(f) {
    const z = Math.max(1, Math.min(FLAT_ZOOM_MAX, ((this.state || {}).flatZm || 1) * f));
    this.setState({ flatZm: Math.round(z * ZOOM_PREC) / ZOOM_PREC });
  }

  flatDown(ev, sv) {
    const h = this.flatItem(sv, ev), m = sv.getScreenCTM(), k = Number(sv.getAttribute(FLAT_K));
    if (!h || !m || !k || ev.isPrimary === false || ev.button > 0) return;
    const { q, j, e, c } = h, s = m.a * k, x0 = ev.clientX, y0 = ev.clientY, a0 = Math.atan2(y0 - c[1], x0 - c[0]), d0 = Math.max(1, Math.hypot(x0 - c[0], y0 - c[1])), v0 = scWant(e), r0 = e.r || 0;
    ev.preventDefault(); q.pickEl(j);
    const mode = e.lk ? null : h.hd === HD_ROT ? 'ero' : h.hd ? 'ers' : q.edEls.filter((o) => o.k).length >= FLAT_DRAG_MIN ? 'em' : null;
    let on = false, lp = ev.pointerType !== PT_MOUSE ? setTimeout(() => { lp = null; this.elHold(j, x0, y0); }, LONG_PRESS_MS) : 0;
    if (sv.setPointerCapture) sv.setPointerCapture(ev.pointerId);
    const mv = (p) => {
      if (p.isPrimary === false) return;
      if (this._pinch) { clearTimeout(lp); lp = 0; return; }
      const dx = p.clientX - x0, dy = p.clientY - y0;
      if (!on) { if (Math.hypot(dx, dy) <= ROT_DRAG_PX) return; on = true; clearTimeout(lp); lp = 0; if (mode) q.frz(true); }
      if (mode === 'em') q.moveEl(j, e.x + dx / s, e.y + dy / s);
      else if (mode === 'ero') { const d = r0 + (Math.atan2(p.clientY - c[1], p.clientX - c[0]) - a0) * DEG_RAD; q.gestEl(j, null, d); this.rotTip(p.clientX, p.clientY, d); }
      else if (mode === 'ers') q.gestEl(j, v0 * Math.hypot(p.clientX - c[0], p.clientY - c[1]) / d0, r0);
    };
    const up = (p) => {
      clearTimeout(lp); sv.removeEventListener('pointermove', mv); sv.removeEventListener('pointerup', up); sv.removeEventListener('pointercancel', up);
      if (this._pinch) { if (on && mode) setTimeout(() => q.frz(false)); return; }
      if (!on && lp !== null && h.next != null && p && p.type === 'pointerup') q.pickEl(h.next);
      if (on && mode === 'ero') this.rotTipOut();
      if (!on && mode === 'ero' && p && p.type === 'pointerup') this.rotStep(j, p.clientX, p.clientY, e.fx ? ROT_CLICK_DEG : -ROT_CLICK_DEG);
      if (on && mode) setTimeout(() => q.frz(false));
    };
    sv.addEventListener('pointermove', mv); sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  }

  m3img(key, u) {
    this._m3last = this._m3last || {};
    const im = imgOf(u, () => this.m3paint());
    if (im) this._m3last[key] = im;
    return im || this._m3last[key] || null;
  }
  m3paint() {
    try {
      const root = document.querySelector('.rm'); if (!root) return;
      const cs = getComputedStyle(root), gv = (n) => cs.getPropertyValue(n).trim();
      this._m3i = this._m3i || {};
      document.querySelectorAll(M3_CV_SEL).forEach((cv) => {
        const key = cv.getAttribute('data-m'), c = this._m3 && this._m3[key]; if (!c) return;
        const fill = c.fill.indexOf('var(') === 0 ? gv(c.fill.slice(4, -1)) : c.fill, ink = c.ink.indexOf('var(') === 0 ? gv(c.ink.slice(4, -1)) : c.ink;
        const acc = gv('--ac'); const ac = /^#[0-9a-f]{6}$/i.test(acc) ? acc : '#c9a84c';
        const x3 = { mdl: c.mdl, st: c.st, fit: c.fit, asp: c.asp, art: c.art, texts: c.texts, ap: c.ap, img: c.img ? this.m3img(key, c.img) : null, fill: fill || '#cccccc', ink: ink || '#111', ac, font: gv('--fb') || 'sans-serif' };
        const sig = JSON.stringify([x3.st, x3.fit, x3.asp, x3.art, x3.texts, x3.ap, x3.fill, x3.ink, x3.ac, x3.font, c.ed || null, this._zdrag && this._zdrag.key === key ? this._zdrag : null, cv.clientWidth, cv.clientHeight, window.devicePixelRatio, document.fonts ? document.fonts.status : '']);
        this._m3sig = this._m3sig || {};
        const last = this._m3sig[key];
        if (last && last.cv === cv && last.mdl === x3.mdl && last.img === x3.img && last.sig === sig && this._m3i[key]) { c.za = last.za; return; }
        this._m3i[key] = m3draw(cv, x3); c.za = x3.za;
        this._m3sig[key] = { cv, mdl: x3.mdl, img: x3.img, sig, za: x3.za };
        const inf = this._m3i[key]; if (!inf) return;
        if (c.ed) m3sel(cv, inf, c.ed, ac);
        if (this._zdrag && this._zdrag.key === key) m3zone(cv, inf, this._zdrag, ac, x3.font);
      });
    } catch (e) { }
  }
  morphPaint() {
    try {
      const vh = window.innerHeight || 800;
      document.querySelectorAll('.morph').forEach((el) => {
        const pin = el.querySelector('.morph-pin'); if (!pin) return;
        const r = el.getBoundingClientRect(), top = parseFloat(getComputedStyle(pin).top) || 0;
        const range = r.height - pin.offsetHeight;
        let p = range > 0 ? (top - r.top) / range : 0; p = Math.max(0, Math.min(1, p));
        const pq = Math.max(0, Math.min(1, (p - 0.3) / 0.7));
        if (r.bottom < -vh || r.top > vh * 2) return;
        const ls = el.querySelectorAll('.morph-l'), n = ls.length, xr = pq * (n - 1), f = Math.min(n - 2, Math.floor(xr));
        let t = Math.max(0, Math.min(1, (xr - f - 0.2) / 0.6)); t = t * t * (3 - 2 * t);
        const x = f + t;
        el.style.setProperty('--p', p.toFixed(3));
        ls.forEach((l, i) => { l.style.setProperty('--w', Math.max(0, 1 - Math.abs(x - i)).toFixed(3)); l.style.setProperty('--o', Math.max(0, Math.min(1, x - i + 1)).toFixed(3)); });
        el.querySelectorAll('.morph-steps li').forEach((li, i) => { if (Math.round(x) === i) li.setAttribute('data-on', ''); else li.removeAttribute('data-on'); });
      });
    } catch (e) { }
  }
  lazyVids() {
    const vs = document.querySelectorAll(LAZY_VID + ':not([data-lv])');
    if (!vs.length) return;
    const still = matchMedia(REDUCED_MQ).matches;
    if (!still && !this.vio && typeof IntersectionObserver !== 'undefined') {
      const pick = (v) => (matchMedia(LAZY_SM_MQ).matches && v.getAttribute(LAZY_SRC_SM)) || v.getAttribute(LAZY_SRC);
      this.vload = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const v = e.target; if (!v.getAttribute('src')) { v.src = pick(v); v.load(); } this.vload.unobserve(v); }), { rootMargin: LAZY_MARGIN });
      this.vvis = new Set();
      this.vpick = pick;
      this.vio = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) this.vvis.add(e.target); else { this.vvis.delete(e.target); e.target.pause(); } }); this.vplay(); }, { threshold: LAZY_VID_RATIO });
      document.addEventListener('visibilitychange', () => this.vplay());
      new MutationObserver(() => this.vplay()).observe(document.body, { subtree: true, attributeFilter: ['open'] });
    }
    vs.forEach((v) => {
      v.setAttribute('data-lv', '');
      v.addEventListener('playing', () => v.setAttribute(VID_ON, ''));
      VID_OFF_EVS.forEach((ev) => v.addEventListener(ev, () => v.removeAttribute(VID_ON)));
      if (this.vio && !still) { this.vload.observe(v); this.vio.observe(v); }
    });
  }
  vplay() {
    if (!this.vvis) return;
    const hold = document.hidden || !!document.querySelector(MODAL_OPEN_SEL);
    let n = 0;
    [...this.vvis].filter((v) => v.isConnected).forEach((v) => {
      if (hold || n >= VID_MAX_PLAY) { v.pause(); return; }
      n++;
      if (!v.getAttribute('src')) v.src = this.vpick(v);
      if (v.error || v.readyState === HTMLMediaElement.HAVE_NOTHING) v.load();
      if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => { }); }
    });
  }
  watch() {
    try {
      if (typeof IntersectionObserver === 'undefined') return;
      const root = document.querySelector('.rm');
      if (!root) return;
      if (!this.io) {
        this.io = new IntersectionObserver((es) => {
          es.forEach((e) => { const t = e.target; if (e.isIntersecting) { t.setAttribute('data-in', ''); if (!t.classList.contains('proc')) this.io.unobserve(t); } else if (t.classList.contains('proc') && t.hasAttribute('data-in')) { t.removeAttribute('data-in'); } });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      }
      if (!root.hasAttribute('data-io')) root.setAttribute('data-io', '');
      if (!this._jfn) {
        this._jfn = (e) => {
          const a = e.target.closest && e.target.closest(IN_LINK); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
          const h = a.getAttribute('href'), el = h === TOP_HASH ? document.documentElement : h.length > SEC_HASH.length && document.getElementById(h.slice(SEC_HASH.length)); if (!el) return;
          e.preventDefault(); jumpTo(el, JUMP_BEHAVIOR); if (location.hash !== h) history.pushState(null, '', h);
          if ((this.state || {}).mm) this.setState({ mm: false });
        };
        document.addEventListener('click', this._jfn);
      }
      if (!this._cfn) {
        const shut = (w, focus) => { const b = w.querySelector(CP_BTN); if (!b) return; b.click(); if (focus) b.focus(); };
        this._cfn = (e) => document.querySelectorAll(CP_OPEN).forEach((w) => { if (!w.contains(e.target)) shut(w, false); });
        document.addEventListener('pointerdown', this._cfn);
        document.addEventListener('keydown', (e) => {
          if (e.key === TAB_KEY) { this.fsTrap(e); return; }
          if (e.key !== ESC_KEY) return;
          if (e.repeat) { e.preventDefault(); return; }
          if (this.elMenuClose && this.elMenuClose()) return;
          const qa = document.querySelector(Q_MODAL + ' :is(' + Q_ED_SEL + ')') && this._qA;
          if (qa && qa.popBack()) { e.preventDefault(); e.stopPropagation(); return; }
          if (this.fsClose()) return;
          if (qa && qa.subBack()) return;
          const cps = document.querySelectorAll(CP_OPEN); cps.forEach((w) => shut(w, true));
          if (!cps.length) { const m = document.querySelector(Q_MODAL), b = m && m.querySelector(Q_CLOSE_BTN); if (b) b.click(); }
        });
        document.addEventListener('cancel', (e) => { if (e.target.matches && e.target.matches(Q_MODAL)) e.preventDefault(); }, true);
        document.addEventListener('close', (e) => { if (!e.target.matches || !e.target.matches(Q_MODAL) || !e.target.isConnected) return; const b = e.target.querySelector(Q_CLOSE_BTN); if (b) b.click(); }, true);
        window.addEventListener('popstate', (e) => {
          const qo = (this.state || {}).qo || {}, k = Q_MODALS.find((x) => qo[x] && ((e.state || {}).qm !== x));
          if (!k) return;
          this.setState({ qo: Object.assign({}, qo, { [k]: false }) });
          requestAnimationFrame(() => { const b = document.querySelector('#' + k + ' ' + Q_OPEN_BTN); if (b) b.focus({ preventScroll: true }); });
        });
      }
      document.querySelectorAll(Q_MODAL_SHUT).forEach((m) => m.showModal());
      const cpl = document.querySelector(CP_LIST);
      if (cpl && cpl !== this._cpl) cpl.scrollIntoView({ block: CP_BLOCK, behavior: matchMedia(REDUCED_MQ).matches ? JUMP_BEHAVIOR : SMOOTH });
      if (!cpl && this._cpw && this._cpw.isConnected && (!document.activeElement || document.activeElement === document.body)) { const b = this._cpw.querySelector(CP_BTN); if (b) b.focus({ preventScroll: true }); }
      this._cpl = cpl;
      this._cpw = cpl ? cpl.closest(CP_WRAP) : null;
      if (!this._mfn) { this._mfn = () => { if (this._mraf) return; this._mraf = requestAnimationFrame(() => { this._mraf = 0; this.morphPaint(); }); }; window.addEventListener('scroll', this._mfn, { capture: true, passive: true }); window.addEventListener('resize', this._mfn); }
      this.morphPaint();
      this.lazyVids();
      const tool = document.querySelector('.tool');
      if (tool && !this.ro && typeof ResizeObserver !== 'undefined') {
        const setH = () => { document.documentElement.style.setProperty('--toolh', Math.ceil(tool.getBoundingClientRect().height) + 'px'); };
        this.ro = new ResizeObserver(setH); this.ro.observe(tool); setH();
      }
      document.querySelectorAll(FLAT_SEL + ':not([data-dr])').forEach((el) => { el.setAttribute('data-dr', ''); el.addEventListener('pointerdown', (ev) => this.flatDown(ev, el)); el.addEventListener('contextmenu', (ev) => this.flatMenu(ev, el)); this.gestZoom(el, (f) => this.flatZoom(f)); });
      document.querySelectorAll(M3_CV_SEL + ':not([data-dr])').forEach((el) => {
        el.setAttribute('data-dr', ''); el.addEventListener('pointerdown', (ev) => this.m3down(ev, el));
        el.addEventListener('contextmenu', (ev) => { const k = el.getAttribute('data-m'), c = this._m3 && this._m3[k]; if (!c || !c.ed) return; ev.preventDefault(); const r = el.getBoundingClientRect(), h = edAt(this._m3i && this._m3i[k], c.ed, ev.clientX - r.left, ev.clientY - r.top); if (h && h.j != null) c.ed.menu(h.j, ev.clientX, ev.clientY); });
        this.gestZoom(el, (f) => this.m3Zoom(el.getAttribute('data-m'), f));
        el.addEventListener('dblclick', (e) => { e.preventDefault(); this.m3Flip(el.getAttribute('data-m')); });
      });
      this.m3paint();
      if (!this.m3ro && typeof ResizeObserver !== 'undefined') { this.m3ro = new ResizeObserver(() => this.m3paint()); }
      document.querySelectorAll(M3_CV_SEL + ':not([data-ro])').forEach((el) => { el.setAttribute('data-ro', ''); if (this.m3ro) this.m3ro.observe(el); });
      if (!this.rvT) {
        this.rvT = setInterval(() => {
          const el = document.querySelector('.rvtrack'); if (document.hidden || !el || el.matches(':hover')) return;
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' }); else el.scrollBy({ left: el.clientWidth * 0.9, behavior: 'smooth' });
        }, 4500);
      }
      document.querySelectorAll('.q-ie-cv:not([data-ie])').forEach((cv) => {
        cv.setAttribute('data-ie', '');
        ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerleave'].forEach((nm) => cv.addEventListener(nm, (ev) => { const ie = this._ie; if (ie && ie.ready) ie.ptr(ev, cv); }));
        cv.addEventListener('wheel', (ev) => { const ie = this._ie; if (ie && ie.ready) ie.wheel(ev, cv); }, { passive: false });
        if (window.ResizeObserver) new ResizeObserver(() => { const ie = this._ie; if (ie && ie.ready) ie.paint(cv); }).observe(cv);
      });
      { const cv = document.querySelector('.q-ie-cv'), ie = this._ie; if (cv && ie && ie.ready) ie.paint(cv); }
      document.querySelectorAll('.q-el[data-tx]:not([data-lp])').forEach((el) => {
        el.setAttribute('data-lp', ''); let t = 0, p0 = [0, 0];
        const stop = () => { clearTimeout(t); t = 0; };
        el.addEventListener('pointerdown', (ev) => { const k = el.getAttribute('data-tx'); stop(); el.removeAttribute(LP_FIRED); const sk = ev.target.closest(LP_SKIP_SEL); if (!k || ev.button > 0 || (sk && !(sk.matches(LP_TA_SEL) && document.activeElement !== sk))) return; p0 = [ev.clientX, ev.clientY]; t = setTimeout(() => { t = 0; const at = k.lastIndexOf(TXT_KEY_SEP), fn = this._tso && this._tso[k.slice(0, at)], a = document.activeElement; if (fn) { if (a && el.contains(a)) a.blur(); el.setAttribute(LP_FIRED, ''); fn(+k.slice(at + 1)); } }, LONG_PRESS_MS); });
        el.addEventListener('touchend', (ev) => { if (el.hasAttribute(LP_FIRED) && ev.cancelable) ev.preventDefault(); });
        el.addEventListener('click', (ev) => { if (!el.hasAttribute(LP_FIRED)) return; el.removeAttribute(LP_FIRED); ev.preventDefault(); ev.stopPropagation(); }, true);
        el.addEventListener('contextmenu', (ev) => { const sk = ev.target.closest(LP_SKIP_SEL); if (el.getAttribute('data-tx') && (!sk || (sk.matches(LP_TA_SEL) && document.activeElement !== sk))) ev.preventDefault(); });
        el.addEventListener('pointermove', (ev) => { if (t && Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]) > TXT_MOVE_PX) stop(); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => el.addEventListener(n, stop));
      });
      document.querySelectorAll('.q-car-t:not([data-cs])').forEach((tr) => {
        tr.setAttribute('data-cs', ''); let t = 0;
        tr.addEventListener('click', (ev) => { const c = ev.target.closest && ev.target.closest('.q-el[data-i]'), q = this._qA; if (!c || !q) return; const i = Number(c.getAttribute('data-i')); if (i !== q.curEl()) q.pickEl(i); });
        tr.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const cards = [...tr.querySelectorAll('.q-el[data-i]')], q = this._qA; if (!cards.length || !q || Date.now() < (this._carHold || 0)) return; const best = cards.reduce((b, c) => (Math.abs(c.offsetLeft - tr.scrollLeft) < Math.abs(b.offsetLeft - tr.scrollLeft) ? c : b)), i = Number(best.getAttribute('data-i')); if (i !== q.curEl()) { this._carAe = i; q.pickEl(i); } }, CAR_SYNC_MS); }, { passive: true });
      });
      const ctr = document.querySelector('.q-car-t'), qa = this._qA ? this._qA.curEl() : null;
      const nwc = ctr && ctr.querySelector(NEW_CARD_SEL);
      if (nwc) { if (!this._carNew) { this._carNew = true; this._carHold = Date.now() + CAR_HOLD_MS; const bh = matchMedia(REDUCED_MQ).matches ? JUMP_BEHAVIOR : SMOOTH; if (getComputedStyle(ctr).flexDirection === STACK_DIR) nwc.scrollIntoView({ block: NEAREST, behavior: bh }); else ctr.scrollTo({ left: nwc.offsetLeft, behavior: bh }); } }
      else if (ctr && qa != null && (this._carNew || qa !== this._carAe || this._carN !== ctr.children.length)) { this._carNew = false; this._carAe = qa; this._carN = ctr.children.length; const c = ctr.querySelector('.q-el[data-i="' + qa + '"]'); if (c && Math.abs(c.offsetLeft - ctr.scrollLeft) > 1) { this._carHold = Date.now() + CAR_HOLD_MS; ctr.scrollTo({ left: c.offsetLeft, behavior: matchMedia(REDUCED_MQ).matches ? JUMP_BEHAVIOR : SMOOTH }); } }
      document.querySelectorAll('.q-modal').forEach((m) => { const t = m.querySelector('.q-top'); if (t) m.style.setProperty(TOP_H_VAR, t.offsetHeight + PX); });
      document.querySelectorAll(KEEP_SEL).forEach((el) => {
        const on = el.querySelector(KEEP_ON);
        if (!on) return;
        const i = String([...el.children].indexOf(on));
        if (el.getAttribute(KEEP_AT) === i) return;
        el.setAttribute(KEEP_AT, i);
        if (el.scrollWidth <= el.clientWidth + KEEP_SLACK) return;
        const d = on.getBoundingClientRect().left - el.getBoundingClientRect().left;
        if (d < 0 || d + on.offsetWidth > el.clientWidth) el.scrollLeft += d - (el.clientWidth - on.offsetWidth) / 2;
      });
      document.querySelectorAll('.hrow:not([data-hs]),.q-opts:not([data-hs]),.q-cplist:not([data-hs]),.q-slotgrid:not([data-hs]),.q-chips:not([data-hs]),.q-shgrid:not([data-hs])').forEach((el) => {
        el.setAttribute('data-hs', '');
        let x0 = 0, s0 = 0, drag = false, down = false;
        el.addEventListener('wheel', (e) => {
          if (el.scrollWidth <= el.clientWidth + 2 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
          const max = el.scrollWidth - el.clientWidth;
          if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
          e.preventDefault(); el.scrollLeft += e.deltaY;
        }, { passive: false });
        el.addEventListener('pointerdown', (e) => { if (e.pointerType !== PT_MOUSE || el.scrollWidth <= el.clientWidth + 2) return; down = true; drag = false; x0 = e.clientX; s0 = el.scrollLeft; });
        el.addEventListener('pointermove', (e) => {
          if (!down) return; const dx = e.clientX - x0;
          if (!drag && Math.abs(dx) > 5) { drag = true; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing'; }
          if (drag) el.scrollLeft = s0 - dx;
        });
        const end = () => { if (!down) return; down = false; el.style.cursor = ''; if (drag) { el.style.scrollSnapType = ''; const kill = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; el.addEventListener('click', kill, { capture: true, once: true }); setTimeout(() => el.removeEventListener('click', kill, { capture: true }), 60); } };
        el.addEventListener('pointerup', end); el.addEventListener('pointerleave', end);
      });
      document.querySelectorAll('.rv:not([data-o])').forEach((el) => { el.setAttribute('data-o', ''); this.io.observe(el); });
    } catch (e) { /* sin animaciones, todo visible */ }
  }
  renderVals() {
    const S = this.state || {};
    const st = S.st || {};
    const op = S.op || {};
    const go = S.go || [0, 1, 2, 3];
    const gio = S.io || {};
    const pi = S.p == null ? 12 : S.p, fi = S.f || 0, li = S.l || 0, di = S.d || 0, pri = S.pr || 0, ci = S.pc || 0;
    const P = PALS[pi], F = FONTS[fi], L = LAYS[li];
    const rootStyle = '--bg:' + P[2] + ';--sf:' + P[3] + ';--ink:' + P[4] + ';--mu:' + P[5] + ';--ac:' + P[6] + ';--on:' + P[7] +
      ';--ln:color-mix(in srgb,' + P[4] + ' 16%,transparent);--fd:' + F[2] + ';--fb:' + F[3] + ';--fw:' + F[4] +
      ';background:var(--bg);color:var(--ink);font-family:var(--fb);font-size:16px;line-height:1.55;min-height:100vh;';
    const sel = (on) => (on ? 'border:2px solid var(--ink);' : 'border:2px solid var(--ln);');
    const chip = (on) => 'min-height:40px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:500;' +
      (on ? 'background:var(--ink);color:var(--bg);border:1px solid var(--ink);' : 'background:transparent;color:var(--ink);border:1px solid var(--ln);');
    const palettes = PALS.map((p, i) => ({
      n: i + 1, name: p[0], why: p[1], label: 'Paleta ' + (i + 1) + ': ' + p[0],
      specimen: 'display:flex;align-items:flex-end;justify-content:space-between;gap:8px;height:120px;padding:14px;border-radius:8px;background:' + p[2] + ';border:1px solid ' + p[3],
      aa: 'font-size:56px;line-height:.9;color:' + p[4],
      pill: 'font:500 12px/1 var(--fb);padding:9px 12px;border-radius:999px;background:' + p[6] + ';color:' + p[7],
      s1: 'flex:3;background:' + p[2], s2: 'flex:2;background:' + p[3], s3: 'flex:2;background:' + p[5], s4: 'flex:2;background:' + p[4], s5: 'flex:2;background:' + p[6],
      btn: 'display:flex;flex-direction:column;gap:10px;text-align:left;padding:12px;border-radius:12px;color:var(--ink);background:transparent;' + sel(i === pi),
      on: i === pi ? 'true' : 'false',
      dot: 'width:28px;height:28px;flex:none;border-radius:50%;padding:0;background:linear-gradient(135deg,' + p[2] + ' 50%,' + p[6] + ' 50%);' +
        (i === pi ? 'border:2px solid var(--ink);box-shadow:0 0 0 2px var(--bg) inset;' : 'border:1px solid var(--ln);'),
      pick: () => this.setState({ p: i })
    }));
    const fonts = FONTS.map((f, i) => ({
      n: i + 1, name: f[0], pair: f[1], label: 'Tipografía ' + (i + 1) + ': ' + f[0],
      sample: 'font-family:' + f[2] + ';font-weight:' + f[4] + ';font-size:' + Math.round(42 * f[5]) + 'px;line-height:1.04;color:var(--ink)',
      bodySample: 'font-family:' + f[3] + ';font-size:15px;line-height:1.5;color:var(--ink);opacity:.85',
      btn: 'display:flex;flex-direction:column;gap:12px;text-align:left;padding:20px;border-radius:12px;color:var(--ink);background:transparent;' + sel(i === fi),
      on: i === fi ? 'true' : 'false', ff: 'flex:none;width:34px;text-align:center;font-family:' + f[2] + ';font-weight:' + f[4] + ';font-size:22px;line-height:1',
      chip: 'flex:none;min-width:38px;min-height:32px;border-radius:8px;font-family:' + f[2] + ';font-weight:' + f[4] + ';font-size:17px;color:var(--ink);' +
        (i === fi ? 'background:var(--sf);border:2px solid var(--ink);' : 'background:transparent;border:1px solid var(--ln);'),
      pick: () => this.setState({ f: i })
    }));
    const layouts = LAYS.map((l, i) => ({ n: i + 1, name: l[0], why: l[1], on: i === li ? 'true' : 'false', btn: chip(i === li) + 'flex:none;white-space:nowrap;', pick: () => this.setState({ l: i }) }));
    const devices = DEVICES.map((d, i) => ({ name: d[0], on: i === di ? 'true' : 'false', btn: chip(i === di) + 'flex:none;', pick: () => this.setState({ d: i }) }));

    const isOn = (id) => (st[id] || DEF[id]) === 'use';
    const listOf = (g) => gio[g] || GROUPS[g][1];
    const seq = ['nav'].concat(...go.map((g) => listOf(g)), ['footer']);
    const s = {};
    const count = { use: 0, no: 0 };
    seq.forEach((id, i) => {
      const v = isOn(id);
      s[id] = { num: i + 1, show: v, box: 'display:block;order:' + i + ';' };
      count[v ? 'use' : 'no'] += 1;
      KIDS[id].forEach((k) => { s[k[0]] = { show: v && isOn(k[0]),
        link: 'font-size:14px;padding:12px 16px;border-radius:999px;align-self:flex-start;border:1px solid var(--ink);',
        card: 'flex:1 1 240px;border-radius:8px;padding:20px;display:flex;flex-direction:column;gap:10px;text-align:left;border:1px solid var(--ln);',
        panel: 'width:100%;text-align:left;display:flex;flex-direction:column;gap:22px;border-radius:14px;padding:24px;border:1px solid var(--ln);',
        wrap: '' }; });
    });
    const mkRow = (t, isTop, parentOn) => {
      const v = isOn(t[0]);
      const eff = v && parentOn;
      return {
        label: t[2], note: t[3], hasNote: !!t[3], on: v ? 'true' : 'false', switchLabel: (v ? 'Ocultar ' : 'Mostrar ') + t[2],
        sw: 'flex:none;width:46px;height:28px;border-radius:14px;padding:3px;display:flex;align-items:center;border:0;' + (v ? 'background:var(--ac);' : 'background:var(--ln);'),
        knob: 'display:block;width:22px;height:22px;border-radius:50%;transition:transform .3s ease;' + (v ? 'background:var(--on);transform:translateX(18px)' : 'background:var(--bg);transform:none'),
        labelStyle: (isTop ? 'flex:1;font-family:var(--fd);font-weight:var(--fw);font-size:18px;line-height:1.2;' : 'font-size:14px;line-height:1.3;') + (v ? '' : 'color:var(--mu);'),
        row: 'display:flex;align-items:center;gap:6px;padding:' + (isTop ? '10px 0' : '8px 0') + ';border-bottom:1px solid var(--ln);' + (eff ? '' : 'opacity:.5;'),
        flip: () => this.setState({ st: Object.assign({}, st, { [t[0]]: v ? 'no' : 'use' }) })
      };
    };
    const arrow = (dis) => 'width:30px;height:30px;flex:none;border-radius:8px;border:1px solid var(--ln);background:transparent;color:var(--ink);display:flex;align-items:center;justify-content:center;padding:0;' + (dis ? 'opacity:.25;pointer-events:none;' : '');
    const moveItem = (g, pos, d) => {
      const l = listOf(g).slice(); const j = pos + d;
      if (j < 0 || j >= l.length) return;
      const tmp = l[pos]; l[pos] = l[j]; l[j] = tmp;
      this.setState({ io: Object.assign({}, gio, { [g]: l }) });
    };
    const moveGroup = (pos, d) => {
      const a = go.slice(); const j = pos + d;
      if (j < 0 || j >= a.length) return;
      const tmp = a[pos]; a[pos] = a[j]; a[j] = tmp;
      this.setState({ go: a });
    };
    const item = (id, g, pos, len) => {
      const r = mkRow(TOPS[id], true, true);
      const kids = KIDS[id];
      const open = !!op[id] && kids.length > 0;
      return Object.assign(r, {
        num: s[id].num, kids: kids.map((k) => mkRow(k, false, isOn(id))), hasKids: kids.length > 0, open: open, expanded: open ? 'true' : 'false',
        chev: 'width:30px;height:30px;flex:none;border-radius:50%;border:1px solid var(--ln);background:transparent;color:var(--ink);display:flex;align-items:center;justify-content:center;padding:0',
        chevSvg: 'transition:transform .3s ease;' + (open ? 'transform:rotate(180deg)' : ''),
        toggle: () => this.setState({ op: Object.assign({}, op, { [id]: !op[id] }) }),
        movable: g !== null, upStyle: arrow(pos === 0), downStyle: arrow(pos === len - 1),
        up: () => moveItem(g, pos, -1), down: () => moveItem(g, pos, 1)
      });
    };
    const groups = go.map((g, pos) => ({
      name: GROUPS[g][0], open: !!(S.gop || {})[g], a: (S.gop || {})[g] ? 'true' : 'false', count: listOf(g).length + ' secciones', chev: 'display:inline-block;transition:transform .3s ease;color:var(--mu);' + ((S.gop || {})[g] ? 'transform:rotate(180deg)' : ''), toggle: () => this.setState({ gop: Object.assign({}, S.gop || {}, { [g]: !(S.gop || {})[g] }) }),
      upStyle: arrow(pos === 0), downStyle: arrow(pos === go.length - 1),
      up: () => moveGroup(pos, -1), down: () => moveGroup(pos, 1),
      items: listOf(g).map((id, p, arr) => item(id, g, p, arr.length))
    }));
    const allOpen = {};
    Object.keys(TOPS).forEach((k) => { allOpen[k] = true; });
    const pathDefs = { tattoo: ['Tatuaje', 'Ver trabajo y cotizar'], drawing: ['Dibujo', 'Retratos por encargo y obra'], merch: ['Impresión', 'Tu diseño en tazas, playeras, termos'] };
    const paths = seq.filter((id) => pathDefs[id] && s[id].show).map((id) => ({ t: pathDefs[id][0], d: pathDefs[id][1], href: SEC_HASH + id, st: PATH_IMGS[id] ? MURAL_BG + PATH_IMGS[id] + MURAL_BG_END : '', v: PATH_VIDS[id] || '' }));
    const navLinks = seq.filter((id) => NAVL[id] && s[id].show).map((id) => ({ t: NAVL[id], href: SEC_HASH + id }));
    const qc = S.qc || {};
    const money = (n) => '$' + Math.round(n).toLocaleString('es-MX');
    const qz = S.qz || {};
    const r100 = (n) => Math.round(n / 50) * 50;
    const m3s = S.m3 || {};
    const m3st = (mk) => { const v = m3s[mk] || M3DEF[mk]; return Object.assign({}, M3DEF[mk], v); };
    this._m3 = this._m3 || {};
    const m3view = (K, mk, art, fill, ink, pr) => {
      const st = m3st(mk), full = mk === 'body' ? bodyModel(!!st.au, !!st.lo, st.bd, (qz.tattoo || {}).zk) : MODELS[mk], dec = st.dec, mdl = pr && pr.zone && dec ? zoneModel(full, dec.part) : full;
      const set = (nx) => this.setState({ m3: Object.assign({}, m3s, { [mk]: Object.assign({}, st, nx) }) });
      this._m3[K] = Object.assign({ mdl, st, sk: mk, art, fill, ink, texts: [], img: '', ap: null, move: null, ro: false }, pr, { raw: st });
      let vis = false;
      if (dec) { const sf = surf(mdl, dec); if (sf) { const V = viewOf(st, meshOf(mdl), zoneAxis(mdl), !!mdl.zone); vis = V.rotN(sf.n)[2] > DECAL_FACING; } }
      const def = { th: M3DEF[mk].th, ph: 0, zm: 1 };
      return { mdl, st, set, cm: st.cm, show: vis, hidden: !!dec && !vis, empty: !dec && !(pr && pr.ro),
        reset: () => set(def), clear: () => set(Object.assign({ dec: null }, def)) };
    };
    const zoneDec = (zn, mdl) => {
      const bp = mdl.parts.find((p) => p[0] === zn[1]);
      if (bp && isSeg(bp)) { const n = segAt(bp, zn[3], zn[2], 0).n, ok = Math.hypot(n[0], n[2]) > 0.3; return { dec: { part: zn[1], phi: zn[2], t: zn[3] }, th: ok ? Math.round(Math.atan2(-n[0], n[2]) * 180 / Math.PI) : 0 }; }
      return { dec: { part: zn[1], phi: zn[2], y: zn[3] }, th: -zn[2] };
    };
    const mkQuote = (key) => {
      const base = QUOTES[key], z = qz[key] || { st: 0, sel: [] }, on = !!qc[key], paths = base.paths || null, pi = paths && z.path != null ? z.path : -1;
      const edMk = key === MERCH_K ? MERCH_ED[(z.sel || [])[0]] : null, edOn = !!edMk, zns = edOn ? MERCH_ZONES[edMk] : null, edAct = key === MERCH_K ? !!(S.qo || {})[MERCH_K] : !(S.qo || {})[MERCH_K];
      const d = edOn ? Object.assign({}, base, MERCH_ED_Q) : pi >= 0 ? Object.assign({}, base, paths[pi].over) : base, choosing = !!paths && pi < 0, flow = !choosing;
      const nPick = d.steps.length, nDet = nPick, nSum = nPick + 1;
      const set = (nz) => this.setState((s0) => { const q0 = s0.qz || {}, nav = NAV_KEYS.some((k) => k in nz); return { qz: Object.assign({}, q0, { [key]: Object.assign({}, q0[key] || z, nav ? OVERLAYS_OFF : null, nz) }) }; });
      const rawSel = Array.from({ length: Math.max(z.sel.length, base.steps.length, d.steps.length) }, (_, k) => z.sel[k] == null ? -1 : z.sel[k]), selIx = (i) => edOn ? MERCH_ED_ORD[i] : i;
      const sel = d.steps.map((_, i) => rawSel[selIx(i)]);
      const hasEdit = d.steps.some((x) => x[1] === STEP_EDIT), editAt = d.steps.findIndex((x) => x[1] === STEP_EDIT);
      const mk3 = edOn ? edMk : 'body', mt = m3st(mk3), at = edOn ? Math.max(0, Math.min(z.zi || 0, zns.length - 1)) : 0, zDec = (i) => Object.assign({}, M3DEF[edMk].dec, mt.dec, { phi: zns[i][1] });
      const live = { dec: edOn ? zDec(at) : mt.dec, cm: mt.cm, th: mt.th }, tone = edOn ? PCOLS[Math.max(0, rawSel[1])][1] : z.tone && HEX_RE.test(z.tone) ? z.tone : SKIN_TONES[SKIN_DEF][1], toneAt = SKIN_TONES.findIndex((x) => x[1] === tone), toneInk = edOn ? (MERCH_DARK.indexOf(rawSel[1]) >= 0 ? MERCH_PEN_LITE : MERCH_PEN_DARK) : lumOf(tone) < INK_LIFT_L ? INK_DARK : FLAT_INK;
      const tatsRaw = edOn ? zns.map((_, i) => (z.tats || [])[i] || { els: [] }) : z.tats && z.tats.length ? z.tats.slice(0, 1) : [{ els: [] }];
      const tats = tatsRaw.map((t, i) => i === at ? Object.assign({}, t, live) : edOn ? Object.assign({}, t, live, { dec: zDec(i) }) : t).map((t, i) => edOn ? Object.assign({}, t, { zn: zns[i][0] }) : t), zLab = (t) => t.zn || zoneTxt(t.dec), filled = (a) => (a || []).filter((e) => e.k);
      const allEls = tats[at].els || [], sub = z.sub || (allEls.length ? SUB_EDIT : SUB_ZONE), els = allEls, mainEls = filled(els), ae = Math.max(0, Math.min(z.ae || 0, els.length - 1));
      const sj = z.subj || [0, 0, 0], sjN = sj[0] + sj[1] + sj[2], emS = hasEdit && edAct ? (this.state || {}).em : null, rtS = hasEdit && edAct ? (this.state || {}).rt : null;
      const signDeg = (v) => { const n = (Math.round(v) % EL_DEG + EL_DEG) % EL_DEG; return n > DEG_HALF ? n - EL_DEG : n; };
      const kindName = (k) => k === KIND_IMG ? IMG_NAME : DESIGN_KINDS.find((x) => x[1] === k)[0], kindIcon = (k) => k === KIND_IMG ? IMG_ICON : DESIGN_KINDS.find((x) => x[1] === k)[2];
      const elTxt = (e) => e.k === KIND_SHAPE ? SHAPES[e.s][0] : e.k === KIND_TEXT && e.t.trim() ? quoted(e.t.trim(), e.f, txtSum(e)) : kindName(e.k) + (e.ie ? IE_SUM : '');
      const elLab = (e) => KIND_ONE[e.k] || kindName(e.k), elNum = (list, j) => { const same = list.filter((x) => x.k === list[j].k); return same.length > 1 ? elLab(list[j]) + ' ' + (list.slice(0, j + 1).filter((x) => x.k === list[j].k).length) : elLab(list[j]); };
      const tatOk = (t) => filled(t.els).length > 0;
      const tatEls = (t, lab) => filled(t.els).map(lab || elLab).join(ELS_JOIN) || ELS_NONE;
      const reInk = () => this.setState({ ink: (this.state.ink || 0) + 1 }), inkT = (t) => inkOf(t.els || [], drawOf, reInk, z.efr && (t === tats[at] || t === tatsRaw[at]) ? z.efr : null, edOn ? toneInk : undefined);
      const aspOf = (t) => { const ink = inkT(t); return ink ? [ink.w / EL_BOX, ink.h / EL_BOX] : SQUARE_ASP; };
      const zk = z.zk || {}, bdy = bodyModel(!!mt.au, !!mt.lo, mt.bd, zk), bk = buildK(mt.bd), partK = (t) => (edOn ? 1 : t.dec && zk[t.dec.part] != null ? girthK(zk[t.dec.part]) : bk), capOf = (t) => { if (edOn) return MERCH_AREA[edMk]; const c = ZONE_DIMS[zoneOf(t.dec)[0]] || ZONE_DEF; return [Math.round(c[0] * partK(t)), c[1]]; }, zdOf = (t) => { const cap = capOf(t), fr = frontOf(bdy, t.dec, t.th, 0); return fr ? [fr.limb, fr.len || cap[1]].map((v) => Math.round(v * DIM_PREC) / DIM_PREC) : cap; };
      const topOf = (t) => { const zd = capOf(t), a = aspOf(t); return Math.max(CM_MIN, Math.min(CM_MAX, Math.floor(Math.min(zd[0] / a[0], zd[1] / a[1])))); };
      const cmOf = (t) => Math.min(t.cm, topOf(t)), sizeOf = (t) => { const c = cmOf(t); return aspOf(t).map((v) => c * v); };
      const txtCm = (t, e) => { const ink = t && inkT(t), d = e.k === KIND_TEXT && e.t.trim() && drawOf(e); return ink && d ? d.fs * TXT_CAP_EM * (e.sc || 1) * sizeOf(t)[0] / ink.w : 0; }, txtSz = (t, e) => { const pc = Math.round(txtSt(e).z * TXT_PCT) + TXT_PCT_U, cm = txtCm(t, e); return cm ? cm.toFixed(TXT_CM_DEC) + CM_UNIT + TXT_SZ_OPEN + pc + TXT_SZ_CLOSE : pc; };
      const sizeTxt = (t) => sizeOf(t).map((v) => Math.max(DIM_MIN, Math.round(v))).join(DIM_SEP) + CM_UNIT, tatWhere = (t) => zLab(t) + SEP + sizeTxt(t), ink3 = (t) => { const ink = inkT(t); return ink ? ink.u : ''; };
      const areaOf = (t) => { const ink = inkT(t), sz = sizeOf(t); return sz[0] * sz[1] * (ink ? ink.cov : INK_FILL); }, areaTxt = (t) => AREA_PRE + Math.round(areaOf(t)) + AREA_UNIT;
      const tatTxt = (t) => tatWhere(t) + SEP + areaTxt(t) + SEP + tatEls(t, elTxt);
      const hists = this._qh || (this._qh = {}), hk = key + (edOn ? at : ''), hist = hists[hk] || (hists[hk] = { past: [], fut: [], t: 0 }), flat = (ls) => ls.reduce((a, h) => a.concat(h.els || h), []), histEls = () => flat(hist.past.concat(hist.fut));
      const urlsOf = (ls) => ls.reduce((a, e) => a.concat([e.u, e.ou]), []).filter(Boolean), sweep = (cands, keep) => { const k = new Set(urlsOf(keep)); new Set(urlsOf(cands)).forEach((u) => { if (!k.has(u)) URL.revokeObjectURL(u); }); };
      const liveWith = (a) => tatsRaw.reduce((acc, t, i) => acc.concat(i === at ? a : t.els || []), []);
      const putEls = (a, nx) => set(Object.assign({ tats: tatsRaw.map((t, i) => i === at ? Object.assign({}, t, { els: a }) : t) }, nx));
      const setEls = (a, nx, merge) => {
        const now = Date.now(), past = !merge || now - hist.t > HIST_GAP_MS ? hist.past.concat([allEls]) : hist.past, kept = past.slice(-HIST_MAX), gone = flat(past.slice(0, past.length - kept.length).concat(hist.fut));
        hist.past = kept; hist.fut = []; hist.t = now;
        sweep(gone, liveWith(a).concat(histEls()));
        putEls(a, nx);
      };
      const travel = (from, to) => { if (!from.length) return; hist.t = 0; const h = from.pop(), a = h.els || h; to.push(h.z ? { els: allEls, z: live } : allEls); const nx = { tats: tatsRaw.map((t, i) => i === at ? Object.assign({}, t, { els: a }) : t), ae: Math.max(0, Math.min(ae, a.length - 1)) }; if (h.z) this.setState({ qz: Object.assign({}, qz, { [key]: Object.assign({}, z, nx) }), m3: Object.assign({}, m3s, { [mk3]: Object.assign({}, mt, h.z) }) }); else set(nx); };
      const clearHist = (keep) => { sweep(histEls(), keep); hist.past = []; hist.fut = []; hist.t = 0; };
      const fitEl = (e) => {
        if (!e.k) return e;
        const a = (e.r || 0) * Math.PI / DEG_HALF, span = Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)), lo = -EL_SPREAD, hi = EL_BOX + EL_SPREAD;
        const want = Math.round(scWant(e) * EL_GEST_PREC) / EL_GEST_PREC, sc = Math.min(want, Math.floor((hi - lo) / (EL_BOX * span) * EL_GEST_PREC) / EL_GEST_PREC), h = EL_BOX / 2 * sc * span;
        const c = (v) => Math.round(Math.max(lo + h, Math.min(hi - h, v)) * EL_PREC) / EL_PREC;
        return Object.assign({}, e, { sc, sw: want, x: c(e.x), y: c(e.y) });
      };
      const editEl = (j, nx) => setEls(allEls.map((x, k) => k === j ? fitEl(Object.assign({}, x, nx, nx.sc != null ? { sw: nx.sc } : {})) : x), undefined, true);
      (this._tso || (this._tso = {}))[key] = (j) => set(allEls[j] && allEls[j].k === KIND_TEXT ? { tse: j } : { ied: j, ieu: null });
      (this._ieDone || (this._ieDone = {}))[key] = (j, nx) => setEls(allEls.map((x, i) => i === j ? Object.assign({}, x, nx) : x), { ied: null, ieu: null });
      const mkEl = (n, base, total) => { const lay = EL_LAYOUT[Math.min(Math.max(total, 1), EL_LAYOUT.length) - 1], p = lay[n % lay.length]; return Object.assign({ x: p[0], y: p[1], r: 0, sc: total > 1 ? EL_SC_MULTI : EL_SC, fx: false }, base); };
      const swapEl = (j, d) => { const k = j + d; if (!allEls[j] || !allEls[k]) return; const a = allEls.slice(); a[j] = allEls[k]; a[k] = allEls[j]; setEls(a, { ae: k }); };
      const dupEl = (j) => { const e = allEls[j]; if (e && allEls.length < ELS_MAX) setEls(allEls.slice(0, j + 1).concat([fitEl(Object.assign({}, e, { x: Math.min(EL_BOX, e.x + EL_DUP_OFF), y: Math.min(EL_BOX, e.y + EL_DUP_OFF) }))], allEls.slice(j + 1)), { ae: j + 1 }); };
      const flipEl = (j) => { if (allEls[j]) editEl(j, { fx: !allEls[j].fx }); };
      const dropEl = (j) => { const rest = allEls.filter((_, k) => k !== j); setEls(rest, { ae: Math.max(0, Math.min(j < ae ? ae - 1 : ae, rest.length - 1)) }); };
      const addEl = (x) => { const n = allEls.length; if (n >= ELS_MAX) return; setEls(allEls.concat([mkEl(n, x[1] === KIND_SHAPE ? { k: x[1], s: 0 } : x[1] === KIND_TEXT ? { k: x[1], t: '', f: 0 } : { k: x[1] }, n + 1)]), { ae: n, sub: SUB_EDIT, addOpen: false }); };
      const imgEl = (x, k) => ({ k: k || KIND_IMG, u: URL.createObjectURL(x), n: x.name, ou: undefined, ie: undefined }), imgFiles = (ev) => { const fl = Array.from(ev.target.files || []).filter((x) => x.type.indexOf(IMG_MIME) === 0); ev.target.value = ''; return fl; };
      const addImgs = (ev) => {
        const fl = imgFiles(ev), out = allEls.slice(), room = out.filter((o) => !o.k).length + ELS_MAX - out.length; if (!fl.length || room <= 0) return;
        let last = ae;
        fl.slice(0, room).forEach((x) => { const j = out.findIndex((o) => !o.k); if (j >= 0) { out[j] = Object.assign({}, out[j], imgEl(x)); last = j; } else { out.push(mkEl(out.length, imgEl(x), out.length + 1)); last = out.length - 1; } });
        setEls(out, { ae: last, sub: SUB_EDIT, addOpen: false });
      };
      const elArts = mainEls.filter((e) => e.k === KIND_SHAPE || e.k === KIND_FACE).map((e) => e.k === KIND_FACE ? ASSETS[FACE_ASSET][1] : SHAPES[e.s][1]);
      const elTexts = mainEls.filter((e) => e.k === KIND_TEXT && e.t.trim()).map((e) => ({ t: e.t.trim().split(TXT_NL).join(TXT_SP), face: PRINT_FONTS[e.f][1] }));
      const drawOf = (e) => { const isT = e.k === KIND_TEXT, pic = e.k === KIND_IMG || (e.k === KIND_FACE && !!e.u); return Object.assign({ isPath: !pic && (e.k === KIND_SHAPE || e.k === KIND_FACE), fill: e.k === KIND_SHAPE && SHAPES[e.s][2] ? (shCol(e) || (edOn ? toneInk : FLAT_INK)) : FILL_NONE, d: e.k === KIND_FACE ? ASSETS[FACE_ASSET][1] : e.k === KIND_SHAPE ? SHAPES[e.s][1] : '', isText: isT, isImg: pic, u: e.u || '' }, isT ? txtDraw(e.t.trim() || kindName(e.k), PRINT_FONTS[e.f][1], txtSt(e)) : {}); };
      const tfOf = (e, x, y, k) => 'translate(' + x + ' ' + y + ') rotate(' + e.r + ') scale(' + (e.fx ? -k : k) + ' ' + k + ') translate(' + -FLAT_MID + ' ' + -FLAT_MID + ')';
      const setTat = (nx) => set({ tats: tatsRaw.map((t, i) => i === at ? Object.assign({}, t, nx) : t) });
      const roomOf = (t) => { const zd = zdOf(t), lim = Math.max(zd[0], zd[1]), k = FLAT_FIT / lim, sz = sizeOf(t), fr = frontOf(bdy, t.dec, t.th, sz[0]), fit = fr && sz[0] ? Math.min(1, fr.ink / sz[0]) : 1, bt = Math.min(sz[0], lim) * k * fit, bw = bt, bh = Math.min(sz[1], lim) * k * fit; return { zd, k, lim, w: zd[0] * k, h: zd[1] * k, bt, bw, bh, rx: Math.max(0, (zd[0] * k - bw) / 2), ry: Math.max(0, (zd[1] * k - bh) / 2) }; };
      const clampOff = (v, r) => Math.round(Math.max(-r, Math.min(r, v || 0)) * EL_PREC) / EL_PREC;
      const corners = (x, y, w, h, r) => HD_CORNERS.map((c) => ({ c: c[2], x: x + c[0] * w, y: y + c[1] * h, r }));
      const flatOf = (t, list, cur, mode, frame) => {
        const edit = mode === STEP_EDIT, ink = edit ? null : inkT(t), rm = roomOf(t), zd = rm.zd;
        const es = Math.min(cmOf(t), rm.lim) * rm.k, fe = edit && frontOf(bdy, t.dec, t.th, cmOf(t)), fit = fe && cmOf(t) ? Math.min(1, fe.ink / cmOf(t)) : 1, zw = rm.w, zh = rm.h, bt = edit ? es * fit : rm.bt, bw = edit ? bt : rm.bw, bh = edit ? bt : rm.bh;
        const bx = FLAT_MID - bw / 2 + clampOff(t.ox, Math.max(0, (zw - bw) / 2)), by = FLAT_MID - bh / 2 + clampOff(t.oy, Math.max(0, (zh - bh) / 2));
        const k = ink ? bt / ink.w : bt / EL_BOX, ox = ink ? ink.x : 0, oy = ink ? ink.y : 0, cx = bx + bw / 2, ix = cx - bt / 2, fzw = FLAT_VB / ((this.state || {}).flatZm || 1), fzc = [FLAT_MID, FLAT_MID], upx = fzw / FLAT_PX_DEF;
        const selOf = (e, x, y, s) => { const b = elFrame(e), a = rad(e.r || 0), co = Math.cos(a), sn = Math.sin(a), f = e.fx ? -s : s, pt = (u, v) => { const lx = f * (u - FLAT_MID), ly = s * (v - FLAT_MID); return [x + lx * co - ly * sn, y + lx * sn + ly * co]; }, px = FLAT_VB * s / upx, hr = Math.min(HD_PX, px * HD_FRAC) * upx / 2, ro = Math.min(ROT_PX, px * ROT_FRAC) * upx, mid = pt(FLAT_MID, FLAT_MID), rc = HD_CORNERS.find((c) => c[2] === ROT_CORNER), rp = pt(...frUV(b, rc[0], rc[1])), dl = Math.hypot(rp[0] - mid[0], rp[1] - mid[1]) || 1, ru = [rp[0] + (rp[0] - mid[0]) / dl * ro * ROT_OUT, rp[1] + (rp[1] - mid[1]) / dl * ro * ROT_OUT];
          return { hds: HD_CORNERS.filter((c) => c[2] !== ROT_CORNER).map((c) => { const p = pt(...frUV(b, c[0], c[1])); return { c: c[2], x: p[0], y: p[1], r: hr }; }), rotTf: 'translate(' + ru[0] + ' ' + ru[1] + ') scale(' + ro / ROT_ICON + ')', fr: FRAME_UV.map((c) => pt(...frUV(b, c[0], c[1])).join(',')).join(' ') }; };
        const items = list.map((e, j) => ({ e, j })).filter((o) => o.e.k).map((o) => Object.assign({ j: o.j, on: o.j === cur ? 'true' : 'false', lk: !edit ? 'true' : 'false', fz: o.e.lk ? 'true' : 'false', tf: tfOf(o.e, ix + (o.e.x - ox) * k, by + (o.e.y - oy) * k, o.e.sc * k), hd: o.j === cur && !o.e.lk, rotT: ROT_T }, o.j === cur && !o.e.lk ? selOf(o.e, ix + (o.e.x - ox) * k, by + (o.e.y - oy) * k, o.e.sc * k) : {}, drawOf(o.e), { col: (o.e.k === KIND_TEXT ? o.e.st && o.e.st.col : shCol(o.e)) || toneInk }));
        const fitVb = () => { const xs = [FLAT_MID - zw / 2, FLAT_MID + zw / 2], ys = [FLAT_MID - zh / 2, FLAT_MID + zh / 2]; list.forEach((e) => { if (!e.k) return; const x = ix + (e.x - ox) * k, y = by + (e.y - oy) * k, h = FLAT_MID * e.sc * k, a = rad(e.r || 0), co = Math.abs(Math.cos(a)), sn = Math.abs(Math.sin(a)), rx = h * (co + sn); xs.push(x - rx, x + rx); ys.push(y - rx, y + rx); }); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), m = Math.max(x1 - x0, y1 - y0) * FLAT_FRAME_PAD; return [x0 - m, y0 - m, x1 - x0 + m * 2, y1 - y0 + m * 2].map((v) => Math.round(v * ZOOM_PREC) / ZOOM_PREC).join(' '); };
        const autoFit = !!frame && !(((this.state || {}).flatZm || 1) > 1);
        return { vb: autoFit ? fitVb() : [fzc[0] - fzw / 2, fzc[1] - fzw / 2, fzw, fzw].join(' '), k, fit: FS_FIT_X + FLAT_VB / zw + FS_FIT_Y + FLAT_VB / zh, boxHd: mode === STEP_BODY, hdBox: corners(bx, by, bw, bh, Math.min(HD_PX, bw / upx * HD_FRAC) * upx / 2), zw, zh, zx: FLAT_MID - zw / 2, zy: FLAT_MID - zh / 2, bw, bh, bx, by, skin: tone, ink: toneInk,
          ...silOf(t.dec, FLAT_MID - zw / 2, FLAT_MID - zh / 2, zw, zh),
          zone: zLab(t),
          items, sel: items.filter((o) => o.hd) };
      };
      const plur = (n, a, b) => n + ' ' + (n === 1 ? a : b);
      const wi = z.work == null ? 0 : z.work, optTxt = (o) => o[0] + (o[4] === DESIGN_WORKS ? SEP + ASSETS[wi][0] : '');
      const sjTxt = [sj[0] ? plur(sj[0], 'persona', 'personas') : '', sj[1] ? plur(sj[1], 'perro', 'perros') : '', sj[2] ? plur(sj[2], 'gato', 'gatos') : ''].filter(Boolean).join(', ') || '—';
      const optAt = (i) => d.steps[i][STEP_OPTS][Math.max(sel[i], 0)];
      const isZone = (i) => d.steps[i][STEP_FLAG] === STEP_ZONE, sideOf = z.sd == null ? 0 : z.sd, sidesAt = (i) => isZone(i) && sel[i] >= 0 ? optAt(i)[OPT_SIDES] : null;
      const selTxt = (i) => { const sd = sidesAt(i); return optTxt(optAt(i)) + (sd ? ZONE_SIDE_SEP + sd[sideOf] : ''); };
      let lo = 0, hi = 0;
      if (hasEdit && !edOn) {
        const rt = d.steps.findIndex((x) => x[STEP_FLAG] === PRICE_RATE), rate = optAt(rt);
        const mul = d.steps.reduce((m, x, i) => x.length > STEP_OPTS && i !== rt ? [m[0] * optAt(i)[2], m[1] * optAt(i)[3]] : m, [1, 1]);
        tats.forEach((t) => { const zi = zoneOf(t.dec), a = areaOf(t); lo += Math.max(TAT_MIN[0], a * rate[2] * mul[0] * zi[1]); hi += Math.max(TAT_MIN[1], a * rate[3] * mul[1] * zi[2]); });
      } else d.steps.forEach((x, i) => {
        if (x[1] === STEP_EDIT) return;
        if (x[1] === STEP_SUBJ) { const w = Math.max(1, sj[0] + 0.7 * (sj[1] + sj[2])); lo *= 1 + 0.55 * (w - 1); hi *= 1 + 0.62 * (w - 1); return; }
        const o = optAt(i); if (i === 0) { lo = o[2]; hi = o[3]; } else { lo *= o[2]; hi *= o[3]; }
      });
      const zExtra = edOn ? Math.max(0, tats.filter(tatOk).length - 1) : 0;
      lo *= 1 + zExtra * MERCH_ZONE_EXTRA[0]; hi *= 1 + zExtra * MERCH_ZONE_EXTRA[1];
      const pct = (k) => Math.round(MERCH_ZONE_EXTRA[k] * zExtra * 100);
      const extraRow = zExtra ? [{ k: MERCH_EXTRA_K, v: zExtra + (zExtra > 1 ? MERCH_EXTRA_MANY : MERCH_EXTRA_ONE) + MERCH_EXTRA_PLUS + pct(0) + MERCH_EXTRA_TO + pct(1) + MERCH_EXTRA_PCT }] : [];
      const cps = COUPONS[key], used = z.cp || [];
      const disc = used.map((i) => ({ t: 'Cupón ' + cps[i][0], pct: cps[i][1] })).concat(on ? [{ t: 'Código ' + PROMO[0], pct: PROMO[1] }] : []);
      const f = disc.reduce((acc, x) => acc * (1 - x.pct / 100), 1);
      const rg = (a, b) => money(r100(a)) + ' – ' + money(r100(b)) + d.unit;
      const st = z.st, done = !!z.done;
      const screens = d.screens || [], scrOf = (i) => screens.find((s) => s.indexOf(i, SCREEN_STEPS) >= 0);
      const leadOf = (i) => { const s = scrOf(i); return s ? s[SCREEN_STEPS] : i; }, grpOf = (i) => { const s = scrOf(i); return s ? s.slice(SCREEN_STEPS) : [i]; };
      const names = d.steps.map((x, i) => { const s = scrOf(i); return s ? s[0] : x[0]; }).concat([d.detT || DET_STEP_T, SUM_STEP_T]);
      const cur = st < nPick ? d.steps[st] : null, grp = cur ? grpOf(st) : [];
      const isSubjStep = !!cur && cur[1] === STEP_SUBJ, isEditStep = !!cur && cur[1] === STEP_EDIT, special = isSubjStep || isEditStep;
      const hasBody = isEditStep && grp.some((i) => d.steps[i][1] === STEP_BODY), skinView = hasBody && sub === SUB_ZONE;
      const pickOk = (i) => { const k = d.steps[i][1]; return k === STEP_BODY || (k === STEP_EDIT ? (edOn ? tats.some(tatOk) : tats.every(tatOk)) : k === STEP_SUBJ ? sjN > 0 : sel[i] >= 0); };
      const isReq = (fd) => fd[1] === FIELD.DATE || !!fd[FIELD_MUST], reqCtx = { sel, subjects: sjN }, reqOn = (fd) => isReq(fd) && !(fd[3] && !fd[3](reqCtx));
      const dateOk = d.fields.every((fd, i) => !reqOn(fd) || fd[1] !== FIELD.DATE || !!(z.fv || {})[i]), filesOk = d.fields.every((fd, i) => !reqOn(fd) || fd[1] !== FIELD.FILES || ((z.ff || {})[i] || []).length > 0);
      const stepOk = (i) => pickOk(i) && (i !== nPick - 1 || dateOk && filesOk);
      const canNext = st < nPick ? grp.every(stepOk) : true;
      const vis = names.map((_, i) => i).filter((i) => i >= nPick || leadOf(i) === i), pos = Math.max(0, vis.indexOf(st));
      const nextOf = vis.find((i) => i > st), prevOf = vis.filter((i) => i < st).pop();
      const reach = Math.max(z.mx || 0, st), jumpOk = (i) => !done && i !== st && (i < st || (i <= reach && canNext));
      const slotSt = (f) => 'display:flex;flex-direction:column;gap:2px;padding:7px 10px;border-radius:8px;font-size:13px;line-height:1.25;transition:all .35s ease;' + (f ? 'background:color-mix(in srgb,var(--ac) 14%,transparent);border:1px solid var(--ac);color:var(--ink);font-weight:600;' : 'border:1px dashed var(--ln);color:var(--mu);');
      const slots = d.steps.reduce((acc, x, i) => {
        const past = done || st > i;
        if (x[1] === STEP_BODY) { const f = done || st >= leadOf(i); return acc.concat(tats.map((t) => [TAT_ONE, tatWhere(t)]).map((v) => ({ k: v[0], v: f ? v[1] : 'Por elegir', f, st: slotSt(f) }))); }
        if (x[1] === STEP_EDIT) { const f = done || st >= leadOf(i); return acc.concat(tats.map((t) => ({ k: t.zn || 'Diseño', v: f ? tatEls(t) : 'Por elegir', f, st: slotSt(f) }))); }
        if (x[1] === STEP_SUBJ) return acc.concat([{ k: x[0], v: sjN ? sjTxt : 'Por elegir', f: sjN > 0, st: slotSt(sjN > 0) }]);
        const f = sel[i] >= 0; return acc.concat([{ k: x[0], v: f ? selTxt(i) : 'Por elegir', f, st: slotSt(f || past && f) }]);
      }, []);
      const swatchOf = (gi) => key === 'merch' && gi === 1;
      const fv = z.fv || {}, ff = z.ff || {}, now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * MS_PER_MIN).toISOString().slice(0, ISO_DATE_LEN);
      const revoke = (x) => { if (x.u) URL.revokeObjectURL(x.u); if (x.ou) URL.revokeObjectURL(x.ou); };
      const pickPath = (i) => { if (i === z.pp) { set({ path: i }); return; } Object.keys(ff).forEach((k) => (ff[k] || []).forEach(revoke)); set({ path: i, pp: null, st: 0, mx: 0, sel: [], sd: null, fv: {}, ff: {}, skin: false, done: false }); };
      const dropUrls = () => { Object.keys(ff).forEach((k) => (ff[k] || []).forEach(revoke)); tats.forEach((t) => (t.els || []).forEach(revoke)); histEls().forEach(revoke); clearHist([]); };
      const setFiles = (i, list) => { const nf = Object.assign({}, ff); if (list.length) nf[i] = list; else delete nf[i]; set({ ff: nf }); };
      const pickFiles = (i, cap) => (e) => {
        const picked = Array.from(e.target.files || []); e.target.value = ''; if (!picked.length) return;
        const keep = ff[i] || [];
        setFiles(i, keep.concat(picked.slice(0, cap - keep.length).map((fl) => ({ n: fl.name, u: fl.type.indexOf(IMG_MIME) === 0 ? URL.createObjectURL(fl) : '' }))));
      };
      const fctx = { sel, subjects: sjN }, prTexts = [];
      let prImg = '';
      const onReq = st < nPick && grp.indexOf(nPick - 1) >= 0, onDet = st === nDet;
      const fields = d.fields.reduce((acc, fd, i) => {
        if (fd[3] && !fd[3](fctx)) return acc;
        const req = isReq(fd);
        const kind = fd[1], many = kind === FIELD.FILES, cap = fd[4] || UPLOADS_MAX, fl = ff[i] || [];
        const isTexts = kind === FIELD.TEXTS, tl = isTexts ? (Array.isArray(fv[i]) && fv[i].length ? fv[i] : [BLANK_TEXT]) : [];
        const setTexts = (a) => set({ fv: Object.assign({}, fv, { [i]: a }) }), edit = (j, nx) => setTexts(tl.map((x, k) => k === j ? Object.assign({}, x, nx) : x));
        const tv = tl.filter((x) => x.t.trim());
        if (isTexts) tl.forEach((x, j) => { if (x.t.trim()) prTexts.push({ t: x.t.trim(), face: PRINT_FONTS[x.f][1], x: x.x, y: x.y, fi: i, j }); });
        if (many && !prImg) { const im = fl.find((x) => x.u); if (im) prImg = im.u; }
        return acc.concat([{ req, t: fd[0], ph: fd[2] || '', v: isTexts ? tv.map((x) => quoted(x.t.trim(), x.f)).join(TEXTS_SEP) : fv[i] || '', min: today, accept: FILE_ACCEPT, wide: kind === FIELD.AREA || many || isTexts,
          isTexts, canAddText: tl.length < TEXTS_MAX, addTextT: TEXTS_ADD, addText: () => setTexts(tl.concat([BLANK_TEXT])), dragT: TEXTS_DRAG, resetT: TEXTS_RESET,
          canReset: tl.some((x) => x.y != null) || !!z.ap, relayout: () => set({ ap: null, fv: Object.assign({}, fv, { [i]: tl.map((x) => ({ t: x.t, f: x.f })) }) }),
          texts: tl.map((x, j) => ({ v: x.t, ph: j ? TEXTS_MORE_PH : fd[2] || '', aria: TEXTS_NTH + (j + 1), canDrop: tl.length > TEXTS_MIN, xT: TEXTS_DROP + (j + 1), canUp: j > 0, upT: TEXTS_UP + (j + 1),
            fontLab: FONT_LAB + (j + 1), fonts: fontChips(x.f, (f) => edit(j, { f })),
            up: () => setTexts(tl.map((y, k) => k === j - 1 ? { t: x.t, f: x.f } : k === j ? { t: tl[j - 1].t, f: tl[j - 1].f } : y)),
            input: (e) => edit(j, { t: e.target.value }), drop: () => setTexts(tl.filter((_, k) => k !== j)) })), maxT: TEXT_MAX, maxA: AREA_MAX, rows: AREA_ROWS,
          isText: kind === FIELD.TEXT, isArea: kind === FIELD.AREA, isDate: kind === FIELD.DATE, hintT: DUE_HINT, isFiles: many, isPlain: !many && !isTexts,
          fileList: fl.map((x) => x.n).join(FILE_LIST_SEP),
          canAdd: fl.length < cap, isFull: fl.length >= cap, addT: UPLOADS_ADD + SEP + fl.length + UPLOADS_OF + cap, fullT: UPLOADS_FULL + SEP + cap + UPLOADS_OF + cap,
          files: fl.map((x, j) => ({ n: x.n, u: x.u, hasU: !!x.u, noU: !x.u, canX: true, xT: UPLOADS_DROP + x.n, drop: () => { revoke(x); setFiles(i, fl.filter((_, k) => k !== j)); } })),
          input: (e) => set({ fv: Object.assign({}, fv, { [i]: e.target.value }) }), pick: pickFiles(i, cap) }]);
      }, []);
      const shown = fields.filter((x) => (onReq && x.req) || (onDet && !x.req));
      let run = 0;
      shown.forEach((x, j) => {
        run = x.wide ? 0 : run + 1;
        const lone = run % FIELD_COLS !== 0 && (j === shown.length - 1 || shown[j + 1].wide);
        x.cls = Q_FIELD + (x.wide || lone ? Q_WIDE : '');
      });
      const curDec = tats[at] ? tats[at].dec : null;
      const ghI = curDec && zk[curDec.part] != null ? zk[curDec.part] : girthNear(bk);
      const facePics = tats.reduce((a, t) => a.concat(filled(t.els).filter((e) => e.k === KIND_FACE && e.n).map((e) => e.n)), []), picsAt = fields.findIndex((x) => x.isFiles);
      const details = fields.map((x, i) => ({ k: x.t, v: x.isFiles ? (i === picsAt ? [...new Set(x.fileList.split(FILE_LIST_SEP).filter(Boolean).concat(facePics))].join(FILE_LIST_SEP) : x.fileList) : x.isDate && x.v ? DATE_FMT.format(new Date(x.v + DATE_NOON)) : x.v })).filter((x) => x.v);
      const buildRow = [{ k: GIRTH_LAB, v: GIRTHS[ghI][0] }, { k: SKIN_LAB, v: toneAt >= 0 ? SKIN_TONES[toneAt][0] : SKIN_OWN_T, sw: 'background:' + tone }];
      const setGirth = (i) => { if (curDec && i !== ghI) set({ zk: Object.assign({}, zk, { [curDec.part]: i }) }); };
      const note = (t) => { clearTimeout(this._znT); this._znT = setTimeout(() => this.setState({ zn: null }), ZNOTE_MS); this.setState({ zn: t, znk: !(this.state || {}).znk }); };
      const zoneMoved = (prev) => {
        sweep(flat(hist.fut), allEls.concat(flat(hist.past)));
        hist.past = hist.past.concat([{ els: allEls, z: prev }]).slice(-HIST_MAX); hist.fut = []; hist.t = 0;
        const top = topOf(tats[at]);
        if (!(mt.cm > top)) { this.setState({}); return; }
        clearTimeout(this._znT); this._znT = setTimeout(() => this.setState({ zn: null }), ZNOTE_MS);
        this.setState({ m3: Object.assign({}, m3s, { [mk3]: Object.assign({}, mt, { cm: top }) }), zn: ZNOTE_T });
      };
      const picked = d.steps.reduce((acc, x, i) => acc.concat(x[1] === STEP_BODY ? tats.map((t) => ({ k: TAT_ONE, v: tatTxt(t) })).concat(buildRow) : x[1] === STEP_EDIT ? (edOn ? tats.filter(tatOk).map((t) => ({ k: t.zn, v: sizeTxt(t) + SEP + tatEls(t, elTxt) })).concat(extraRow) : []) : x[1] === STEP_SUBJ ? [{ k: 'Quiénes', v: sjTxt }] : [{ k: x[0], v: selTxt(i), kv: isZone(i) }]), []).concat(key === 'merch' && !edOn ? [{ k: 'Tamaño del diseño', v: m3st(PRODS[Math.max(0, sel[0])][1] === 'mug' ? 'mug' : PRODS[Math.max(0, sel[0])][1] === 'tee' ? 'tee' : 'tumbler').cm + ' cm' }] : []);
      const folio = 'RM21-' + d.pre + '-0' + (142 + sel.reduce((a, b) => a + Math.max(b, 0), 0));
      const waUrl = WA_URL + WA_PHONE + WA_QUERY + encodeURIComponent([WA_HI + folio + WA_HI_END, [d.kind].concat(picked.filter((x) => buildRow.indexOf(x) < 0 && !x.kv).map((x) => x.v)).join(SEP)].concat(picked.filter((x) => x.kv).map((x) => x.k + WA_KV + x.v), [WA_RANGE + rg(lo * f, hi * f)]).concat(picked.filter((x) => buildRow.indexOf(x) >= 0).concat(details).map((x) => x.k + WA_KV + x.v), [d.ask]).join(WA_NL));
      const pickAt = ae, zoneSub = hasBody && skinView, fullEls = allEls.length >= ELS_MAX;
      const onEdit = flow && !done && st === (edOn ? editAt : 0) && !zoneSub && !!curDec, zoneV = !edOn && flow && !done && !!curDec && !z.zw;
      const toSkin = () => { if (hasBody && !skinView) set({ sub: SUB_ZONE }); };
      const ilView = flow && !!paths && pi > 0, has2d = !ilView && flow && !done && !!curDec, v2 = has2d && !!z.f2;
      const ilPick = ilView ? d.steps.reduce((acc, g, i) => !g[STEP_IL] ? acc : sel[i] >= 0 ? g[STEP_IL][sel[i]] : acc, []) : [];
      const ilSum = ilView && !done;
      const zoneI = d.steps.findIndex((g, i) => isZone(i)), ilTf = zoneI >= 0 && sidesAt(zoneI) && sideOf === ZONE_SIDE_R ? IL_FLIP : '';
      const ctxSub = CTX_SUB + d.noun;
      const hasWorks = !done && !!cur && !special && grp.some((gi) => sel[gi] >= 0 && d.steps[gi][3][sel[gi]][4] === DESIGN_WORKS);
      const fsOk = flow && !done;
      return [{
        title: d.title, sub: choosing ? PATH_SUB : ctxSub, cName: d.cName, cPct: d.cPct, cUntil: d.cUntil,
        tabs: vis.map((i, p) => ({ n: p + 1, t: names[i], can: jumpOk(i) || (i === st && skinView), cant: !jumpOk(i) && !(i === st && skinView), go: () => set({ st: i, mx: reach, sub: i === st ? SUB_EDIT : null }), goT: TAB_GO + names[i], cur: i === st && !done ? STEP_CUR : 'false', st: 'display:inline-flex;align-items:center;gap:6px;' + (i === st && !done ? 'color:var(--ink);font-weight:600;' : i < st || done ? 'color:var(--ink);' : 'color:var(--mu);'),
          dot: 'display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-size:11px;font-weight:600;' + (i < st || done ? 'background:var(--ac);color:var(--on);' : i === st ? 'border:1.5px solid var(--ac);color:var(--ink);' : 'border:1px solid var(--ln);') })),
        barFill: 'width:' + (done ? 100 : Math.round((pos + 1) / vis.length * 100)) + '%',
        slots, sj, isSubj: !done && isSubjStep,
        subj: [['Personas', 0], ['Perros', 1], ['Gatos', 2]].map((o) => ({ t: o[0], n: sj[o[1]],
          minus: () => { const a = sj.slice(); a[o[1]] = Math.max(0, a[o[1]] - 1); set({ subj: a }); },
          plus: () => { const a = sj.slice(); if (a[0] + a[1] + a[2] < 6) a[o[1]] = Math.min(4, a[o[1]] + 1); set({ subj: a }); } })),
        isPick: flow && !done && st < nPick && !special, isEdit: flow && !done && isEditStep, isDetails: flow && !done && (onReq || onDet) && shown.length > 0, detTitle: onDet ? OPT_TITLE : REQ_TITLE, isOpt: onDet, isSum: flow && !done && st === nSum, canClear: !(flow && !done && st === nSum), isDone: flow && done, showNav: flow && !done, inFlow: flow,
        isPath: choosing, pathAsk: PATH_ASK, paths: (paths || []).map((p, i) => ({ t: p.card[0], d: p.card[1], il: ilOf(p.card[2]), arm: IL_BODY, pick: () => pickPath(i) })),
        groups: cur && !special ? grp.map((gi) => { const g = d.steps[gi]; return { ask: g[1], hint: g[2], cls: OPTS_CLS + (swatchOf(gi) ? OPTS_SW_CLS : '') + (swatchOf(gi) || g[3].every((o) => !o[1]) ? OPTS_TWO_CLS : ''), opts: g[3].map((o, j) => { const sides = isZone(gi) && o[OPT_SIDES], choose = (sd) => { const ns = edOn || key === MERCH_K ? rawSel.slice() : sel.slice(); ns[selIx(gi)] = j; set(Object.assign({ sel: ns }, sd == null ? {} : { sd }, key === MERCH_K && gi === 0 && !!MERCH_ED[j] !== edOn ? { mx: 0 } : {})); }; return { t: o[0], d: o[1], on: sel[gi] === j ? 'true' : 'false', split: !!sides, whole: !sides,
          sides: sides ? SIDE_T.map((t, sd) => ({ t, aria: o[0] + ZONE_SIDE_SEP + sides[sd], on: sel[gi] === j && sideOf === sd ? 'true' : 'false', pick: () => choose(sd) })) : [], sw: swatchOf(gi) ? 'background:' + (PCOLS[j][2] || PCOLS[j][1]) : 'display:none',
          st: 'text-align:left;border-radius:12px;',
          pick: () => choose(null) }; }) }; }) : [],
        hasWorks, wi, works: ASSETS.map((a, i) => ({ t: a[0], d: a[1], on: i === wi ? 'true' : 'false', st: 'display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;border-radius:999px;font-size:14px;', pick: () => set({ work: i }) })),
        fields: shown,
        workCls: choosing ? Q_WORK + Q_SOLO : ilView ? Q_WORK + Q_LATE : Q_WORK + (d.stage ? (!done && ((cur && d.stage.indexOf(cur[1]) >= 0) || (hasEdit && st === nSum)) ? '' : Q_SOLO) : done || st >= nSum ? Q_LATE : ''),
        picked, ilView, ilSum, ilCap: d.steps.map((g, i) => g[STEP_OPTS] && sel[i] >= 0 ? selTxt(i) : '').filter(Boolean).join(SEP) || IL_CAP_EMPTY, noIlView: !ilView, ilPrev: ilOf(ilPick), ilArm: IL_BODY, ilTf, ilT: d.kind,
        disc, cpOpen: !!z.cpo, cpOpenA: z.cpo ? 'true' : 'false', toggleCp: () => set({ cpo: !z.cpo }),
        cpBtnT: used.length ? 'Cupones aplicados (' + used.length + '), ver disponibles' : 'Ver cupones disponibles (' + cps.length + ')',
        cpChev: 'transition:transform .3s ease;' + (z.cpo ? 'transform:rotate(180deg)' : ''),
        coupons: cps.map((c, i) => { const u = used.indexOf(i) >= 0, full = !u && used.length >= 2; return { name: c[0], pct: c[1], cond: c[2], btnT: u ? 'Quitar' : 'Usar',
          row: 'display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;' + (u ? 'background:var(--ac);color:var(--on);' : 'border:1px solid var(--ln);'),
          btn: 'min-height:36px;padding:0 14px;' + (u ? 'border-color:var(--on);color:var(--on);' : '') + (full ? 'opacity:.35;pointer-events:none;' : ''),
          toggle: () => set({ cp: u ? used.filter((j) => j !== i) : used.concat([i]) }) }; }),
        discNote: disc.length ? 'Los descuentos se aplican a todo el rango: el precio final, ya con descuento, queda entre estos dos montos.' : 'Sin descuentos aplicados.',
        hasDisc: disc.length > 0, range: rg(lo, hi), rangeDisc: disc.length ? rg(lo * f, hi * f) : rg(lo, hi),
        codeTxt: on ? PROMO[0] : 'Código promocional', codeBtn: on ? 'Quitar' : 'Aplicar',
        codeBox: 'flex:1;min-width:0;display:flex;align-items:center;padding:0 14px;min-height:38px;border-radius:999px;font-size:14px;letter-spacing:.04em;border:1px ' + (on ? 'solid var(--ink);color:var(--ink);font-weight:600;' : 'dashed var(--mu);color:var(--mu);'),
        codeMsg: on ? 'Código válido: −' + PROMO[1] + '% adicional' : 'Un código por cotización, válido por producto y fecha; no se combina con otros códigos',
        msgStyle: 'font-size:12px;line-height:1.4;' + (on ? 'color:var(--ink);font-weight:600;' : 'color:var(--mu);'),
        toggle: () => this.setState({ qc: Object.assign({}, qc, { [key]: !on }) }),
        waUrl, doneT: DONE_T, doneSub: DONE_SUB + folio, againT: DONE_AGAIN,
        submit: () => set({ done: true }), reset: () => { dropUrls(); set({ path: null, pp: null, st: 0, mx: 0, sel: [], sd: null, subj: [0, 0, 0], fv: {}, ff: {}, ap: null, tats: null, ae: 0, addOpen: false, zw: false, selo: false, sub: null, tse: null, ied: null, ieu: null, zi: 0, done: false }); }, z, set, sel: key === MERCH_K ? rawSel : sel, elArts, elTexts, edOn, noEd: !edOn, edDec: live.dec,
        zonesLab: MERCH_ZONES_LAB, hasZones: edOn && flow && !done && (isEditStep || st === nSum), zones: edOn ? zns.map((x, i) => ({ t: x[0], aria: MERCH_ZONE_GO + x[0], on: i === at ? 'true' : 'false', has: tatOk(tats[i]), pick: () => { if (i === at) return; set({ zi: i, ae: 0, tse: null, ied: null, ieu: null, addOpen: false }); this.setState({ m3: Object.assign({}, m3s, { [edMk]: Object.assign({}, mt, { dec: zDec(i), th: -x[1] }) }) }); } })) : [], 
        tsp: (() => {
          const j = z.tse, e = j != null && allEls[j] && allEls[j].k === KIND_TEXT ? allEls[j] : null; if (!e) return { on: false };
          const st = txtSt(e), setSt = (nx) => editEl(j, { st: Object.assign({}, st, nx) }), ink = st.col || TXT_INKS[0][1];
          return { on: true, title: TXT_POP_T, v: e.t, ph: ELS_TEXT_PH, maxT: TEXT_MAX, input: (ev) => editEl(j, { t: ev.target.value }),
            alLab: TXT_AL_LAB, aligns: TXT_ALIGNS.map((a) => ({ t: a[1], i: a[2], on: st.al === a[0] ? 'true' : 'false', pick: () => setSt({ al: a[0] }) })),
            inkLab: TXT_INK_LAB, inks: TXT_INKS.map((c, n) => ({ t: c[0], sw: 'background:' + c[1], on: ink === c[1] ? 'true' : 'false', pick: () => setSt({ col: n ? c[1] : '' }) })), ownT: TXT_INK_OWN, own: ink, ownSet: (ev) => { if (HEX_RE.test(ev.target.value)) setSt({ col: ev.target.value }); },
            styLab: TXT_STY_LAB, toggles: TXT_TOGGLES.map((x) => ({ t: x[2], aria: x[1], st: x[3], on: st[x[0]] ? 'true' : 'false', pick: () => setSt({ [x[0]]: !st[x[0]] }) })),
            sliders: TXT_SLIDERS.map((x) => ({ t: x[1], v: st[x[0]], min: x[2], max: x[3], step: x[4], out: x[0] === TXT_SZ_KEY ? txtSz(tats[at], e) : x[5](st[x[0]]), input: (ev) => setSt({ [x[0]]: +ev.target.value }) })),
            fontLab: FONT_LAB.trim(), fonts: fontChips(e.f, (f) => editEl(j, { f })), pvT: TXT_PV_T, pvVb: (() => { const b = elFrame(e), m = Math.max(b[2] - b[0], b[3] - b[1]) * TXT_PV_PAD; return [b[0] - m, b[1] - m, b[2] - b[0] + 2 * m, b[3] - b[1] + 2 * m].join(' '); })(), pv: Object.assign(drawOf(e), { col: st.col || toneInk }), bg: 'background:' + tone, doneT: TXT_DONE_T, done: () => set({ tse: null }) };
        })(),
        iep: (() => {
          const j = z.ied, e = j != null && allEls[j] && allEls[j].u ? allEls[j] : null; if (!e) { if (this._ie && this._ie.key === key) this._ie = null; return { on: false }; }
          const src = e.ou || e.u, id = key + TXT_KEY_SEP + j + TXT_KEY_SEP + src, ping = () => this.setState({ iev: (this.state.iev || 0) + 1 });
          if (!this._ie || this._ie.id !== id) { const ld = { id, key, ready: false }; this._ie = ld; const im = new Image(); im.onload = () => { if (this._ie !== ld) return; this._ie = Object.assign(mkIe(im, e.ie, ping), { id, key }); ping(); }; im.src = src; }
          const ie = this._ie, ui = Object.assign({}, IE_UI, z.ieu), setUi = (nx) => set({ ieu: Object.assign({}, ui, nx) }), on = (b) => b ? 'true' : 'false', ready = !!ie.ready, cur = ready ? ie.cur() : IE_DEF;
          ie.ui = ui;
          const close = () => { this._ie = null; set({ ied: null, ieu: null }); };
          const slider = (x, v, fn) => ({ t: x[1], v, min: x[2], max: x[3], step: x[4], out: x[5](v), input: (ev) => fn(+ev.target.value) });
          return { on: true, title: IE_POP_T, ready, loading: !ready, loadT: IE_LOAD_T, busy: ready && ie.busy, busyT: IE_BUSY_T, stageT: IE_STAGE_T, cancelT: IE_CANCEL_T, doneT: TXT_DONE_T, cancel: close,
            done: () => { if (!ready || ie.busy) return; if (!ie.changed()) { close(); return; } ie.exp().then((b) => { if (!b || this._ie !== ie) return; this._ie = null; this._ieDone[key](j, { u: URL.createObjectURL(b), ou: src, ie: ie.saved() }); }); },
            undoT: UNDO_T, redoT: REDO_T, noUndo: on(!ready || !ie.canUndo()), noRedo: on(!ready || !ie.canRedo()), undo: () => ready && ie.undo(), redo: () => ready && ie.redo(),
            toolsLab: IE_TOOLS_LAB, tools: IE_TOOLS.map((x) => ({ t: x[1], on: on(ui.tool === x[0]), pick: () => { if (ready && ui.tool === IE_T.crop && x[0] !== IE_T.crop) ie.fit(); setUi({ tool: x[0] }); } })), fitT: IE_FIT_T, fit: () => ready && ie.fit(), applyT: IE_APPLY_T, apply: () => { if (!ready) return; ie.fit(); setUi({ tool: IE_T.brush }); },
            isCrop: ui.tool === IE_T.crop, isBg: ui.tool === IE_T.bg, isBrush: ui.tool === IE_T.brush, isAdj: ui.tool === IE_T.adj,
            aspLab: IE_ASP_LAB, aspects: IE_ASPECTS.map((x) => ({ t: x[0], on: on(ui.asp === x[1]), pick: () => { setUi({ asp: x[1] }); if (ready) ie.aspect(x[1]); } })), rotT: IE_ROT_T, rot: () => ready && ie.rotate(), cropHint: IE_CROP_HINT,
            autoT: IE_AUTO_T, auto: () => ready && ie.auto(), wandHint: IE_WAND_HINT, bgSliders: IE_BG_SLIDERS.map((x) => slider(x, ui[x[0]], (v) => { ie.ui = Object.assign({}, ui, { [x[0]]: v }); setUi({ [x[0]]: v }); if (ready) ie.live(); })),
            modeLab: IE_MODE_LAB, modes: IE_MODES.map((x) => ({ t: x[1], on: on(ui.bm === x[0]), pick: () => setUi({ bm: x[0] }) })), bs: slider(IE_BS, ui.bs, (v) => setUi({ bs: v })), brushHint: IE_BRUSH_HINT,
            adjs: IE_ADJ.map((x) => slider(x, cur[x[0]], (v) => ready && ie.adj({ [x[0]]: v }))), bwT: IE_BW_T, bwOn: on(cur.bw), bw: () => ready && ie.adj({ bw: !cur.bw }), resetT: IE_RESET_T, reset: () => ready && ie.reset() };
        })(),
        addImgs, imgAccept: IMG_ACCEPT, photoT: ADD_PHOTO, photoD: ADD_PHOTO_D, imgIcon: IMG_ICON, delIcon: DEL_ICON,
        showEl: allEls.length > 0, addBelow: !allEls.length, hasEls: allEls.length > 0, isZoneSub: flow && !done && zoneSub, isEditSub: !zoneSub, zoneAsk: ZONE_ASK, tone, toneInk, toneT: SKIN_LAB, toneOwnT: SKIN_OWN, toneOwnOn: toneAt < 0 ? 'true' : 'false', toneSet: (e) => { const v = e.target.value; if (HEX_RE.test(v)) set({ tone: v }); },
        tones: SKIN_TONES.map((x, i) => ({ t: x[0], sw: 'background:' + x[1], on: i === toneAt ? 'true' : 'false', pick: () => set({ tone: x[1] }) })),
        ghTip: GIRTH_LAB, setGirth, zoneMoved, hasZnote: !!S.zn && !ilView && flow && !done && !!curDec, znote: S.zn || '', znCls: S.znk ? ZN_CLS_B : ZN_CLS_A, gps: GIRTH_PRESETS.map((gi, n) => ({ t: BUILDS[n][0], on: gi === ghI ? 'true' : 'false', pick: () => { setGirth(gi); const cm = girthCmOf(curDec, gi); if (cm) note(BUILD_NOTE(BUILDS[n][0], cm, BUILD_KG[n])); } })),
        editHdr: EDIT_HDR_T, hasEditHdr: flow && !done && hasBody && !zoneSub, addDis: fullEls ? 'true' : 'false', styleEl: (j) => this._tso[key](j), popBack: () => { if (z.ied != null) { this._ie = null; set({ ied: null, ieu: null }); return true; } if (z.tse != null) { set({ tse: null }); return true; } return false; }, subBack: () => { if (!hasBody || zoneSub || !flow || done) return false; set({ sub: SUB_ZONE }); return true; },
        whereNow: zLab(tats[at]),
        undoT: UNDO_T, redoT: REDO_T, noUndo: hist.past.length ? 'false' : 'true', noRedo: hist.fut.length ? 'false' : 'true', undo: () => travel(hist.past, hist.fut), redo: () => travel(hist.fut, hist.past),
        adds: DESIGN_KINDS.map((x) => ({ dis: fullEls ? 'true' : 'false', t: x[0], i: x[2], d: x[3], add: () => addEl(x) })),
        sumRows: picked.concat(details.filter((x) => x.k === DUE_T)), sumOpen: !!z.sumo, sumOpenA: z.sumo ? 'true' : 'false', sumToggle: () => set({ sumo: !z.sumo }),
        rateNote: hasEdit && !edOn ? RATE_NOTE : key === MERCH_K ? MERCH_RATE_NOTE : '',
        inkU: ink3(tats[at]), inkR: onEdit ? inkT(tats[at]) : null, edEls: allEls, edSel: ae, fitCm: (() => { const zd = zdOf(tats[at]); return Math.max(zd[0] / partK(tats[at]), zd[1]); })(), aspNow: (() => { const sz = sizeOf(tats[at]), m = Math.max(...sz) || 1; return sz.map((v) => v / m); })(), cmNow: ink3(tats[at]) ? Math.max(...sizeOf(tats[at])) : cmOf(tats[at]), toSkin: () => toSkin(),
        whereLab: WHERE_LAB, showUndo: flow && !done && isEditStep, fsX: !!S.qfs && fsOk && !isEditStep, canFs: !!d.m3k && flow && !done, fs: !!S.qfs && fsOk, noFs: !S.qfs, vFs: !S.qfs && flow && !done && !ilView, stageCls: S.qfs && fsOk ? STAGE_FS_CLS : STAGE_CLS, fsRole: S.qfs && fsOk ? FS_ROLE_ON : FS_ROLE_OFF, fsModal: String(!!S.qfs && fsOk), fsOpenT: onEdit ? FS_OPEN : FS_VIEW, fsCloseT: FS_CLOSE, fsShort: FS_CLOSE_SHORT, fsIcon: FS_OPEN_ICON, fsOpen: () => this.fsOpen(), fsClose: () => this.fsClose(), fsBdClose: (e) => { if (e.target === e.currentTarget) this.fsClose(); },
        v3: !ilView && !v2, v2, has2d, d2Toggle: () => set({ f2: !v2 }), d2T: v2 ? D2_TIP_3D : D2_TIP_2D, d2Lab: v2 ? D2_LAB_3D : D2_LAB_2D, d2On: v2 ? 'true' : 'false', flat2: v2 ? flatOf(tats[at], tats[at].els || [], onEdit ? ae : NO_PICK, undefined, !onEdit) : null, flatEd: onEdit ? 'true' : 'false', zoneV, hasZv: !edOn && !v2 && !ilView && flow && !done && !!curDec, hasBuild: !ilView && onEdit && !edOn, zvToggle: () => set({ zw: zoneV }), zvT: zoneV ? ZV_TIP_BODY : ZV_TIP_ZONE, zvOn: zoneV ? 'true' : 'false', zvI: zoneV ? BODY_ICON : ZOOM_IN_ICON, poseV: !edOn && !ilView && !v2 && !zoneV,
        selOpen: !!z.selo, selOpenA: z.selo ? 'true' : 'false', selToggle: () => set({ selo: !z.selo }), selPh: SEL_PH, showSel: flow && !done && st > 0 && st < nSum,
        els: els.map((e, j) => !e.k ? null : ({ idx: j, on: j === ae ? 'true' : 'false', k: elLab(e), i: e.k === KIND_SHAPE ? SHAPES[e.s][1] : kindIcon(e.k), iFill: e.k === KIND_SHAPE && SHAPES[e.s][2] ? FILL_CUR : FILL_NONE, full: true,
          isImg: e.k === KIND_IMG, hasPic: !!e.u, u: e.u || '', picAlt: e.n || ADD_PHOTO, swapT: IMG_SWAP_T, faceAddT: FACE_ADD_T, accept: IMG_ACCEPT, swap: (ev) => { const fl = imgFiles(ev); if (fl.length) editEl(j, imgEl(fl[0], e.k)); },
          lkOn: e.lk ? 'true' : 'false', open: !e.lk, delT: EL_TOOLS.del, del: () => dropEl(j), lock: () => editEl(j, { lk: !e.lk }), optT: EL_TOOLS.menu, opts: (ev) => { const b = ev.target.closest(EL_OPTS_SEL), rc = b && b.getBoundingClientRect(); if (rc) this.elMenu(j, rc.left, rc.bottom); }, lockT: e.lk ? EL_TOOLS.unlock : EL_TOOLS.lock, lockD: e.lk ? UNLOCK_D : LOCK_D,
          isShape: e.k === KIND_SHAPE, isText: e.k === KIND_TEXT, notText: e.k !== KIND_TEXT, txKey: e.k === KIND_TEXT || e.u ? key + TXT_KEY_SEP + j : '', moreT: TXT_MORE_T, moreHint: TXT_MORE_HINT, penD: PENCIL_D, isSolid: e.k === KIND_SHAPE && !!SHAPES[e.s][2], shInkLab: TXT_INK_LAB, shOwnT: TXT_INK_OWN, shOwn: shCol(e) || TXT_INKS[0][1], shInks: e.k === KIND_SHAPE && SHAPES[e.s][2] ? TXT_INKS.map((c, n) => ({ t: c[0], sw: 'background:' + c[1], on: (shCol(e) || TXT_INKS[0][1]) === c[1] ? 'true' : 'false', pick: () => editEl(j, { st: Object.assign({}, e.st, { col: n ? c[1] : '' }) }) })) : [], shOwnSet: (ev) => { if (HEX_RE.test(ev.target.value)) editEl(j, { st: Object.assign({}, e.st, { col: ev.target.value }) }); }, more: () => set({ tse: j }), ieT: IE_OPEN_T, ieHint: IE_HINT, ieOpen: () => set({ ied: j, ieu: null }), isFace: e.k === KIND_FACE, faceNoPic: e.k === KIND_FACE && !e.u, faceHint: FACE_HINT, v: e.t || '', ph: ELS_TEXT_PH, maxT: TEXT_MAX, input: (ev) => editEl(j, { t: ev.target.value }),
          groupsLab: SHAPE_GROUPS_LAB, shapesLab: SHAPES_LAB,
          groups: e.k === KIND_SHAPE ? SHAPE_GROUPS.map((g) => ({ t: g[0], on: e.s >= g[1] && e.s < g[2] ? 'true' : 'false', pick: () => { if (e.s < g[1] || e.s >= g[2]) editEl(j, { s: g[1] }); } })) : [],
          shRows: e.k === KIND_SHAPE ? SHAPE_GROUPS.map((g) => ({ t: g[0], items: SHAPES.slice(g[1], g[2]).map((a, k) => ({ t: a[0], d: a[1], fill: a[2] ? FILL_CUR : FILL_NONE, on: g[1] + k === e.s ? 'true' : 'false', pick: () => editEl(j, { s: g[1] + k }) })) })) : [],
          shapes: e.k === KIND_SHAPE ? SHAPES.map((a, si) => ({ a, si })).filter((o) => !o.a[2] === !SHAPES[e.s][2]).map((o) => ({ t: o.a[0], d: o.a[1], fill: o.a[2] ? FILL_CUR : FILL_NONE, on: o.si === e.s ? 'true' : 'false', pick: () => editEl(j, { s: o.si }) })) : [] })).filter(Boolean),
        car: { canAdd: allEls.length > 0 && allEls.length < ELS_MAX, addOpen: !!z.addOpen && allEls.length > 0 && allEls.length < ELS_MAX, newCard: !!z.addOpen && allEls.length > 0 && allEls.length < ELS_MAX, addToggle: () => set({ addOpen: !z.addOpen }), addT: ADD_EL_T, multi: mainEls.length > 1, prev: () => { if (ae > 0) set({ ae: ae - 1 }); }, next: () => { if (ae < els.length - 1) set({ ae: ae + 1 }); }, noPrev: ae > 0 ? 'false' : 'true', noNext: ae < els.length - 1 ? 'false' : 'true', dots: els.map((e, j) => (e.k ? { on: j === ae ? 'true' : 'false', t: elNum(els, j), pick: () => set({ ae: j }) } : null)).filter(Boolean) },
        prTexts, prImg, ap: z.ap || null,
        frz: (on) => { const k = on ? inkT(tats[at]) : null; set({ efr: k ? { x: k.x, y: k.y, w: k.w, h: k.h } : null }); }, moveEl: (j, x, y) => { const c = (v) => Math.round(Math.max(-EL_SPREAD, Math.min(EL_BOX + EL_SPREAD, v))); const o = allEls[j]; if (!o || o.lk) return; const n = fitEl(Object.assign({}, o, { x: c(x), y: c(y) })); if (n.x === o.x && n.y === o.y && n.sc === o.sc) { if (j !== ae) set({ ae: j }); return; } setEls(allEls.map((e, k) => k === j ? n : e), { ae: j, addOpen: false }, true); },
        hasTip: !!rtS, tipSt: rtS ? 'left:' + rtS.x + 'px;top:' + rtS.y + 'px' : '', tipT: rtS ? signDeg(rtS.d) + DEG_SIGN : '',
        hasMenu: !!emS && !!allEls[emS.j], menu: emS && allEls[emS.j] ? { st: 'left:' + emS.x + 'px;top:' + emS.y + 'px', lab: EL_TOOLS.menu, items: [...(allEls[emS.j].k === KIND_TEXT || allEls[emS.j].u ? [[EL_STYLE_T, true, () => this._tso[key](emS.j)]] : []), [EL_TOOLS.back, emS.j > 0, () => swapEl(emS.j, Z_BACK)], [EL_TOOLS.up, emS.j < allEls.length - 1, () => swapEl(emS.j, Z_FRONT)], [EL_TOOLS.dup, allEls.length < ELS_MAX, () => dupEl(emS.j)], [EL_TOOLS.flip, true, () => flipEl(emS.j)], [allEls[emS.j].lk ? EL_TOOLS.unlock : EL_TOOLS.lock, true, () => editEl(emS.j, { lk: !allEls[emS.j].lk })], [EL_TOOLS.del, true, () => dropEl(emS.j)]].map((o, i, a) => ({ t: o[0], dis: o[1] ? 'false' : 'true', del: o[0] === EL_TOOLS.del ? 'true' : 'false', go: () => { if (!o[1]) return; this.elMenuClose(); o[2](); } })) } : null,
        elAt: (j) => allEls[j] || null, elHit: (j, lx, ly) => { const e = allEls[j]; return !!e && !!e.k && elInk(e, drawOf, lx, ly); }, pickEl: (j) => { if (j !== ae && allEls[j]) set({ ae: j }); }, curEl: () => !els.length ? null : ae,
        gestEl: (j, sc, r) => { const e = allEls[j]; if (e && e.k && !e.lk) editEl(j, Object.assign({ r: (Math.round(r) % EL_DEG + EL_DEG) % EL_DEG }, sc == null ? {} : { sc: Math.round(Math.max(EL_SC_MIN, Math.min(EL_SC_MAX, sc)) * EL_GEST_PREC) / EL_GEST_PREC })); },
        rotEl: (j, dl) => { const e = allEls[j]; if (e && e.k && !e.lk) editEl(j, { r: ((e.r + dl) % EL_DEG + EL_DEG) % EL_DEG }); },
        moveItem: (k, x, y) => { const r = (v) => Math.round(v * PRINT_ROUND) / PRINT_ROUND; if (k === PRINT_ART) { set({ ap: { x: r(x), y: r(y) } }); return; } const pt = prTexts[k]; if (!pt) return; const a = fv[pt.fi].slice(); a[pt.j] = Object.assign({}, a[pt.j], { x: r(x), y: r(y) }); set({ fv: Object.assign({}, fv, { [pt.fi]: a }) }); },
        back: () => { if (hasBody && !zoneSub && flow && !done) { set({ sub: SUB_ZONE }); return; } if (prevOf != null) set({ st: prevOf, mx: reach }); else if (paths) set({ path: null, pp: pi }); }, backSt: st === 0 && !paths && !(hasBody && !zoneSub) ? 'visibility:hidden' : '',
        next: () => { if (zoneSub) { if (curDec) set({ sub: SUB_EDIT }); return; } if (canNext && nextOf != null) set({ st: nextOf }); },
        nextT: zoneSub ? GO_EDIT_T : NEXT_T, hasNeed: zoneSub ? !curDec : !canNext, needT: zoneSub ? NEED_ZONE : isSubjStep ? NEED_SUBJ : isEditStep ? NEED_EL : !grp.every(pickOk) ? NEED_PICK : !dateOk ? NEED_DATE : NEED_FILES, detHint: onDet ? DETAILS_HINT : REQ_HINT,
        canSkip: onDet, skipT: SKIP_T, skip: () => set({ st: nSum }),
        waNavSt: canNext ? '' : 'opacity:.35;pointer-events:none;', waNavDis: canNext ? 'false' : 'true', nextSt: 'border:0;background:var(--ac);color:var(--on);' + (st === nSum && !zoneSub ? 'display:none;' : '') + ((zoneSub ? curDec : canNext) ? '' : 'opacity:.35;pointer-events:none;')
      }];
    };
    const qT = mkQuote('tattoo')[0], qM = mkQuote('merch')[0];
    const zT = zoneOf(m3st('body').dec);
    this._qT = qT; this._qM = qM; this._qA = qM.edOn && (S.qo || {})[MERCH_K] ? qM : qT;
    const edOf = (q, qk) => q.inkR ? { ink: q.inkR, els: q.edEls, sel: q.edSel, pick: (j) => this[qk].pickEl(j), hit: (j, lx, ly) => this[qk].elHit(j, lx, ly), move: (j, x, y) => this[qk].moveEl(j, x, y), frz: (on) => this[qk].frz(on), gest: (j, sc, r) => this[qk].gestEl(j, sc, r), rot: (j, dl) => this[qk].rotEl(j, dl), menu: (j, x, y) => this.elHold(j, x, y) } : null;
    const m3T = m3view(M3_TAT, 'body', qT.inkU ? [] : qT.elArts, qT.tone, qT.toneInk, { img: qT.inkU, texts: qT.inkU ? [] : qT.elTexts, fit: qT.zoneV ? qT.fitCm : null, asp: qT.aspNow, zone: qT.zoneV, onZone: qT.hasZv && !qT.zoneV ? (prev) => this._qT.zoneMoved(prev) : null, ed: edOf(qT, '_qT'), st: Object.assign({}, m3st('body'), { cm: qT.cmNow }) });
    const mProd = PRODS[Math.max(0, qM.sel[0])][1], mCol = PCOLS[Math.max(0, qM.sel[1])];
    const mDesign = QUOTES.merch.steps[MERCH_DESIGN_STEP][3][Math.max(0, qM.sel[MERCH_DESIGN_STEP])];
    const mPick = qM.sel[MERCH_DESIGN_STEP], mWork = mDesign[4] === DESIGN_WORKS && mPick >= 0;
    const mPen = MERCH_DARK.indexOf(qM.sel[1]) >= 0 ? MERCH_PEN_LITE : MERCH_PEN_DARK;
    const m3M = qM.edOn ? m3view(M3_KEY_M, mProd, '', mCol[1], mPen, { img: qM.inkU, texts: [], asp: qM.aspNow, fix: true, ro: qM.isSum, ed: edOf(qM, '_qM'), st: Object.assign({}, m3st(mProd), { cm: qM.cmNow, dec: qM.edDec }) })
      : m3view(M3_KEY_M, mProd, mWork ? ASSETS[qM.wi][1] : '', mCol[1], mPen, { texts: mWork ? [] : qM.prTexts, img: mPick === MERCH_OWN ? qM.prImg : '', ap: qM.ap, move: qM.moveItem, ro: qM.isSum });
    const bst = m3st('body'), zCur = ZONES.find((zn) => zn[0] === zT[0]), zSide = sideOf(bst.dec) || SIDE_R;
    const zg = S.zgp && S.zgp.z === zT[0] ? S.zgp.g : zCur ? zCur[4] : ZG_TOP, pickZone = (zn, sd) => { m3T.set(zoneDec(zoneSided(zn, sd), m3T.mdl)); qT.toSkin(); };
    const body = {
      pose: { t: bst.au ? 'Cambiar a pose relajada' : 'Cambiar a pose extendida',
        d: bst.au ? 'M10.2 4.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 7v7M12 8.5l-2.5 5.5M12 8.5l2.5 5.5M12 14l-1.2 7M12 14l1.2 7' : 'M10.2 4.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 7v7M3.5 8.5h17M12 14l-4 7M12 14l4 7',
        pick: () => m3T.set({ au: !bst.au, lo: !bst.au }) },
      fig: ZONE_FIG, skin: qT.tone, zPrevT: ZROW_PREV, zNextT: ZROW_NEXT,
      zPrev: (ev) => ev.currentTarget.parentElement.querySelector(ZROW_SEL).scrollBy({ left: -ZROW_STEP_PX, behavior: 'smooth' }),
      zNext: (ev) => ev.currentTarget.parentElement.querySelector(ZROW_SEL).scrollBy({ left: ZROW_STEP_PX, behavior: 'smooth' }),
      zgs: ZONE_GROUPS.map((t, g) => ({ t, on: g === zg ? 'true' : 'false', pick: () => this.setState({ zgp: { g, z: zT[0] } }) })),
      zrows: ZONE_GROUPS.map((t, g) => ({ t, on: g === zg ? 'true' : 'false', zones: ZONES.filter((zn) => zn[4] === g).map((zn) => { const sided = SIDE_RE.test(zn[1]), on = zn[0] === zT[0]; return { t: zn[0], i: zn[5], whole: !sided, split: sided, on: on ? 'true' : 'false', tf: on && sided && zSide === SIDE_L ? ICON_FLIP : '', pick: () => pickZone(zn, zSide),
        halves: sided ? SIDES.slice().reverse().map((sd) => ({ t: sd[4], aria: zn[0] + SEP + sd[1], on: on && sd[0] === zSide ? 'true' : 'false', pick: () => pickZone(zn, sd[0]) })) : [] }; }) }))
    };
    const PR = PRODS[Math.max(0, qM.sel[0])], box = PR[2], C = PCOLS[Math.max(0, qM.sel[1])];
    const cx = box[0] + box[2] / 2, cy = box[1] + box[3] * 0.42, r = Math.min(box[2], box[3]) * 0.22;
    const ax = box[0] + box[2] * 0.18, aw = box[2] * 0.64, ay = box[1] + box[3] * 0.78;
    const sim = {
      mug: PR[1] === 'mug', tee: PR[1] === 'tee', tumbler: PR[1] === 'tumbler', fill: C[1],
      x: box[0], y: box[1], w: box[2], h: box[3], cx: cx, cy: cy, r: r,
      art: 'M' + ax + ' ' + ay + 'H' + (ax + aw) + 'M' + (ax + aw * 0.2) + ' ' + (ay + 9) + 'H' + (ax + aw * 0.8),
      artInk: mPen
    };
    const qD = mkQuote('drawing')[0];
    const FIG = {
      p: [76, 'M33 30a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z M12 100C12 72 28 57 50 57C72 57 88 72 88 100Z'],
      d: [58, 'M36 26Q50 16 64 26Q70 40 62 52Q50 60 38 52Q30 40 36 26Z M36 27Q22 31 25 52Q32 52 38 41Z M64 27Q78 31 75 52Q68 52 62 41Z M31 100Q28 72 42 59Q50 55 58 59Q72 72 69 100Z'],
      g: [52, 'M30 42L33 16L45 29Q50 27 55 29L67 16L70 42Q72 58 50 60Q28 58 30 42Z M33 100Q27 76 40 62Q50 58 60 62Q73 76 67 100Z M65 97Q92 96 86 66Q83 63 81 67Q86 88 65 90Z']
    };
    const dsel = qD.sel, dsj = qD.sj, fmt = dsel[0], tec = dsel[2], colr = tec === 3;
    const PAP = [[132, 170], [128, 197], [150, 210]];
    const pp = fmt >= 0 ? PAP[fmt] : [140, 180];
    const ppx = 110 - pp[0] / 2, ppy = 122 - pp[1] / 2;
    const kinds = [].concat(Array(dsj[0]).fill('p'), Array(dsj[1]).fill('d'), Array(dsj[2]).fill('g'));
    const base = ppy + pp[1] - 14;
    let wsum = kinds.reduce((a, k) => a + FIG[k][0] * 0.82, 0);
    const fit = Math.min(1, (pp[0] - 16) / Math.max(1, wsum * 0.8));
    let cx0 = 110 - wsum * fit * 0.8 / 2;
    const TEC = [['#d9d6cf', '#55524c', 1.6], ['#2b2a28', '#141414', 1.2], ['#7d7a74', '#1d1c1a', 1.8], ['#c9785b', '#2a2622', 1.4]];
    const KC = { p: '#c9785b', d: '#a8743f', g: '#7b7b86' };
    const tc = tec >= 0 ? TEC[tec] : ['rgba(255,255,255,.6)', '#6b6862', 1.4];
    const dp = {
      px: f1(ppx), py: f1(ppy), pw: pp[0], ph: pp[1], paper: fmt >= 0 ? '#fbfaf6' : 'none', edge: fmt >= 0 ? 'rgba(0,0,0,.18)' : 'var(--mu)', dash: fmt >= 0 ? '0' : '5 4',
      empty: kinds.length === 0, hasFmt: fmt >= 0, fmt: fmt >= 0 ? QUOTES.drawing.steps[0][3][fmt][0] + SEP + QUOTES.drawing.steps[0][3][fmt][1] : '',
      figs: kinds.map((k, i) => {
        const w = FIG[k][0] * 0.82 * fit, sc = w / 76 * (k === 'p' ? 1.05 : 1.1);
        const x = cx0 + w * 0.8 / 2; cx0 += w * 0.8;
        return { d: FIG[k][1], tf: 'translate(' + f1(x - 50 * sc) + ' ' + f1(base - 100 * sc) + ') scale(' + sc.toFixed(3) + ')', fill: colr ? KC[k] : tc[0], stroke: tc[1], sw: f1(tc[2] / sc) };
      })
    };
    const slide = (dir) => () => {
      try { const el = document.querySelector('.rvtrack'); if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' }); } catch (e) { }
    };
    return {
      trace: TRACE.map((t, i) => ({ t: (i === 0 ? '✓ ' : '') + t, st: 'font-size:12px;padding:6px 12px;border-radius:999px;' + (i === 0 ? 'background:var(--ac);color:var(--on);' : i === 1 ? 'border:1.5px solid var(--ac);color:var(--ink);font-weight:600;' : 'border:1px solid var(--ln);color:var(--mu);') })),
      palOpen: !!S.palO, palOpenA: S.palO ? 'true' : 'false', palT: () => this.setState({ palO: !S.palO }), palChev: 'display:inline-block;transition:transform .3s ease;' + (S.palO ? 'transform:rotate(180deg)' : ''), palNow: 'actual: ' + P[0],
      fonOpen: !!S.fonO, fonOpenA: S.fonO ? 'true' : 'false', fonT: () => this.setState({ fonO: !S.fonO }), fonChev: 'display:inline-block;transition:transform .3s ease;' + (S.fonO ? 'transform:rotate(180deg)' : ''), fonNow: 'actual: ' + F[0],
      body, m3T, m3M, q_tattoo: [Object.assign({}, qT, { zTh: !!qT.inFlow && (!!zCur || qT.ilView), zThFig: !!zCur && !qT.ilView, zThT: zT[0], fig: ZONE_FIG, zThI: zCur ? zCur[5] : '', zThTf: zCur && zSide === SIDE_L && SIDE_RE.test(zCur[1]) ? ICON_FLIP : '' })], q_drawing: [qD], dp, q_merch: [qM],
      rootStyle, palettes, fonts, layouts, devices, groups, s, count, paths, sim, navLinks,
      navMain: seq.filter((id) => ['tattoo', 'drawing', 'merch', 'about', 'contact'].indexOf(id) >= 0 && s[id].show).map((id) => ({ t: NAVL[id], href: SEC_HASH + id })),
      brand: BRAND, brandSub: BRAND_SUB, igUrl: IG_URL, waUrl: waLink(WA_BOOK), ctWaUrl: waLink(WA_BOOK + WA_BOOK_SEP + CT_SERVICES[S.ctS || 0]),
      fixedTop: [item('nav', null, 0, 1)], fixedBottom: [item('footer', null, 0, 1)],
      fab: (() => { const tabs = [['vista', 'Vista'], ['esq', 'Esqueleto'], ['tema', 'Tema'], ['fuente', 'Fuente'], ['est', 'Estructura']], cur = S.ft || 'vista', o = { open: !!S.fab, closed: !S.fab, a: S.fab ? 'true' : 'false', toggle: () => this.setState({ fab: !S.fab }), tabs: tabs.map((t) => ({ t: t[1], on: t[0] === cur ? 'true' : 'false', pick: () => this.setState({ ft: t[0] }) })) }; tabs.forEach((t) => { o[t[0]] = t[0] === cur; }); return o; })(),
      ctChips: CT_SERVICES.map((t, i) => ({ t, on: (S.ctS || 0) === i ? 'true' : 'false', pick: () => this.setState({ ctS: i }) })),
      ctDate: (S.ctS || 0) === 0 ? { l: CT_DATE_TAT, tat: true, del: false } : { l: CT_DATE_DEL, tat: false, del: true },
      ctDel: ['En el estudio', 'A domicilio', 'Envío', 'Punto medio'].map((t, i) => ({ t, on: (S.ctD || 0) === i ? 'true' : 'false', pick: () => this.setState({ ctD: i }) })),
      ct: (() => { const now = new Date(), min = new Date(now.getTime() - now.getTimezoneOffset() * MS_PER_MIN).toISOString().slice(0, ISO_DATE_LEN), n = S.ctN || '', idea = S.ctI || '', d = S.ctT || '';
        const miss = [!n.trim() && CT_MISS.n, !idea.trim() && CT_MISS.i, !(d && d >= min) && CT_MISS.d].filter(Boolean), list = miss.length > 1 ? miss.slice(0, -1).join(SEP) + CT_AND + miss[miss.length - 1] : miss.join('');
        return { n, idea, d, min, nMax: CT_NAME_MAX, iMax: CT_IDEA_MAX, iRows: CT_IDEA_ROWS, ok: miss.length === 0, need: miss.length > 0, needT: CT_NEED_T + SEP + CT_MISS_T + list,
          nIn: (e) => this.setState({ ctN: e.target.value }), iIn: (e) => this.setState({ ctI: e.target.value }), dIn: (e) => this.setState({ ctT: e.target.value }) }; })(),
      ctHint: ['zona del cuerpo, tamaño y estilo', 'cuántas personas o mascotas y el formato', 'producto, cantidad y tu diseño'][S.ctS || 0],
      sideOpen: !S.side, sideClosed: !!S.side,
      toggleSide: () => this.setState({ side: !S.side }),
      openAll: () => this.setState({ op: allOpen }),
      closeAll: () => this.setState({ op: {} }),
      menuOpen: !!S.mm, menuClosed: !S.mm, menuExpanded: S.mm ? 'true' : 'false',
      toggleMenu: () => this.setState({ mm: !S.mm }),
      revPrev: slide(-1), revNext: slide(1),
      skClass: 'sk l' + (li + 1),
      frameStyle: DEVICES[di][1],
      curP: { n: pi + 1, name: P[0] }, curF: { n: fi + 1, name: F[0] }, curL: { n: li + 1, name: L[0], why: L[1] },
      prods: PRODS.map((p, i) => ({ t: p[0], on: i === pri ? 'true' : 'false', btn: chip(i === pri), pick: () => this.setState({ pr: i }) })),
      pcols: PCOLS.map((c, i) => ({ t: c[0], btn: 'width:36px;height:36px;border-radius:50%;padding:0;background:' + c[1] + ';' + (i === ci ? 'border:2px solid var(--ac);box-shadow:0 0 0 3px var(--bg) inset;' : 'border:1px solid var(--ln);'), pick: () => this.setState({ pc: i }) })),
      progress: { tattoo: progressSteps(TATTOO_PROGRESS_CAPTIONS), drawing: progressSteps(DRAW_PROGRESS_CAPTIONS) },
      mural: GAL_KEYS.reduce((o, k) => { o[k] = GAL_ITEMS[k].slice(0, MURAL_COUNT[k] || MURAL_N).map((it, i) => ({ t: it.t, v: it.vid || '', vsm: it.vsm || '', po: it.vid ? it.src : '', st: it.src && it.vid ? MURAL_PO + it.src + MURAL_BG_END : it.src ? MURAL_BG + it.src + MURAL_BG_END + (it.fp ? MURAL_FP + it.fp : '') : '', open: (e) => window.rmGallery.open(GAL_TITLES[k], GAL_ITEMS[k], i, e.currentTarget) })); return o; }, {}),
      gal: GAL_KEYS.reduce((o, k) => { o[k] = { open: (e) => window.rmGallery.open(GAL_TITLES[k], GAL_ITEMS[k], window.rmGallery.GRID, e.currentTarget) }; return o; }, {}),
      qOpen: ['tattoo', 'drawing', 'merch'].reduce((o, k) => { const on = !!(S.qo || {})[k]; const flip = () => this.setState({ qfs: false, qo: Object.assign({}, S.qo || {}, { [k]: !on }) }); const modal = Q_MODALS.indexOf(k) >= 0; o[k] = { on, closed: !on, t: Q_OPEN_T, closeT: Q_CLOSE_T,
        open: (e) => { const sc = e.currentTarget.closest(Q_SECTION); this._qY = Object.assign({}, this._qY, { [k]: window.scrollY }); flip(); if (modal) { history.pushState({ qm: k }, ''); return; } requestAnimationFrame(() => { const q = sc && sc.querySelector(Q_PANEL); if (q) q.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); },
        close: (e) => { if (!((this.state || {}).qo || {})[k]) return; if (modal) { this.setState({ qo: Object.assign({}, (this.state || {}).qo, { [k]: false }) }); if ((history.state || {}).qm === k) history.back(); requestAnimationFrame(() => { const b = document.querySelector('#' + k + ' ' + Q_OPEN_BTN); if (b) b.focus({ preventScroll: true }); }); return; } const sc = e.currentTarget.closest(Q_SECTION); flip(); requestAnimationFrame(() => requestAnimationFrame(() => { if (!sc) return; const y = (this._qY || {})[k]; if (y == null) jumpTo(sc, JUMP_BEHAVIOR); else window.scrollTo({ top: y, behavior: JUMP_BEHAVIOR }); const b = sc.querySelector(Q_OPEN_BTN); if (b) b.focus({ preventScroll: true }); })); } }; return o; }, {}),
      six: [{ t: 'Trabajo reciente' }, { t: '' }, { t: '' }, { t: '' }, { t: '' }, { t: '' }],
      products: [{ t: 'Tazas' }, { t: 'Playeras' }, { t: 'Termos' }, { t: 'Otros productos' }],
      reviewCards: [{ t: 'Cliente de tatuaje' }, { t: 'Cliente de retrato' }, { t: 'Cliente de impresión' }, { t: 'Cliente de tatuaje' }, { t: 'Cliente de retrato' }, { t: 'Cliente de impresión' }],
      orderSteps: [
        { n: 1, t: 'Elige el producto', d: 'Taza, playera, termo u otro' },
        { n: 2, t: 'Tu diseño o una obra', d: 'Súbelo o escoge del portafolio' },
        { n: 3, t: 'Aprueba la prueba', d: 'Te enviamos la vista previa' },
        { n: 4, t: 'Recibe tu pedido', d: 'Entrega en estudio o envío' }
      ],
      steps: [
        { t: 'Solicitud', x: 'Agendas una cita o cotizas; recibes un folio', d: 'M8 3h8l4 4v14H4V3h4zM9 12h6M9 16h4' },
        { t: 'Valoración', x: 'El artista revisa tu idea y confirma el precio', d: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4' },
        { t: 'Orden', x: 'Apruebas, dejas anticipo y se fija la fecha', d: 'M5 12.5l4.2 4.2L19 7' },
        { t: 'Producción', x: 'Boceto, sesión o impresión, con avances', d: 'M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3' },
        { t: 'Entrega', x: 'En estudio o envío, con cuidados y seguimiento', d: 'M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10' }
      ],
      faqs: [{ t: '¿Cuánto cuesta un tatuaje?' }, { t: '¿Cuánto tarda un retrato?' }, { t: '¿Puedo imprimir mi propio diseño?' }, { t: '¿Hay mínimo de piezas en impresión?' }, { t: '¿Cómo aparto mi cita?' }],
      fields: [{ t: 'Nombre' }, { t: 'Tatuaje, dibujo o impresión' }, { t: 'Tu idea' }, { t: 'Fecha tentativa de entrega' }]
    };
  }
}

window.addEventListener("DOMContentLoaded",()=>{window.__app=mountDC(Component,document.getElementById("tpl"),document.getElementById("app"));});
