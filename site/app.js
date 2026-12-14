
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
const STEP_SRC = 0, SRC_PHOTO = 0, SRC_BUILD = 1, SRC_IDEA = 2, STEP_EDIT = 'edit', STEP_BODY = 'body';
const DESIGN_WORKS = 'works', MERCH_DESIGN_STEP = 3, ISO_DATE_LEN = 10, MS_PER_MIN = 60000;
const MERCH_OWN = 0, MERCH_CUSTOM = 2, SINGLE = 1, SUBJECT_ONE = 1, TEXTS_MIN = 1;
const UPLOADS_MAX = 10, FIELD_COLS = 2, MID_DOT = ' · ', TINT_NONE = 'none', TINT_GRAY = '#3a3936', BLUR_REF = 'url(#dblur)', UP_TO = 'hasta ' + UPLOADS_MAX;
const pickedIn = (step, opts) => (c) => opts.indexOf(c.sel[step]) >= 0;
const oneSubject = (c) => c.subjects <= SUBJECT_ONE, manySubjects = (c) => c.subjects > SUBJECT_ONE;
const QUOTES = {
  tattoo: { title: 'Cotiza tu tatuaje', sub: 'Tu idea, la zona y el tamaño; el precio aparece al final', cName: 'DICIEMBRE', cPct: 15, cUntil: '31 de diciembre', pre: 'T', unit: '', kind: 'Tatuaje', ask: 'Quiero agendar mi valoración sin costo.', stage: [STEP_BODY, STEP_EDIT],
    steps: [
      ['Idea', '¿Qué quieres tatuarte?', 'Elige cómo empezar; todo se puede ajustar después', [['Tengo mi foto o dibujo', 'Subes tu imagen y la acomodas', 1, 1], ['Armo mi diseño', 'Formas, texto o retrato', 1, 1], ['Solo tengo la idea', 'Reyes lo diseña por ti', 1, 1]]],
      ['Lugar', STEP_BODY],
      ['Diseño', STEP_EDIT],
      ['Color', '¿Negro y grises o color?', 'Es lo único que cambia el precio además del tamaño', [['Negro y grises', 'Sombras en tinta negra', 1, 1.15], ['Color', 'Paleta completa', 1.15, 1.35], ['Que Reyes lo decida', 'Lo definen juntos en la valoración', 1, 1.35]]]
    ], fields: [['Fotos de referencia' + MID_DOT + UP_TO, 'files', '', pickedIn(STEP_SRC, [SRC_BUILD, SRC_IDEA])], ['Tu idea en pocas palabras', 'area', 'Ej. una golondrina con letras en el antebrazo']] },
  drawing: { title: 'Cotiza tu retrato', sub: 'Elige formato y técnica; el precio aparece al final', cName: 'RETRATO10', cPct: 10, cUntil: '15 de enero', pre: 'D', unit: '', kind: 'Retrato', ask: 'Quiero confirmar mi retrato.',
    steps: [
      ['Formato', '¿Qué tamaño de papel?', '', [['Carta', '21.6 × 27.9 cm', 900, 1400], ['Doble carta', '28 × 43 cm', 1400, 2200], ['Pliego medio', '50 × 70 cm', 2400, 3800]]],
      ['Quiénes', 'subj'],
      ['Escena', 'scene'],
      ['Técnica', '¿Qué técnica prefieres?', '', [['Grafito', 'Detalle fino, tonos suaves', 1, 1], ['Carbón', 'Contraste profundo', 1.05, 1.1], ['Grafito y carbón', 'Lo mejor de ambos', 1.1, 1.2], ['Color', 'Lápices de color', 1.25, 1.4]]]
    ], fields: [['Foto de quien vamos a dibujar' + MID_DOT + 'persona o mascota', 'file', '', oneSubject], ['Fotos de quienes vamos a dibujar' + MID_DOT + 'una por persona o mascota', 'files', '', manySubjects], ['Fondo (opcional)' + MID_DOT + 'fotos del lugar que quieres detrás' + MID_DOT + UP_TO, 'files'], ['Fecha tentativa de entrega', 'date'], ['Algo más que debamos saber', 'area', 'Ej. es un regalo de aniversario, quiero que se vea su sonrisa']] },
  merch: { title: 'Cotiza tu impresión', sub: 'Ve tu producto en vivo mientras lo configuras', cName: 'MAYOREO', cPct: 8, cUntil: '20 de diciembre', pre: 'I', unit: ' por pieza', kind: 'Impresión', ask: 'Quiero confirmar mi pedido.',
    steps: [
      ['Producto', '¿Qué quieres personalizar?', '', [['Taza', 'Cerámica 11 oz', 180, 260], ['Playera', 'Algodón, varias tallas', 220, 340], ['Termo', 'Acero, 500 ml', 320, 480]]],
      ['Color', '¿De qué color?', '', [['Blanco', '', 1, 1], ['Negro', '', 1.05, 1.08], ['Arena', '', 1.05, 1.08], ['Gris', '', 1.03, 1.05], ['Termocromático', 'Cambia de color con el calor', 1.25, 1.35], ['Fluorescente', 'Neón, brilla con luz negra', 1.15, 1.25]]],
      ['Cantidad', '¿Cuántas piezas?', 'El precio por pieza baja con el volumen', [['1 a 5', '', 1, 1], ['6 a 20', '', 0.88, 0.92], ['21 a 50', '', 0.78, 0.84], ['Más de 50', '', 0.7, 0.76]]],
      ['Diseño', '¿De dónde sale el diseño?', 'En el siguiente paso subes tus fotos o nos cuentas la idea', [['Tengo mi diseño', 'Subes ' + UP_TO + ' fotos o logos', 1, 1], ['Obra de RM21', 'Del portafolio del artista', 1.15, 1.25, DESIGN_WORKS], ['Diseño a medida', 'El artista lo crea con tus referencias', 1.4, 1.7]]]
    ], fields: [['Textos que van impresos', 'texts', 'Ej. «Campeones 2026» y el número 10', pickedIn(MERCH_DESIGN_STEP, [MERCH_OWN, MERCH_CUSTOM])],
      ['Tus figuras' + MID_DOT + UP_TO + ' fotos o logos', 'files', '', pickedIn(MERCH_DESIGN_STEP, [MERCH_OWN])],
      ['Fotos de referencia' + MID_DOT + UP_TO, 'files', '', pickedIn(MERCH_DESIGN_STEP, [MERCH_CUSTOM])],
      ['Cuéntanos la idea', 'area', 'Ej. playera de fútbol con mi nombre, el 10 y el escudo de mi equipo', pickedIn(MERCH_DESIGN_STEP, [MERCH_CUSTOM])],
      ['Detalles del pedido', 'area', 'Ej. 2 M y 1 G · figuras en collage al frente, texto en la espalda']] }
};
const FIELD = { TEXT: 'text', TEXTS: 'texts', AREA: 'area', DATE: 'date', FILE: 'file', FILES: 'files' };
const BLANK_TEXT = { t: '', f: 0 }, PRINT_ROUND = 10, TEXTS_MAX = 6, TEXTS_ADD = '+ Agregar otro texto', TEXTS_DROP = 'Quitar texto ', TEXTS_NTH = 'Texto ', TEXTS_SEP = ' / ';
const PRINT_FONTS = [['Moderna', 'Helvetica, Arial, sans-serif'], ['Clásica', 'Georgia, "Times New Roman", serif'], ['Manuscrita', '"Brush Script MT", "Segoe Script", cursive'], ['Máquina', '"Courier New", Courier, monospace'], ['Impacto', 'Impact, "Arial Black", sans-serif']];
const FONT_LAB = 'Fuente del texto ', FONT_PICK = 'Usar fuente ', TXT_OPEN = '«', TXT_MID = '» (', TXT_END = ')', TEXTS_UP = 'Subir texto ';
const TEXTS_DRAG = 'Arrastra cada texto sobre la vista previa para acomodarlo: se reacomodan solos y nunca se enciman.', TEXTS_RESET = 'Reacomodar';
const fontChips = (cur, pick) => PRINT_FONTS.map((x, j) => ({ t: x[0], on: j === cur ? 'true' : 'false', aria: FONT_PICK + x[0], st: 'font-family:' + x[1], pick: () => pick(j) }));
const quoted = (t, f) => TXT_OPEN + t + TXT_MID + PRINT_FONTS[f][0] + TXT_END;
const TEXTS_MORE_PH = 'Otro texto, ej. «Familia López» en la espalda';
const UPLOADS_ADD = 'Agregar fotos', UPLOADS_FULL = 'Llegaste al máximo', UPLOADS_OF = ' de ', UPLOADS_DROP = 'Quitar ', FILE_LIST_SEP = ', ';
const FILE_ACCEPT = 'image/*,.pdf,.svg,.ai,.psd';
const FILE_PROMPT = 'Elegir archivo', FILE_CLEAR = 'Quitar', IMG_MIME = 'image/', TEXT_MAX = 120, AREA_MAX = 600, AREA_ROWS = 3;
const Q_WORK = 'q-work', Q_LATE = ' q-late', Q_SOLO = ' q-solo', Q_FIELD = 'q-field', Q_WIDE = ' q-wide';
const Q_OPEN_T = 'Cotizador gratuito', Q_CLOSE_T = 'Cerrar cotización', Q_SECTION = 'section', Q_OPEN_BTN = '.act-big', Q_PANEL = '.quote', DETAILS_HINT = 'Opcional' + MID_DOT + 'llena solo lo que aplique a tu pedido';
const WA_URL = 'https://wa.me/', WA_PHONE = '5215511467856', WA_HI = 'Hola RM21, creé mi orden (folio ', WA_RANGE = 'Rango aproximado: ', WA_NL = '\n', WA_QUERY = '?text=', WA_HI_END = ').', WA_KV = ': ';
const DONE_T = 'Creaste tu orden', DONE_SUB = 'Se abrió WhatsApp con tu orden lista: solo envía el mensaje · folio ', DONE_AGAIN = 'Abrir WhatsApp otra vez';
const SEC_HASH = '#', TOP_HASH = '#top', IN_LINK = 'a[href^="#"]', BRAND = 'RM21 Studio & Art', BRAND_SUB = 'Studio & Art', JUMP_BLOCK = 'start', JUMP_BEHAVIOR = 'instant', JUMP_PAD_VAR = '--jump-pad', PX = 'px', SEC_INNER = '.sec';
const CT_SERVICES = ['Tatuaje', 'Retrato', 'Impresión'];
const IG_URL = 'https://www.instagram.com/reyesm__21/', WA_BOOK = 'Hola RM21, quiero agendar una cita', WA_BOOK_SEP = ': ';
const secPad = (el) => { const cs = (n) => n ? parseFloat(getComputedStyle(n).paddingTop) || 0 : 0; const inner = el.firstElementChild && el.firstElementChild.matches(SEC_INNER) ? el.firstElementChild : null; return cs(el) + cs(inner); };
const jumpTo = (el, behavior) => { if (el !== document.documentElement) el.style.setProperty(JUMP_PAD_VAR, secPad(el) + PX); el.scrollIntoView({ block: JUMP_BLOCK, behavior }); };
const waLink = (txt) => WA_URL + WA_PHONE + WA_QUERY + encodeURIComponent(txt);
const GAL_KEYS = ['tattoo', 'drawing', 'merch'], MURAL_N = 8, MURAL_BG = '--img:url("', MURAL_BG_END = '")';
const GAL_TITLES = { tattoo: 'Tatuaje · Obras', drawing: 'Dibujo · Obras', merch: 'Impresión · Pedidos' };
const GAL_DIR = 'img/', GAL_EXT = '.jpg', GAL_PAD = 2, GAL_SEP = '-', GAL_ZERO = '0';
const GAL_IMG = (k, n) => GAL_DIR + k + GAL_SEP + String(n).padStart(GAL_PAD, GAL_ZERO) + GAL_EXT;
const GAL_ITEMS = {
  tattoo: [['Tribal blackwork', 1], ['Geométrico tribal', 2], ['Colibrí y flores', 3], ['Figura oscura', 4], ['Realismo B&G'], ['Línea fina'], ['Rosa y golondrina'], ['Lettering']].map(([t, n]) => ({ t, src: n ? GAL_IMG('tattoo', n) : '' })),
  drawing: [['Retrato a lápiz · Niño', 1], ['Retrato · Chica con mascota', 2], ['Ilustración clásica', 3], ['Retrato · Abuela', 4], ['Retrato · Pareja', 5], ['Retrato · Chica con samoyedo', 6], ['Retrato · Mujer', 7], ['Cine · Astronauta', 8]].map(([t, n]) => ({ t, src: GAL_IMG('drawing', n) })),
  merch: ['Tazas', 'Playeras', 'Termos', 'Obra de RM21', 'Pedidos entregados', 'Tazas personalizadas'].map((t) => ({ t, src: '' }))
};
const NEED_PICK = 'Elige una opción para continuar', NEED_SUBJ = 'Agrega al menos un sujeto para continuar';
const DATE_NOON = 'T12:00:00', DATE_FMT = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
const ASSETS = [
  ['Rosa', 'M50 18a16 16 0 1 1-.1 0M50 27a7 7 0 1 1-.1 0M50 50v40M50 66q-16-8-24 2q10 6 24-2M50 76q16-8 24 2q-10 6-24-2'],
  ['Golondrina', 'M8 46Q34 26 50 42Q64 24 92 34Q72 44 62 50L80 78L54 60L34 82L42 54Q24 56 8 46Z'],
  ['Mandala', 'M50 8a42 42 0 1 1-.1 0M50 24a26 26 0 1 1-.1 0M50 40a10 10 0 1 1-.1 0M50 8V24M50 76V92M8 50H24M76 50H92M20 20L32 32M68 68L80 80M80 20L68 32M32 68L20 80'],
  ['Letras', 'M10 64Q16 30 24 62Q30 40 36 62Q42 34 50 60Q54 44 60 62Q68 28 74 60Q80 46 90 58M14 74H86'],
  ['Retrato', 'M50 12a24 30 0 1 0 .1 0M38 40h7M55 40h7M50 46v10M42 64q8 6 16 0M26 92q4-16 24-18q20 2 24 18']
];
const KIND_SHAPE = 'shape', KIND_TEXT = 'text', KIND_FACE = 'face', FACE_ASSET = 4, TEXT_ASSET = 3, ELS_MAX = 3;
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
  ['Diamante', 'M30 18h40l18 22-38 46L12 40ZM12 40h76M38 18l-8 22 20 46 20-46-8-22']
]);
const DESIGN_KINDS = [['Formas', KIND_SHAPE, ASSETS[0][1], 'Calavera, rosa, serpiente…'], ['Texto', KIND_TEXT, ASSETS[TEXT_ASSET][1], 'Un nombre, una fecha o una frase'], ['Retrato', KIND_FACE, ASSETS[FACE_ASSET][1], 'Un rostro a partir de tu foto']];
const ELS_DROP = 'Quitar ', ELS_NONE = 'Por definir', ELS_JOIN = ' + ';
const ELS_TEXT_PH = 'Ej. «Mamá», una fecha o una frase', ELS_FACE_HINT = 'Lo dibujamos a partir de tu foto: súbela en el paso de Detalles.';
const KIND_IMG = 'img', IMG_NAME = 'Tu imagen', IMG_ACCEPT = 'image/*', EL_LAYOUT = [[[50, 50]], [[32, 32], [68, 68]], [[50, 26], [26, 72], [74, 72]]], EL_SC = 0.6, EL_SC_MULTI = 0.42, EL_SC_MIN = 0.2, EL_SC_MAX = 1.6, EL_SC_STEP = 0.1, EL_GEST_PREC = 100, EL_ROT = 15, EL_DEG = 360, EL_DUP_OFF = 12, EL_BOX = 100, EL_PREC = 10;
const CM_MIN = 3, CM_MAX = 40, BODY_LO = [500, 160], BODY_HI = [900, 280];
const NEED_PHOTO = 'Sube al menos una imagen para continuar', NEED_EL = 'Cada tatuaje necesita al menos un elemento';
const EL_TOOLS = { flip: 'Invertir', left: 'Girar a la izquierda (mantén para seguir)', right: 'Girar a la derecha (mantén para seguir)', rot: 'Giro', size: 'Tamaño', dup: 'Duplicar', up: 'Pasar adelante', lock: 'Bloquear', unlock: 'Bloqueado', prev: 'Elemento anterior', next: 'Elemento siguiente', of: ' de ' };
const TAT_THIN = 0.4, TAT_FORMS = [['Cuadrado', 1, 1], ['A lo largo', TAT_THIN, 1], ['A lo ancho', 1, TAT_THIN]], FORM_LAB = 'Forma', DEG_RAD = 180 / Math.PI, DIM_SEP = ' × ', DEG_SIGN = '°', WHEEL_ZOOM = 0.002, SWIPE_PX = 50, SWIPE_SKIP = 'input,.q-fonts,.q-tools,.q-car-d';
const STEP_OPTS = 3, ROT_HOLD_MS = 320, ROT_EVERY_MS = 40, ROT_HOLD_STEP = 3, ROT_SEL = '[data-rot]', CP_OPEN = '.q-cpw:has(.q-cplist)', CP_BTN = '.q-cpbtn', CP_LIST = '.q-cpw .q-cplist', CP_WRAP = '.q-cpw', CP_BLOCK = 'nearest', SMOOTH = 'smooth', REDUCED_MQ = '(prefers-reduced-motion: reduce)', ESC_KEY = 'Escape', KEEP_SEL = '.q-tats,.q-where .q-chips,.q-shapes,.q-car-d', KEEP_ON = ':scope>[data-on="true"],:scope>[aria-pressed="true"]', KEEP_AT = 'data-on-i', KEEP_SLACK = 2;
const TATS_MAX = 3, TAT_ONE = 'Tatuaje', TAT_LAB = 'Tatuaje ', TAT_ADD = 'Otro tatuaje', TAT_DROP = 'Quitar tatuaje ', TATS_LAB = 'Tus tatuajes';
const COUNT_ASK = '¿Cuántos elementos lleva este tatuaje?', COUNT_HINT = 'Los dejamos listos para que edites uno por uno', COUNT_LAB = 'Elementos', COUNT_OPTS = [1, 2, 3], SLOT_LAB = 'Elemento ', SLOT_ASK = '¿Qué es este elemento?';
const UP_ADD = 'Subir imagen', UP_MORE = 'Subir otra', ADD_PHOTO = 'Foto', ADD_PHOTO_D = 'Tu imagen o dibujo', EDIT_HINT = 'Arrastra un elemento para moverlo, o el recuadro para mover todo. Pellizca o gira con dos dedos para ajustar el elegido.', SUM_LAB = 'Tu selección';
const VIEW_3D = 'Ver en 3D', VIEW_FLAT = 'Ver plano', FLAT_SKIN = '#a39d95', FLAT_INK = '#151515', FLAT_FIT = 84, FLAT_MID = 50, TEXT_FIT = 160, TEXT_FS_MAX = 34;
const ZONE_DIMS = { Antebrazo: [9, 26], Brazo: [11, 30], Hombro: [16, 18], Pecho: [34, 22], Costillas: [18, 25], Abdomen: [30, 26], Espalda: [40, 45], 'Espalda baja': [36, 20], Cuello: [12, 10], Cabeza: [16, 18], Mano: [9, 10], Nuca: [12, 10], Muslo: [18, 40], Pantorrilla: [12, 35] }, ZONE_DEF = [20, 20];
const SEL_PH = 'Tu selección', CM_UNIT = ' cm', IMG_ICON = 'M4 6h16v12H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5a1.5 1.5 0 1 0 0.01 0';
const ZONES = [
  ['Antebrazo', 'farmR', 0, 0.5, 1, 1], ['Brazo', 'uarmR', 35, 0.45, 1, 1.05], ['Hombro', 'shR', 75, 92, 1.05, 1.1],
  ['Pecho', 'torso', 25, 110, 1.05, 1.15], ['Costillas', 'abdomen', 80, 172, 1.15, 1.25], ['Abdomen', 'abdomen', 0, 190, 1.1, 1.2],
  ['Espalda', 'torso', 180, 120, 1.05, 1.15], ['Nuca', 'neck', 180, 70, 1.05, 1.1], ['Muslo', 'legR', 20, 0.5, 1, 1.05], ['Pantorrilla', 'calfR', 180, 0.45, 1, 1.05]
];
const FAMILY = { head: ['Cabeza', 1.2, 1.3], hand: ['Mano', 1.15, 1.25], calf: ['Pantorrilla', 1, 1.05], leg: ['Muslo', 1, 1.05], farm: ['Antebrazo', 1, 1], uarm: ['Brazo', 1, 1.05], sh: ['Hombro', 1.05, 1.1], neck: ['Cuello', 1.1, 1.2] };
const SIL = (half) => half.concat(half.slice(1, -1).reverse().map((q) => [-q[0], q[1]]));
const SG = (n, A, B, r0, r1, dark) => [n, A, B, r0, r1, 0, 0, 0, 0, 's', dark ? 'dark' : ''];
const bodyParts = (armsUp, legsOpen) => {
  const out = [
    ['abdomen', 0, 0, 146, 236, 33, 37, 19, 21, 'c'], ['torso', 0, 0, 78, 152, 39, 34, 21, 19, 'c'],
    ['neck', 0, 0, 54, 84, 10, 11, 10, 11, 'c'], ['head', 0, 1, 8, 64, 20, 20, 23, 23, 'e'],
    ['shL', -45, 0, 72, 112, 14, 14, 14, 14, 'e'], ['shR', 45, 0, 72, 112, 14, 14, 14, 14, 'e']
  ];
  [-1, 1].forEach((sg) => {
    const S = sg < 0 ? 'L' : 'R';
    if (armsUp) out.push(SG('uarm' + S, [sg * 46, 92, 0], [sg * 116, 92, 0], 10.5, 8.5), SG('farm' + S, [sg * 116, 92, 1], [sg * 182, 92, 2], 8, 5.5), SG('hand' + S, [sg * 182, 92, 2], [sg * 202, 92, 3], 5.5, 4.5));
    else out.push(SG('uarm' + S, [sg * 50, 90, 0], [sg * 52, 162, 0], 10.5, 8.5), SG('farm' + S, [sg * 52, 162, 1], [sg * 54, 232, 2], 8, 5.5), SG('hand' + S, [sg * 54, 232, 2], [sg * 55, 256, 3], 5.5, 4.5));
    if (legsOpen) out.push(SG('leg' + S, [sg * 18, 230, 0], [sg * 32, 330, 0], 17.5, 12.5), SG('calf' + S, [sg * 32, 330, 1], [sg * 44, 412, 1], 11.5, 7));
    else out.push(SG('leg' + S, [sg * 17, 230, 0], [sg * 17, 330, 0], 17.5, 12.5), SG('calf' + S, [sg * 16, 330, 1], [sg * 16, 412, 1], 11.5, 7));
  });
  return out;
};
const BODIES = {};
const bodyModel = (armsUp, legsOpen) => { const k = (armsUp ? 1 : 0) + '' + (legsOpen ? 1 : 0); return BODIES[k] || (BODIES[k] = { upc: 2.45, max: 40, parts: bodyParts(armsUp, legsOpen) }); };
const MODELS = {
  body: bodyModel(false, false),
  mug: { upc: 10, max: 14, persp: true, parts: [SG('hdA', [50, 146, 0], [86, 160, 0], 7, 7), SG('hdB', [86, 160, 0], [86, 238, 0], 7, 7), SG('hdC', [86, 238, 0], [50, 254, 0], 7, 7), ['mug', 0, 0, 110, 280, 52, 52, 52, 52, 'c', '', null, 'open']] },
  tee: { upc: 3.2, max: 35, parts: [['tee', 0, 0, 85, 303, 56, 56, 16, 16, 'c', '', SIL([[0,98],[9,96],[15,91],[19,85],[50,94],[63,104],[86,138],[68,158],[56,144],[56,220],[58,300],[30,302.5],[0,303]])], ['collar', 0, 0, 85, 303, 56, 56, 16, 16, 'c', 'dark', SIL([[0,89.5],[12,88],[19,85],[15,91],[9,96],[0,98]])]] },
  tumbler: { upc: 11, max: 14, parts: [SG('straw', [10, 132, 0], [17, 84, 0], 4.2, 4.2, true), ['tum', 0, 0, 153.6, 330, 48, 40, 48, 40, 'c'], ['lid', 0, 0, 132, 154, 50, 49, 50, 49, 'c', 'dark'], ['hole', 10, 0, 132, 132, 6.5, 6.5, 6.5, 6.5, 'cap', 'ink']] }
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
  const f = segFrame(p), r = lerp(p[3], p[4], t), cp = Math.cos(rad(phi)), sp = Math.sin(rad(phi));
  const n = [cp * f.e1[0] + sp * f.e2[0], cp * f.e1[1] + sp * f.e2[1], cp * f.e1[2] + sp * f.e2[2]];
  const P = [lerp(f.A[0], f.B[0], t) + r * n[0], lerp(f.A[1], f.B[1], t) + r * n[1], lerp(f.A[2], f.B[2], t) + r * n[2]];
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
  const push = (p, pts, ctr, nrm) => {
    let n = nrm;
    if (!n) { n = v3.norm(v3.cross(v3.sub(pts[1], pts[0]), v3.sub(pts[pts.length - 1], pts[0]))); const c = pts.reduce((a, q) => v3.add(a, q), [0, 0, 0]).map((v) => v / pts.length); if (v3.dot(n, v3.sub(c, ctr)) < 0) n = v3.mul(n, -1); if (!isFinite(n[0])) return; }
    faces.push({ p, pts, n });
  };
  const N = mdl.upc > 5 ? 44 : 28;
  mdl.parts.forEach((p) => {
    const t = p[9];
    if (t === 's') {
      const f = segFrame(p), L = Math.hypot(...v3.sub(f.B, f.A)), ctr = v3.mul(v3.add(f.A, f.B), 0.5), rings = [];
      for (let k = -4; k <= 0; k++) { const a = k / 4 * Math.PI / 2; rings.push([v3.add(f.A, v3.mul(f.u, p[3] * Math.sin(a))), p[3] * Math.cos(a)]); }
      for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2; rings.push([v3.add(f.B, v3.mul(f.u, p[4] * Math.sin(a))), p[4] * Math.cos(a)]); }
      const M = 16, ring = (c, r) => { const out = []; for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2; out.push(v3.add(c, v3.add(v3.mul(f.e1, r * Math.cos(a)), v3.mul(f.e2, r * Math.sin(a))))); } return out; };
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
      const cx = p[1], cz = p[2], yc = (p[3] + p[4]) / 2, ry = (p[4] - p[3]) / 2, ax = p[5], bz = p[7], LAT = 10, LON = 20, ctr = [cx, yc, cz];
      const P = (i, j) => { const th = i / LAT * Math.PI, ph = j / LON * Math.PI * 2; return [cx + ax * Math.sin(th) * Math.sin(ph), yc - ry * Math.cos(th), cz + bz * Math.sin(th) * Math.cos(ph)]; };
      for (let i = 0; i < LAT; i++) for (let j = 0; j < LON; j++) { const q = i === 0 ? [P(i, j), P(i + 1, j + 1), P(i + 1, j)] : i === LAT - 1 ? [P(i, j), P(i, j + 1), P(i + 1, j)] : [P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)]; push(p, q, ctr); }
      return;
    }
    const ring = (y) => { const ab = dims(p, y), out = []; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; out.push([p[1] + ab[0] * Math.sin(a), y, p[2] + ab[1] * Math.cos(a)]); } return out; };
    const r0 = ring(p[3]), r1 = ring(p[4]), ctr = [p[1], (p[3] + p[4]) / 2, p[2]];
    for (let i = 0; i < N; i++) { const i2 = (i + 1) % N; push(p, [r0[i], r0[i2], r1[i2], r1[i]], ctr); }
    faces.push({ p, pts: r0.slice().reverse(), n: [0, -1, 0], top: true });
    faces.push({ p, pts: r1, n: [0, 1, 0] });
  });
  let y0 = 1e9, y1 = -1e9, rxz = 0;
  faces.forEach((f) => f.pts.forEach((q) => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); rxz = Math.max(rxz, Math.hypot(q[0], q[2])); }));
  const cy = (y0 + y1) / 2; let rb = 0;
  faces.forEach((f) => f.pts.forEach((q) => { rb = Math.max(rb, Math.hypot(q[0], q[1] - cy, q[2])); }));
  mdl._mesh = { faces, y0, y1, cy, rxz, rb };
  return mdl._mesh;
};
const surf = (mdl, dec) => {
  const p = mdl.parts.find((q) => q[0] === dec.part); if (!p) return null;
  if (p[9] === 's') { const f = segFrame(p), t = dec.t == null ? 0.5 : dec.t, r = lerp(p[3], p[4], t), cp = Math.cos(rad(dec.phi)), sp = Math.sin(rad(dec.phi)); const n = v3.norm(v3.add(v3.mul(f.e1, cp), v3.mul(f.e2, sp))); const P = v3.add(v3.add(f.A, v3.mul(v3.sub(f.B, f.A), t)), v3.mul(n, r)); const tv = f.u; return { P, n, tv, tu: v3.norm(v3.cross(tv, n)) }; }
  const y = dec.y == null ? (p[3] + p[4]) / 2 : dec.y, sp = Math.sin(rad(dec.phi)), cp = Math.cos(rad(dec.phi));
  if (p[11]) { const s = cp >= 0 ? 1 : -1, ab = dims(p, y); return { P: [p[1] + ab[0] * sp, y, p[2] + s * p[7]], n: [0, 0, s], tu: [s, 0, 0], tv: [0, 1, 0] }; }
  let ab = dims(p, y);
  const P = [p[1] + ab[0] * sp, y, p[2] + ab[1] * cp], n = v3.norm([sp / ab[0], 0, cp / ab[1]]);
  return { P, n, tu: v3.norm([cp * ab[0], 0, -sp * ab[1]]), tv: [0, 1, 0] };
};
const viewOf = (st, mesh) => { const c = Math.cos(rad(st.th)), s = Math.sin(rad(st.th)), c2 = Math.cos(rad(st.ph || 0)), s2 = Math.sin(rad(st.ph || 0)), cy = mesh.cy;
  const rot = (q) => { const x1 = q[0] * c + q[2] * s, z1 = -q[0] * s + q[2] * c, dy = q[1] - cy; return [x1, c2 * dy + s2 * z1, -s2 * dy + c2 * z1]; };
  const rotN = (n) => { const x1 = n[0] * c + n[2] * s, z1 = -n[0] * s + n[2] * c; return [x1, c2 * n[1] + s2 * z1, -s2 * n[1] + c2 * z1]; };
  const inv = (v) => { const dy = c2 * v[1] - s2 * v[2], z1 = s2 * v[1] + c2 * v[2]; return [v[0] * c - z1 * s, dy + cy, v[0] * s + z1 * c]; };
  return { rot, rotN, inv };
};
const toRgb = (hex) => { const h = (hex || '').trim().replace('#', ''); if (h.length === 3) return [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16)); if (h.length >= 6) return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); const m = (hex || '').match(/\d+/g); return m ? m.slice(0, 3).map(Number) : [200, 200, 200]; };
const LIGHT = v3.norm([-0.35, -0.55, 0.78]);
const decToParams = (p, P) => {
  if (p[9] === 's') { const f = segFrame(p), L = Math.hypot(...v3.sub(f.B, f.A)) || 1; let t = v3.dot(v3.sub(P, f.A), f.u) / L; t = Math.max(0.08, Math.min(0.92, t)); const r = v3.sub(P, v3.add(f.A, v3.mul(f.u, t * L))); return { part: p[0], t: Math.round(t * 100) / 100, phi: Math.round(Math.atan2(v3.dot(r, f.e2), v3.dot(r, f.e1)) * 180 / Math.PI) }; }
  const ab = dims(p, P[1]);
  if (p[11]) { const s = P[2] - p[2] >= 0 ? 1 : -1, sp = Math.max(-0.98, Math.min(0.98, (P[0] - p[1]) / ab[0])); let phi = Math.asin(sp) * 180 / Math.PI; if (s < 0) phi = 180 - phi; return { part: p[0], phi: Math.round(phi), y: Math.round(P[1]) }; }
  return { part: p[0], phi: Math.round(Math.atan2((P[0] - p[1]) / ab[0], (P[2] - p[2]) / ab[1]) * 180 / Math.PI), y: Math.round(P[1]) };
};
const DECAL_FACING = 0.06, PH_ART = 'M24 30H76V70H24Z M31 63L44 47L53 57L61 50L70 63 M62 41a4 4 0 1 0 0.1 0', PH_ALPHA = 0.45;
const PRINT_ART_SHARE = 0.58, PRINT_GAP = 4, PRINT_TOP = -8, PRINT_BOTTOM = 108, PRINT_LINE_MAX = 24, PRINT_EM = 0.8, PRINT_W = 104, ART_BOX = 100, ART_STROKE = 1.9;
const IMGS = new Map();
const imgOf = (u, onLoad) => {
  let im = IMGS.get(u);
  if (!im) { im = new Image(); im.onload = onLoad; im.src = u; IMGS.set(u, im); }
  return im.complete && im.naturalWidth ? im : null;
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
        it.arts.forEach((d, j) => { g.save(); g.translate(cell * j, (ART_BOX - cell) / 2); g.scale(1 / n, 1 / n); g.lineWidth = ART_STROKE * lu * n / it.s; g.stroke(new Path2D(d)); g.restore(); });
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
  const mdl = ctx3.mdl, st = ctx3.st, mesh = meshOf(mdl), V = viewOf(st, mesh);
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (!W || !H) return null;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const zm = st.zm || 1, k = Math.min(W / (2 * mesh.rxz + 40), H / (2 * mesh.rb + 30)) * zm;
  const sf = st.dec ? surf(mdl, st.dec) : null;
  let F = [0, 0, 0]; if (sf && zm > 1) { const pv = V.rot(sf.P); F = v3.mul(pv, 1 - 1 / zm); }
  const S = (v) => [W / 2 + (v[0] - F[0]) * k, H / 2 + (v[1] - F[1]) * k];
  const base = toRgb(ctx3.fill), dark = ctx3.fill.charAt(0) === '#' ? toRgb(darken(ctx3.fill)) : base.map((v) => v * 0.55);
  // shadow
  g.beginPath(); for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, q = S(V.rot([Math.sin(a) * mesh.rxz * 0.55, mesh.y1 + 4, Math.cos(a) * mesh.rxz * 0.55])); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.fillStyle = 'rgba(0,0,0,.22)'; g.fill();
  const items = [];
  mesh.faces.forEach((f) => { const nv = V.rotN(f.n); if (nv[2] <= 0.001) return; const vs = f.pts.map(V.rot); const z = vs.reduce((a, q) => a + q[2], 0) / vs.length; items.push({ f, vs, nv, z }); });
  let dinfo = null;
  const dFlat = !!sf && (() => { const dp = mdl.parts.find((q) => q[0] === st.dec.part); return !dp || !!dp[11]; })();
  if (sf && !(dFlat && V.rotN(sf.n)[2] <= DECAL_FACING)) { let zt = -1e9; items.forEach((it) => { if (it.f && it.f.p[0] === st.dec.part) { const zm2 = Math.max(...it.vs.map((q) => q[2])); if (zm2 > zt) zt = zm2; } }); if (zt < -1e8) zt = V.rot(sf.P)[2]; items.push({ decal: true, z: zt + 0.01 }); }
  items.sort((a, b) => a.z - b.z);
  const drawn = [];
  items.forEach((it) => {
    if (it.decal) {
      const half = st.cm * mdl.upc / 2, dp = mdl.parts.find((q) => q[0] === st.dec.part);
      const flat = !dp || dp[11], rr = dp ? (dp[9] === 's' ? lerp(dp[3], dp[4], st.dec.t == null ? 0.5 : st.dec.t) : (() => { const ab = dims(dp, st.dec.y == null ? (dp[3] + dp[4]) / 2 : st.dec.y); return (ab[0] + ab[1]) / 2; })()) : 1;
      const NS = flat ? 1 : 18, X0 = -12, X1 = 112;
      const aff = (P, tu, tv, n) => { const o = S(V.rot(v3.add(P, v3.mul(n, 0.3)))), pu = S(V.rot(v3.add(P, v3.mul(tu, half)))), pv = S(V.rot(v3.add(P, v3.mul(tv, half)))); return { o, pu, pv, a: (pu[0] - o[0]) / 50, b: (pu[1] - o[1]) / 50, c: (pv[0] - o[0]) / 50, d: (pv[1] - o[1]) / 50 }; };
      const C = aff(sf.P, sf.tu, sf.tv, sf.n), lay = printLayout(g, ctx3);
      for (let j = 0; j < NS; j++) {
        const x0 = flat ? X0 : X0 + (X1 - X0) * j / NS, x1 = flat ? X1 : X0 + (X1 - X0) * (j + 1) / NS, xc = (x0 + x1) / 2;
        let A = C, cx = 50;
        if (!flat) {
          const du = (xc - 50) * half / 50, dphi = du / Math.max(1, rr) * 180 / Math.PI;
          const s2 = surf(mdl, Object.assign({}, st.dec, { phi: st.dec.phi + dphi })); if (!s2) continue;
          if (V.rotN(s2.n)[2] <= 0.02) continue;
          A = aff(s2.P, s2.tu, s2.tv, s2.n); cx = xc;
        }
        g.save(); g.setTransform(dpr * A.a, dpr * A.b, dpr * A.c, dpr * A.d, dpr * (A.o[0] - cx * A.a - 50 * A.c), dpr * (A.o[1] - cx * A.b - 50 * A.d));
        if (!flat) { g.beginPath(); g.rect(x0 - 0.7, -20, x1 - x0 + 1.4, 140); g.clip(); }
        const lu = 1 / Math.max(0.05, Math.hypot(A.c, A.d));
        g.beginPath(); g.arc(50, 50, 58, 0, Math.PI * 2); g.fillStyle = ctx3.ac + '14'; g.fill(); g.setLineDash([5 * lu, 4 * lu]); g.lineWidth = 1.1 * lu; g.strokeStyle = ctx3.ac; g.globalAlpha = 0.7; g.stroke(); g.globalAlpha = 1; g.setLineDash([]);
        printDecal(g, ctx3, lu, lay);
        g.restore();
      }
      const o = C.o, pu = C.pu, pv = C.pv;
      const r = Math.max(Math.hypot(pu[0] - o[0], pu[1] - o[1]), Math.hypot(pv[0] - o[0], pv[1] - o[1]));
      dinfo = { o, r: r * 1.15, lay, A: C };
      return;
    }
    const f = it.f, p = f.p, col = p[10] === 'ink' ? [17, 17, 17] : (p[10] === 'dark' || (f.top && p[12] === 'open')) ? dark : base;
    const L = Math.max(0, v3.dot(it.nv, LIGHT)), sh = 0.58 + 0.5 * L, spec = Math.pow(L, 14) * 45;
    const rgb = col.map((v) => Math.min(255, Math.round(v * sh + spec)));
    const sp = it.vs.map(S);
    g.beginPath(); sp.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath();
    const cs = 'rgb(' + rgb.join(',') + ')'; g.fillStyle = cs; g.strokeStyle = cs; g.lineWidth = 0.6; g.fill(); g.stroke();
    drawn.push({ sp, it });
  });
  let knob = null;
  if (dinfo) {
    const hs = st.cm * mdl.upc / 2 * k, x = dinfo.o[0] + dinfo.r + 8, y0 = dinfo.o[1] - hs, y1 = dinfo.o[1] + hs;
    g.strokeStyle = ctx3.ac; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.moveTo(x - 4, y0); g.lineTo(x + 4, y0); g.stroke();
    g.font = '700 12px ' + ctx3.font; g.lineWidth = 3; g.strokeStyle = ctx3.bg; g.strokeText(st.cm + ' cm', x + 8, dinfo.o[1] + 4); g.fillStyle = ctx3.ac; g.fillText(st.cm + ' cm', x + 8, dinfo.o[1] + 4);
    g.beginPath(); g.arc(x, y1, 7, 0, Math.PI * 2); g.fillStyle = ctx3.ac; g.fill(); g.lineWidth = 2; g.strokeStyle = ctx3.bg; g.stroke();
    knob = [x, y1];
  }
  return { drawn, dinfo, knob, k, F, W, H, V };
};
const m3pick = (info, mdl, sx, sy) => {
  if (!info) return null;
  for (let i = info.drawn.length - 1; i >= 0; i--) {
    const d = info.drawn[i], sp = d.sp; let c = false;
    for (let a = 0, b = sp.length - 1; a < sp.length; b = a++) { if (((sp[a][1] > sy) !== (sp[b][1] > sy)) && (sx < (sp[b][0] - sp[a][0]) * (sy - sp[a][1]) / (sp[b][1] - sp[a][1]) + sp[a][0])) c = !c; }
    if (!c) continue;
    const p = d.it.f.p; if (p[10] === 'dark' || p[10] === 'ink' || p[9] === 'cap' || /^hd|straw/.test(p[0])) return null;
    const vx = (sx - info.W / 2) / info.k + info.F[0], vy = (sy - info.H / 2) / info.k + info.F[1], n = d.it.nv, q = d.it.vs[0];
    const vz = q[2] - (n[0] * (vx - q[0]) + n[1] * (vy - q[1])) / (Math.abs(n[2]) < 1e-3 ? 1e-3 : n[2]);
    return decToParams(p, info.V.inv([vx, vy, vz]));
  }
  return null;
};
const M3DEF = { body: { th: 20, dec: { part: 'farmR', phi: 0, t: 0.5 }, cm: 12, au: true, lo: true }, mug: { th: -35, dec: { part: 'mug', phi: 35, y: 195 }, cm: 8 }, tee: { th: 0, dec: { part: 'tee', phi: 0, y: 175 }, cm: 22 }, tumbler: { th: 0, dec: { part: 'tum', phi: 0, y: 236 }, cm: 8 } };
const COUPONS = {
  tattoo: [['DICIEMBRE', 15, 'Vigente hasta el 31 de diciembre'], ['PRIMERTATTOO', 10, 'Tu primer tatuaje en el estudio'], ['FLASH', 20, 'Solo diseños del catálogo flash']],
  drawing: [['RETRATO10', 10, 'Vigente hasta el 15 de enero'], ['DUO', 12, 'Retratos de dos personas o más']],
  merch: [['MAYOREO', 8, 'Pedidos desde 21 piezas'], ['DICIEMBRE', 10, 'Vigente hasta el 31 de diciembre']]
};
const rad = (d) => d * Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const dims = (p, y) => {
  let t = p[4] === p[3] ? 0 : (y - p[3]) / (p[4] - p[3]); t = Math.max(0, Math.min(1, t));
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
  const ps = mdl.parts.filter((p) => p[10] !== 'dark' && p[10] !== 'ink' && p[9] !== 'cap' && !/^hd/.test(p[0])).map((p, i) => ({ p, i, Z: partZ(p, th) })).sort((a, b) => b.Z - a.Z || b.i - a.i);
  for (const o of ps) {
    const p = o.p;
    if (isSeg(p)) {
      const a = rotP(p[1], th), b = rotP(p[2], th), dx = b.X - a.X, dy = b.Y - a.Y, L2 = dx * dx + dy * dy || 1;
      let t = ((px - a.X) * dx + (py - a.Y) * dy) / L2; t = Math.max(0, Math.min(1, t));
      const r = lerp(p[3], p[4], t); if (Math.hypot(a.X + dx * t - px, a.Y + dy * t - py) > r) continue;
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
  const fam = dec.part.replace(/[LR]$/, '');
  if (fam === 'torso' || fam === 'abdomen') {
    const a = Math.abs(((dec.phi + 540) % 360) - 180);
    if (a < 55) return fam === 'torso' ? ['Pecho', 1.05, 1.15] : ['Abdomen', 1.1, 1.2];
    if (a < 130) return ['Costillas', 1.15, 1.25];
    return fam === 'torso' ? ['Espalda', 1.05, 1.15] : ['Espalda baja', 1.05, 1.15];
  }
  return FAMILY[fam] || ['Otra zona', 1.1, 1.2];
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
  ['drawingQuote', 1, 'Cotizador de dibujo', 'Formato, personas y mascotas, escena con fondo y objetos, técnica; cupón activo y código promocional', 'use'],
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
const SCENES = [['Sin fondo', 1, 1, 'M20 20H80V80H20Z M20 80L80 20'],
  ['Playa', 1.25, 1.35, 'M38 30a12 12 0 1 0 24 0a12 12 0 1 0 -24 0 M12 62Q24 52 36 62T60 62T84 62 M12 80Q24 70 36 80T60 80T84 80'],
  ['Campo', 1.2, 1.3, 'M10 72Q30 52 50 66T90 60 M10 86H90 M30 58V38 M20 46L30 30L40 46Z'],
  ['Ciudad', 1.35, 1.5, 'M14 86V46H34V86 M34 86V22H58V86 M58 86V54H86V86 M8 86H92'],
  ['Montaña', 1.25, 1.35, 'M8 82L38 28L54 54L66 38L92 82Z'],
  ['Interior', 1.15, 1.25, 'M18 18H82V82H18Z M50 18V82 M18 50H82'],
  ['Otro', 1.3, 1.5, 'M50 12L60 40L90 40L66 58L75 88L50 70L25 88L34 58L10 40L40 40Z']];
const TIME_NOON = 1, BLUR_STD = 2.4, TINT_CLOUD = ['', 1, 1, '', '#8d939c', 0.22], NO_FACTOR = ['', 1, 1];
const SCENE_TIMES = [['Amanecer', 1.08, 1.12, 'M10 72H90 M30 72a20 20 0 0 1 40 0 M50 18V40 M41 27L50 18L59 27', '#f3a76b', 0.2],
  ['Mediodía', 1, 1, 'M36 50a14 14 0 1 0 28 0a14 14 0 1 0 -28 0 M50 12V24 M50 76V88 M12 50H24 M76 50H88 M23 23L31 31 M69 69L77 77 M77 23L69 31 M31 69L23 77', TINT_NONE, 0],
  ['Atardecer', 1.08, 1.12, 'M10 72H90 M30 72a20 20 0 0 1 40 0 M50 18V40 M41 31L50 40L59 31', '#e0703f', 0.26],
  ['Noche', 1.12, 1.18, 'M60 14A36 36 0 1 0 86 62A28 28 0 1 1 60 14Z', '#1d2550', 0.42]];
const SCENE_WEATHER = [['Soleado', 1, 1, 'M34 50a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M50 12V24 M50 76V88 M12 50H24 M76 50H88'],
  ['Nublado', 1.03, 1.05, 'M28 72H72a14 14 0 0 0 0 -28a20 20 0 0 0 -38 -6a16 16 0 0 0 -6 34Z'],
  ['Lluvioso', 1.12, 1.18, 'M28 58H72a14 14 0 0 0 0 -28a20 20 0 0 0 -38 -6a16 16 0 0 0 -6 34Z M36 70L32 84 M52 70L48 84 M68 70L64 84'],
  ['Frío', 1.03, 1.05, 'M44 20a6 6 0 0 1 12 0V60a14 14 0 1 1 -12 0Z M50 44V72 M70 30H84 M70 44H80'],
  ['Nevando', 1.12, 1.18, 'M50 12V88 M17 31L83 69 M83 31L17 69 M42 20L50 28L58 20 M42 80L50 72L58 80'],
  ['Caluroso', 1, 1.02, 'M44 20a6 6 0 0 1 12 0V60a14 14 0 1 1 -12 0Z M50 28V72 M70 22Q76 30 70 38T70 54 M82 22Q88 30 82 38T82 54']];
const SCENE_FX = [['Nítido', 1.1, 1.15, 'M20 20H80V80H20Z M32 68L46 46L56 58L64 48L76 68Z'],
  ['Difuminado', 1, 1, 'M22 30H78 M14 44H86 M18 58H82 M28 72H72'],
  ['Luces bokeh', 1.05, 1.1, 'M18 40a12 12 0 1 0 24 0a12 12 0 1 0 -24 0 M54 32a15 15 0 1 0 30 0a15 15 0 1 0 -30 0 M40 70a12 12 0 1 0 24 0a12 12 0 1 0 -24 0']];
const FX_BLUR = 1, FX_BOKEH = 2, WX_RAIN = 2, WX_SNOW = 4, WX_CLOUD = 1;
const SCENE_SKIP_HI = 1.35, OB_LO_STEP = 0.12, OB_HI_STEP = 0.15, NO_PICK = -1;
const SKIP_T = 'Saltar por ahora', SKIP_ON_T = 'Lo definimos después', SKIP_TXT = 'Por definir con tus fotos';
const SKIP_HINT = '¿Aún no lo tienes claro, o es una foto física o una mezcla de varias? Toca «Saltar por ahora», junto a Siguiente, y súbelas en el siguiente paso; el rango será más amplio. Si quieres más precisión, elige lo que visualizas.';
const OBJS = [['Vehículo', 'RZR, moto o auto', 'M8 80L20 63L62 60L80 66L93 68L95 81Z M24 63L34 40L64 40L71 60L66 60L61 44L37 44L29 63Z M14 85a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z M64 85a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z', '#d2552f', 0.5],
  ['Vegetación', '', 'M46 100L46 62L54 62L54 100Z M50 8Q76 12 80 38Q92 60 66 68L34 68Q8 60 20 38Q24 12 50 8Z', '#3f8f4a', 0.58],
  ['Personas', '', 'M38 20a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z M28 100L28 58Q28 38 50 38Q72 38 72 58L72 100Z', '#5b6b8a', 0.42],
  ['Casa', '', 'M16 100L16 56L50 28L84 56L84 100L58 100L58 76L42 76L42 100Z', '#c98a5b', 0.5],
  ['Otro', 'Lo que imagines', 'M50 8Q56 44 92 50Q56 56 50 92Q44 56 8 50Q44 44 50 8Z', '#8a6fd1', 0.42]];
const PRODS = [
  ['Taza', 'mug', [96, 88, 88, 108]],
  ['Playera', 'tee', [112, 92, 76, 84]],
  ['Termo', 'tumbler', [122, 96, 56, 100]]
];
const PCOLS = [['Blanco', '#f6f5f1'], ['Negro', '#1d1d1d'], ['Arena', '#d9ccb4'], ['Gris', '#8f9195'], ['Termocromático', '#2a2833', 'linear-gradient(135deg,#1d1b24 45%,#e0457b 50%,#f2c14e)'], ['Fluorescente', '#d4ff3a', 'radial-gradient(circle,#efff8a,#b6ff00)']];
class Component extends DCLogic {
  componentDidMount() { this.watch(); }
  componentDidUpdate() { this.watch(); }
  componentWillUnmount() { if (this.io) this.io.disconnect(); if (this.ro) this.ro.disconnect(); if (this.rvT) clearInterval(this.rvT); if (this.m3ro) this.m3ro.disconnect(); }
  m3down(ev, cv) {
    try {
      const key = cv.getAttribute('data-m'), ctx = this._m3 && this._m3[key];
      if (!ctx || ev.isPrimary === false || this._pinch) return;
      ev.preventDefault();
      const rc = () => cv.getBoundingClientRect();
      const loc = (e) => { const r = rc(); return [e.clientX - r.left, e.clientY - r.top]; };
      const p0 = loc(ev), m0 = Object.assign({}, ctx.st), info = this._m3i && this._m3i[key];
      let mode = 'rot';
      const hit = ctx.move ? printHit(info && info.dinfo, p0[0], p0[1]) : null, grab = hit && hit.it ? [hit.it.x - hit.x, hit.it.y - hit.y] : null;
      if (info && info.knob && Math.hypot(p0[0] - info.knob[0], p0[1] - info.knob[1]) < 14) mode = 'rz';
      else if (grab) mode = 'it';
      else if (info && info.dinfo && Math.hypot(p0[0] - info.dinfo.o[0], p0[1] - info.dinfo.o[1]) < Math.max(14, info.dinfo.r)) mode = 'mv';
      if (cv.setPointerCapture) cv.setPointerCapture(ev.pointerId);
      document.documentElement.classList.add('m3drag'); try { window.getSelection().removeAllRanges(); } catch (e) { }
      let raf = 0, last = null, moved = false;
      const commit = (nx) => { const S = this.state || {}, all = S.m3 || {}, cur = (this._m3[key] || ctx).st; this.setState({ m3: Object.assign({}, all, { [ctx.sk]: Object.assign({}, cur, nx) }) }); };
      const apply = () => {
        raf = 0; if (!last || this._pinch) return;
        const dx = last[0] - p0[0], dy = last[1] - p0[1];
        if (mode === 'rot') commit({ th: Math.round(m0.th + dx * 0.7), ph: Math.max(-70, Math.min(70, Math.round((m0.ph || 0) + dy * 0.5))) });
        else if (mode === 'rz') { const k = (this._m3i[key] || info).k || 1; commit({ cm: Math.max(3, Math.min(ctx.mdl.max, Math.round(m0.cm + dy / k * 2 / ctx.mdl.upc))) }); }
        else if (mode === 'it') { const q = printHit(info.dinfo, last[0], last[1]), c = this._m3[key] || ctx; if (q) c.move(hit.it.k, q.x + grab[0], q.y + grab[1]); }
        else { const c = this._m3[key] || ctx, h = m3pick(this._m3i[key], c.mdl, last[0], last[1]); if (h) commit({ dec: h }); }
      };
      const mv = (e) => { if (e.isPrimary === false) return; last = loc(e); if (Math.hypot(last[0] - p0[0], last[1] - p0[1]) > 4) moved = true; if (moved && !raf) raf = requestAnimationFrame(apply); };
      const up = () => {
        document.documentElement.classList.remove('m3drag');
        if (!moved && mode === 'rot' && !this._pinch) { const c = this._m3[key] || ctx; if (!c.st.dec) { const h = m3pick(this._m3i && this._m3i[key], c.mdl, p0[0], p0[1]); if (h) commit({ dec: h }); } }
        cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up);
      };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    } catch (e) { }
  }
  m3paint() {
    try {
      const root = document.querySelector('.rm'); if (!root) return;
      const cs = getComputedStyle(root), gv = (n) => cs.getPropertyValue(n).trim();
      this._m3i = this._m3i || {};
      document.querySelectorAll('.m3c').forEach((cv) => {
        const key = cv.getAttribute('data-m'), c = this._m3 && this._m3[key]; if (!c) return;
        const fill = c.fill.indexOf('var(') === 0 ? gv(c.fill.slice(4, -1)) : c.fill, ink = c.ink.indexOf('var(') === 0 ? gv(c.ink.slice(4, -1)) : c.ink;
        const acc = gv('--ac'); const ac = /^#[0-9a-f]{6}$/i.test(acc) ? acc : '#c9a84c';
        this._m3i[key] = m3draw(cv, { mdl: c.mdl, st: c.st, art: c.art, texts: c.texts, ap: c.ap, img: c.img ? imgOf(c.img, () => this.m3paint()) : null, fill: fill || '#cccccc', ink: ink || '#111', ac, bg: gv('--bg') || '#000', font: gv('--fb') || 'sans-serif' });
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
      if (!this._rfn) {
        const rotOf = (e) => { const b = e.target.closest && e.target.closest(ROT_SEL); return b && this._qT ? [Number(b.getAttribute('data-j')), Number(b.getAttribute('data-rot'))] : null; };
        const stop = () => { clearTimeout(this._rto); clearInterval(this._rti); this._rto = this._rti = 0; };
        this._rfn = (e) => {
          const r = rotOf(e); if (!r || e.button) return; e.preventDefault(); stop();
          this._qT.rotEl(r[0], r[1] * EL_ROT);
          this._rto = setTimeout(() => { this._rti = setInterval(() => this._qT.rotEl(r[0], r[1] * ROT_HOLD_STEP), ROT_EVERY_MS); }, ROT_HOLD_MS);
        };
        document.addEventListener('pointerdown', this._rfn);
        ['pointerup', 'pointercancel', 'blur'].forEach((n) => (n === 'blur' ? window : document).addEventListener(n, stop));
        document.addEventListener('click', (e) => { const r = rotOf(e); if (r && e.detail === 0) this._qT.rotEl(r[0], r[1] * EL_ROT); });
      }
      if (!this._cfn) {
        const shut = (w, focus) => { const b = w.querySelector(CP_BTN); if (!b) return; b.click(); if (focus) b.focus(); };
        this._cfn = (e) => document.querySelectorAll(CP_OPEN).forEach((w) => { if (!w.contains(e.target)) shut(w, false); });
        document.addEventListener('pointerdown', this._cfn);
        document.addEventListener('keydown', (e) => { if (e.key === ESC_KEY) document.querySelectorAll(CP_OPEN).forEach((w) => shut(w, true)); });
      }
      const cpl = document.querySelector(CP_LIST);
      if (cpl && cpl !== this._cpl) cpl.scrollIntoView({ block: CP_BLOCK, behavior: matchMedia(REDUCED_MQ).matches ? JUMP_BEHAVIOR : SMOOTH });
      if (!cpl && this._cpw && this._cpw.isConnected && (!document.activeElement || document.activeElement === document.body)) { const b = this._cpw.querySelector(CP_BTN); if (b) b.focus({ preventScroll: true }); }
      this._cpl = cpl;
      this._cpw = cpl ? cpl.closest(CP_WRAP) : null;
      document.querySelectorAll('input.q-slider').forEach((r) => { if (r.value !== r.getAttribute('value')) r.value = r.getAttribute('value'); });
      if (!this._mfn) { this._mfn = () => { if (this._mraf) return; this._mraf = requestAnimationFrame(() => { this._mraf = 0; this.morphPaint(); }); }; window.addEventListener('scroll', this._mfn, { capture: true, passive: true }); window.addEventListener('resize', this._mfn); }
      this.morphPaint();
      const tool = document.querySelector('.tool');
      if (tool && !this.ro && typeof ResizeObserver !== 'undefined') {
        const setH = () => { document.documentElement.style.setProperty('--toolh', Math.ceil(tool.getBoundingClientRect().height) + 'px'); };
        this.ro = new ResizeObserver(setH); this.ro.observe(tool); setH();
      }
      document.querySelectorAll('.m3c:not([data-dr])').forEach((el) => {
        el.setAttribute('data-dr', ''); el.addEventListener('pointerdown', (ev) => this.m3down(ev, el));
        const zoomBy = (f) => { const key = el.getAttribute('data-m'), ctx = this._m3 && this._m3[key]; if (!ctx) return; const S = this.state || {}, all = S.m3 || {}; const zm = Math.max(1, Math.min(4, (ctx.st.zm || 1) * f)); this.setState({ m3: Object.assign({}, all, { [ctx.sk]: Object.assign({}, ctx.st, { zm: Math.round(zm * 100) / 100 }) }) }); };
        el.addEventListener('wheel', (e) => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
        let d0 = 0;
        el.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { this._pinch = true; d0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true });
        el.addEventListener('touchmove', (e) => { if (e.touches.length === 2 && d0) { e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (Math.abs(d / d0 - 1) > 0.04) { zoomBy(d / d0); d0 = d; } } }, { passive: false });
        el.addEventListener('touchend', (e) => { if (e.touches.length < 2) { d0 = 0; setTimeout(() => { this._pinch = false; }, 80); } });
      });
      this.m3paint();
      if (!this.m3ro && typeof ResizeObserver !== 'undefined') { this.m3ro = new ResizeObserver(() => this.m3paint()); }
      document.querySelectorAll('.m3c:not([data-ro])').forEach((el) => { el.setAttribute('data-ro', ''); if (this.m3ro) this.m3ro.observe(el); });
      if (!this.rvT) {
        this.rvT = setInterval(() => {
          const el = document.querySelector('.rvtrack'); if (!el || el.matches(':hover')) return;
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' }); else el.scrollBy({ left: el.clientWidth * 0.9, behavior: 'smooth' });
        }, 4500);
      }
      document.querySelectorAll('.q-flat-svg:not([data-dr])').forEach((sv) => {
        sv.setAttribute('data-dr', '');
        const pts = new Map(); let drag = null, gest = null, gs = null;
        const at = (ev) => { const r = sv.querySelector('[data-box]').getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * EL_BOX, (ev.clientY - r.top) / r.height * EL_BOX]; };
        const pair = () => { const a = [...pts.values()]; return [Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), Math.atan2(a[1][1] - a[0][1], a[1][0] - a[0][0]) * DEG_RAD]; };
        const pick = () => { const q = this._qT, j = q ? q.curEl() : null, e = j == null ? null : q.elAt(j); return e && e.k && !e.lk ? { j, sc: e.sc, r: e.r } : null; };
        sv.addEventListener('pointerdown', (e) => {
          const q = this._qT; if (!q || e.button || !sv.querySelector('[data-box]')) return;
          e.preventDefault(); if (sv.setPointerCapture) sv.setPointerCapture(e.pointerId);
          pts.set(e.pointerId, [e.clientX, e.clientY]);
          if (pts.size === 2) { drag = null; const p = pick(), g = pair(); gest = p ? Object.assign(p, { d: g[0], a: g[1] }) : null; return; }
          if (pts.size > 2) return;
          const g = e.target.closest('[data-el]'), p0 = at(e);
          if (g) { const j = Number(g.getAttribute('data-el')), el = q.elAt(j); if (!el || el.lk) return; drag = { j, off: [el.x - p0[0], el.y - p0[1]] }; q.moveEl(j, el.x, el.y); return; }
          drag = { p0, base: q.groupAt() };
        });
        sv.addEventListener('pointermove', (e) => {
          if (!pts.has(e.pointerId)) return;
          pts.set(e.pointerId, [e.clientX, e.clientY]);
          const q = this._qT;
          if (gest && pts.size === 2) { const g = pair(); q.gestEl(gest.j, gest.sc * g[0] / gest.d, gest.r + g[1] - gest.a); return; }
          if (!drag) return;
          const p = at(e);
          if (drag.base) q.moveAll(drag.base, p[0] - drag.p0[0], p[1] - drag.p0[1]); else q.moveEl(drag.j, p[0] + drag.off[0], p[1] + drag.off[1]);
        });
        const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) gest = null; if (!pts.size) drag = null; };
        sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
        sv.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; const p = pick(); if (!p) return; e.preventDefault(); this._qT.gestEl(p.j, p.sc * Math.exp(-e.deltaY * WHEEL_ZOOM), p.r); }, { passive: false });
        sv.addEventListener('gesturestart', (e) => { e.preventDefault(); gs = pts.size ? null : pick(); });
        sv.addEventListener('gesturechange', (e) => { e.preventDefault(); if (gs && !pts.size) this._qT.gestEl(gs.j, gs.sc * e.scale, gs.r + e.rotation); });
        sv.addEventListener('gestureend', (e) => { e.preventDefault(); gs = null; });
      });
      document.querySelectorAll('.q-car:not([data-sw])').forEach((el) => {
        el.setAttribute('data-sw', '');
        let x0 = null;
        el.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'touch' && !e.target.closest(SWIPE_SKIP) ? e.clientX : null; });
        el.addEventListener('pointerup', (e) => { if (x0 == null || !this._qT) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) >= SWIPE_PX) (dx < 0 ? this._qT.car.next : this._qT.car.prev)(); });
        el.addEventListener('pointercancel', () => { x0 = null; });
      });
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
      document.querySelectorAll('.hrow:not([data-hs]),.q-opts:not([data-hs]),.q-cplist:not([data-hs]),.q-slotgrid:not([data-hs]),.q-chips:not([data-hs]),.q-tats:not([data-hs]),.q-shapes:not([data-hs]),.q-car-d:not([data-hs])').forEach((el) => {
        el.setAttribute('data-hs', '');
        let x0 = 0, s0 = 0, drag = false, down = false;
        el.addEventListener('wheel', (e) => {
          if (el.scrollWidth <= el.clientWidth + 2 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
          const max = el.scrollWidth - el.clientWidth;
          if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
          e.preventDefault(); el.scrollLeft += e.deltaY;
        }, { passive: false });
        el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || el.scrollWidth <= el.clientWidth + 2) return; down = true; drag = false; x0 = e.clientX; s0 = el.scrollLeft; });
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
    const paths = seq.filter((id) => pathDefs[id] && s[id].show).map((id) => ({ t: pathDefs[id][0], d: pathDefs[id][1], href: SEC_HASH + id }));
    const navLinks = seq.filter((id) => NAVL[id] && s[id].show).map((id) => ({ t: NAVL[id], href: SEC_HASH + id }));
    const qc = S.qc || {};
    const money = (n) => '$' + Math.round(n).toLocaleString('es-MX');
    const qz = S.qz || {};
    const r100 = (n) => Math.round(n / 50) * 50;
    const m3s = S.m3 || {};
    const m3st = (mk) => { const v = m3s[mk] || M3DEF[mk]; return Object.assign({}, M3DEF[mk], v); };
    this._m3 = this._m3 || {};
    const m3view = (K, mk, art, fill, ink, pr) => {
      const st = m3st(mk), mdl = mk === 'body' ? bodyModel(!!st.au, !!st.lo) : MODELS[mk], dec = st.dec;
      const set = (nx) => this.setState({ m3: Object.assign({}, m3s, { [mk]: Object.assign({}, st, nx) }) });
      this._m3[K] = Object.assign({ mdl, st, sk: mk, art, fill, ink, texts: [], img: '', ap: null, move: null }, pr);
      let vis = false;
      if (dec) { const sf = surf(mdl, dec); if (sf) { const V = viewOf(st, meshOf(mdl)); vis = V.rotN(sf.n)[2] > DECAL_FACING; } }
      const def = { th: M3DEF[mk].th, ph: 0, zm: 1 };
      return { mdl, st, set, cm: st.cm, show: vis, hidden: !!dec && !vis, empty: !dec,
        reset: () => set(def), clear: () => set(Object.assign({ dec: null }, def)) };
    };
    const zoneDec = (zn, mdl) => {
      const bp = mdl.parts.find((p) => p[0] === zn[1]);
      if (bp && isSeg(bp)) { const n = segAt(bp, zn[3], zn[2], 0).n, ok = Math.hypot(n[0], n[2]) > 0.3; return { dec: { part: zn[1], phi: zn[2], t: zn[3] }, th: ok ? Math.round(Math.atan2(-n[0], n[2]) * 180 / Math.PI) : 0 }; }
      return { dec: { part: zn[1], phi: zn[2], y: zn[3] }, th: -zn[2] };
    };
    const mkQuote = (key) => {
      const d = QUOTES[key], z = qz[key] || { st: 0, sel: [] }, on = !!qc[key];
      const nPick = d.steps.length;
      const set = (nz) => this.setState({ qz: Object.assign({}, qz, { [key]: Object.assign({}, z, nz) }) });
      const pickOf = (cur, field) => (c, i) => ({ t: c[0], i: c[3], on: cur === i ? 'true' : 'false', pick: () => set({ [field]: cur === i ? null : i, skip: false }) });
      const sel = d.steps.map((st, i) => z.sel[i] == null ? -1 : z.sel[i]);
      const hasEdit = d.steps.some((x) => x[1] === STEP_EDIT), src = sel[STEP_SRC], noEdit = hasEdit && src === SRC_IDEA;
      const mt = m3st('body'), cm = mt.cm, zinfo = zoneOf(mt.dec), live = { dec: mt.dec, cm: mt.cm, th: mt.th };
      const tatsRaw = z.tats && z.tats.length ? z.tats : [{ els: [] }], at = Math.max(0, Math.min(z.at || 0, tatsRaw.length - 1));
      const tats = tatsRaw.map((t, i) => i === at ? Object.assign({}, t, live) : t), filled = (a) => (a || []).filter((e) => e.k);
      const allEls = tats[at].els || [], els = noEdit ? [] : allEls, mainEls = filled(els), ae = Math.max(0, Math.min(z.ae || 0, els.length - 1));
      const sj = z.subj || [0, 0, 0], sjN = sj[0] + sj[1] + sj[2];
      const scn = z.scn == null ? NO_PICK : z.scn, ob = z.ob || OBJS.map(() => false), obN = ob.filter(Boolean).length;
      const tm = z.tm == null ? NO_PICK : z.tm, wx = z.wx == null ? NO_PICK : z.wx, fx = z.fx == null ? NO_PICK : z.fx, skip = !!z.skip;
      const kindName = (k) => k === KIND_IMG ? IMG_NAME : DESIGN_KINDS.find((x) => x[1] === k)[0], kindIcon = (k) => k === KIND_IMG ? IMG_ICON : DESIGN_KINDS.find((x) => x[1] === k)[2];
      const elTxt = (e) => e.k === KIND_SHAPE ? SHAPES[e.s][0] : e.k === KIND_TEXT && e.t.trim() ? quoted(e.t.trim(), e.f) : kindName(e.k);
      const tatEls = (t) => filled(t.els).map(elTxt).join(ELS_JOIN) || ELS_NONE, dsg = tatEls(tats[at]);
      const tn = (i) => tats.length > 1 ? TAT_LAB + (i + 1) : TAT_ONE, sizeOf = (t) => { const fm = TAT_FORMS[t.fm || 0]; return [Math.max(CM_MIN, Math.round(t.cm * fm[1])), Math.max(CM_MIN, Math.round(t.cm * fm[2]))]; }, sizeTxt = (t) => sizeOf(t).join(DIM_SEP) + CM_UNIT, tatWhere = (t) => zoneOf(t.dec)[0] + MID_DOT + sizeTxt(t);
      const tatTxt = (t) => tatWhere(t) + (noEdit ? '' : MID_DOT + tatEls(t));
      const setEls = (a, nx) => set(Object.assign({ tats: tatsRaw.map((t, i) => i === at ? Object.assign({}, t, { els: a }) : t) }, nx)), editEl = (j, nx) => setEls(allEls.map((x, k) => k === j ? Object.assign({}, x, nx) : x));
      const mkEl = (n, base, total) => { const lay = EL_LAYOUT[Math.min(Math.max(total, 1), EL_LAYOUT.length) - 1], p = lay[n % lay.length]; return Object.assign({ x: p[0], y: p[1], r: 0, sc: total > 1 ? EL_SC_MULTI : EL_SC, fx: false }, base); };
      const freeUrl = (e, rest) => { if (e.u && !rest.some((o) => o.u === e.u)) URL.revokeObjectURL(e.u); };
      const dropEl = (j) => { const rest = allEls.filter((_, k) => k !== j); freeUrl(allEls[j], rest); setEls(rest, { ae: Math.max(0, Math.min(j < ae ? ae - 1 : ae, rest.length - 1)) }); };
      const setCount = (n) => { const keep = allEls.slice(0, n); allEls.slice(n).forEach((e) => freeUrl(e, keep)); setEls(keep.map((e, i) => (e.k ? e : mkEl(i, { k: null }, n))).concat(Array.from({ length: Math.max(0, n - keep.length) }, (_, i) => mkEl(keep.length + i, { k: null }, n))), { ae: Math.min(ae, n - 1) }); };
      const imgEl = (x) => ({ k: KIND_IMG, u: URL.createObjectURL(x), n: x.name }), imgFiles = (ev) => { const fl = Array.from(ev.target.files || []).filter((x) => x.type.indexOf(IMG_MIME) === 0); ev.target.value = ''; return fl; };
      const addImgs = (ev) => {
        const fl = imgFiles(ev), out = allEls.slice(), room = out.filter((o) => !o.k).length + ELS_MAX - out.length; if (!fl.length || room <= 0) return;
        let last = ae;
        fl.slice(0, room).forEach((x) => { const j = out.findIndex((o) => !o.k); if (j >= 0) { out[j] = Object.assign({}, out[j], imgEl(x)); last = j; } else { out.push(mkEl(out.length, imgEl(x), out.length + 1)); last = out.length - 1; } });
        setEls(out, { ae: last });
      };
      const imgAt = (j) => (ev) => { const fl = imgFiles(ev); if (fl.length) set({ ae: j, tats: tatsRaw.map((t, i) => i === at ? Object.assign({}, t, { els: allEls.map((x, k) => k === j ? Object.assign({}, x, imgEl(fl[0])) : x) }) : t) }); };
      const goTat = (i, list) => {
        const snap = (list || tatsRaw).map((t, k) => k === at ? Object.assign({}, t, live) : t), nt = snap[i];
        this.setState({ qz: Object.assign({}, qz, { [key]: Object.assign({}, z, { tats: snap, at: i, ae: 0 }) }), m3: Object.assign({}, m3s, { body: Object.assign({}, mt, { dec: nt.dec, cm: nt.cm, th: nt.th }) }) });
      };
      const addTat = () => {
        if (tats.length >= TATS_MAX) return;
        const used = tats.map((t) => zoneOf(t.dec)[0]), zn = ZONES.find((x) => used.indexOf(x[0]) < 0) || ZONES[0];
        goTat(tats.length, tatsRaw.concat([Object.assign({ els: [], cm: M3DEF.body.cm }, zoneDec(zn, bodyModel(!!mt.au, !!mt.lo)))]));
      };
      const dropTat = (i) => {
        if (tats.length < 2) return;
        const rest = tats.filter((_, k) => k !== i), na = i < at || (i === at && at > 0) ? at - 1 : at, nt = rest[na];
        (tats[i].els || []).forEach((e) => freeUrl(e, []));
        this.setState({ qz: Object.assign({}, qz, { [key]: Object.assign({}, z, { tats: rest, at: na, ae: 0 }) }), m3: Object.assign({}, m3s, { body: Object.assign({}, mt, { dec: nt.dec, cm: nt.cm, th: nt.th }) }) });
      };
      const elArts = mainEls.filter((e) => e.k === KIND_SHAPE || e.k === KIND_FACE).map((e) => e.k === KIND_FACE ? ASSETS[FACE_ASSET][1] : SHAPES[e.s][1]);
      const elTexts = mainEls.filter((e) => e.k === KIND_TEXT && e.t.trim()).map((e) => ({ t: e.t.trim(), face: PRINT_FONTS[e.f][1] }));
      const drawOf = (e) => { const t = e.k === KIND_TEXT ? e.t.trim() || kindName(e.k) : ''; return { isPath: e.k === KIND_SHAPE || e.k === KIND_FACE, d: e.k === KIND_FACE ? ASSETS[FACE_ASSET][1] : e.k === KIND_SHAPE ? SHAPES[e.s][1] : '', isText: e.k === KIND_TEXT, t, ff: e.k === KIND_TEXT ? 'font-family:' + PRINT_FONTS[e.f][1] : '', fs: Math.round(Math.min(TEXT_FS_MAX, TEXT_FIT / Math.max(1, t.length))), isImg: e.k === KIND_IMG, u: e.u || '' }; };
      const tfOf = (e, x, y, k) => 'translate(' + x + ' ' + y + ') rotate(' + e.r + ') scale(' + (e.fx ? -k : k) + ' ' + k + ') translate(' + -FLAT_MID + ' ' + -FLAT_MID + ')';
      const flatOf = (t, list, cur) => {
        const zn = zoneOf(t.dec)[0], zd = ZONE_DIMS[zn] || ZONE_DEF, lim = Math.max(zd[0], zd[1]), k = FLAT_FIT / lim, w = zd[0] * k, h = zd[1] * k, sz = sizeOf(t), bw = Math.min(sz[0], lim) * k, bh = Math.min(sz[1], lim) * k, bx = FLAT_MID - bw / 2, by = FLAT_MID - bh / 2, ks = Math.sqrt(bw * bh) / EL_BOX;
        return { zw: w, zh: h, zx: FLAT_MID - w / 2, zy: FLAT_MID - h / 2, bw, bh, bx, by, skin: FLAT_SKIN, ink: FLAT_INK, zone: zn, cmT: sizeTxt(t), dims: zd.join(DIM_SEP) + CM_UNIT,
          items: list.map((e, j) => ({ e, j })).filter((o) => o.e.k).map((o) => Object.assign({ j: o.j, on: o.j === cur ? 'true' : 'false', lk: o.e.lk ? 'true' : 'false', tf: tfOf(o.e, bx + o.e.x / EL_BOX * bw, by + o.e.y / EL_BOX * bh, o.e.sc * ks) }, drawOf(o.e))) };
      };
      const scAny = scn >= 0 || obN > 0 || tm >= 0 || wx >= 0 || fx >= 0, opt = (list, i) => i >= 0 ? list[i] : NO_FACTOR;
      const plur = (n, a, b) => n + ' ' + (n === 1 ? a : b);
      const scTxt = skip ? SKIP_TXT : [scn >= 0 ? SCENES[scn][0] : '', obN ? plur(obN, 'elemento', 'elementos') : '', opt(SCENE_TIMES, tm)[0], opt(SCENE_WEATHER, wx)[0], opt(SCENE_FX, fx)[0]].filter(Boolean).join(MID_DOT);
      const wi = z.work == null ? 0 : z.work, optTxt = (o) => o[0] + (o[4] === DESIGN_WORKS ? MID_DOT + ASSETS[wi][0] : '');
      const sjTxt = [sj[0] ? plur(sj[0], 'persona', 'personas') : '', sj[1] ? plur(sj[1], 'perro', 'perros') : '', sj[2] ? plur(sj[2], 'gato', 'gatos') : ''].filter(Boolean).join(', ') || '—';
      const piece = (c, a, b) => [(BODY_LO[0] + c * BODY_LO[1]) * a, (BODY_HI[0] + c * BODY_HI[1]) * b];
      let lo = 0, hi = 0;
      d.steps.forEach((x, i) => {
        if (x[1] === 'scene') { if (skip) { hi *= SCENE_SKIP_HI; return; } const fs = [SCENES[Math.max(0, scn)], opt(SCENE_TIMES, tm), opt(SCENE_WEATHER, wx), opt(SCENE_FX, fx)]; lo *= fs.reduce((a, c) => a * c[1], 1 + OB_LO_STEP * obN); hi *= fs.reduce((a, c) => a * c[2], 1 + OB_HI_STEP * obN); return; }
        if (x[1] === 'subj') { const w = Math.max(1, sj[0] + 0.7 * (sj[1] + sj[2])); lo *= 1 + 0.55 * (w - 1); hi *= 1 + 0.62 * (w - 1); return; }
        if (x[1] === STEP_BODY) { const ps = tats.map((t) => { const zi = zoneOf(t.dec); const sz = sizeOf(t); return piece(Math.sqrt(sz[0] * sz[1]), zi[1], zi[2]); }); lo = (lo || 1) * ps.reduce((a, p) => a + p[0], 0); hi = (hi || 1) * ps.reduce((a, p) => a + p[1], 0); return; }
        if (x[1] === STEP_EDIT) return;
        const o = x[3][Math.max(sel[i], 0)]; if (i === 0) { lo = o[2]; hi = o[3]; } else { lo *= o[2]; hi *= o[3]; }
      });
      const cps = COUPONS[key], used = z.cp || [];
      const disc = used.map((i) => ({ t: 'Cupón ' + cps[i][0], pct: cps[i][1] })).concat(on ? [{ t: 'Código ' + PROMO[0], pct: PROMO[1] }] : []);
      const f = disc.reduce((acc, x) => acc * (1 - x.pct / 100), 1);
      const rg = (a, b) => money(r100(a)) + ' – ' + money(r100(b)) + d.unit;
      const st = z.st, done = !!z.done;
      const names = d.steps.map((x) => x[0]).concat(['Detalles', 'Resumen']);
      const cur = st < nPick ? d.steps[st] : null;
      const isBodyStep = !!cur && cur[1] === STEP_BODY, isSubjStep = !!cur && cur[1] === 'subj', isSceneStep = !!cur && cur[1] === 'scene', isEditStep = !!cur && cur[1] === STEP_EDIT, special = isBodyStep || isSubjStep || isSceneStep || isEditStep;
      const needPhoto = hasEdit && st === STEP_SRC && src === SRC_PHOTO && !allEls.some((e) => e.k === KIND_IMG);
      const canNext = st < nPick ? (isBodyStep || isSceneStep || (isEditStep ? tats.every((t) => filled(t.els).length > 0) : isSubjStep ? sjN > 0 : sel[st] >= 0 && !needPhoto)) : true;
      const vis = names.map((_, i) => i).filter((i) => !(i < nPick && noEdit && d.steps[i][1] === STEP_EDIT)), pos = Math.max(0, vis.indexOf(st));
      const nextOf = vis.find((i) => i > st), prevOf = vis.filter((i) => i < st).pop();
      const slotSt = (f) => 'display:flex;flex-direction:column;gap:2px;padding:7px 10px;border-radius:8px;font-size:13px;line-height:1.25;transition:all .35s ease;' + (f ? 'background:color-mix(in srgb,var(--ac) 14%,transparent);border:1px solid var(--ac);color:var(--ink);font-weight:600;' : 'border:1px dashed var(--ln);color:var(--mu);');
      const slots = d.steps.reduce((acc, x, i) => {
        const past = done || st > i;
        if (x[1] === STEP_BODY) { const f = done || st >= i; return acc.concat((hasEdit ? tats.map((t, ti) => [tn(ti), tatWhere(t)]) : [['Diseño', dsg], ['Zona', zinfo[0]], ['Tamaño', sizeTxt(tats[at])]]).map((v) => ({ k: v[0], v: f ? v[1] : 'Por elegir', f, st: slotSt(f) }))); }
        if (x[1] === STEP_EDIT) { const f = done || st >= i; return noEdit ? acc : acc.concat(tats.map((t, ti) => ({ k: 'Diseño' + (tats.length > 1 ? ' ' + (ti + 1) : ''), v: f ? tatEls(t) : 'Por elegir', f, st: slotSt(f) }))); }
        if (x[1] === 'subj') return acc.concat([{ k: x[0], v: sjN ? sjTxt : 'Por elegir', f: sjN > 0, st: slotSt(sjN > 0) }]);
        if (x[1] === 'scene') return acc.concat([{ k: x[0], v: skip || scAny ? scTxt : past ? SCENES[0][0] : 'Por elegir', f: skip || scAny || past, st: slotSt(skip || scAny || past) }]);
        const f = sel[i] >= 0; return acc.concat([{ k: x[0], v: f ? optTxt(x[3][sel[i]]) : 'Por elegir', f, st: slotSt(f || past && f) }]);
      }, []);
      const swatch = key === 'merch' && st === 1;
      const fv = z.fv || {}, ff = z.ff || {}, now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * MS_PER_MIN).toISOString().slice(0, ISO_DATE_LEN);
      const revoke = (x) => { if (x.u) URL.revokeObjectURL(x.u); };
      const dropUrls = () => { Object.keys(ff).forEach((k) => (ff[k] || []).forEach(revoke)); tats.forEach((t) => (t.els || []).forEach(revoke)); };
      const setFiles = (i, list) => { const nf = Object.assign({}, ff); if (list.length) nf[i] = list; else delete nf[i]; set({ ff: nf }); };
      const pickFiles = (i, cap) => (e) => {
        const picked = Array.from(e.target.files || []); e.target.value = ''; if (!picked.length) return;
        const prev = ff[i] || [], keep = cap === SINGLE ? [] : prev;
        if (cap === SINGLE) prev.forEach(revoke);
        setFiles(i, keep.concat(picked.slice(0, cap - keep.length).map((fl) => ({ n: fl.name, u: fl.type.indexOf(IMG_MIME) === 0 ? URL.createObjectURL(fl) : '' }))));
      };
      const fctx = { sel, subjects: sjN }, prTexts = [];
      let prImg = '';
      const fields = d.fields.reduce((acc, fd, i) => {
        if (fd[3] && !fd[3](fctx)) return acc;
        const kind = fd[1], many = kind === FIELD.FILES, cap = many ? UPLOADS_MAX : SINGLE, fl = ff[i] || [], fi = fl[0];
        const isTexts = kind === FIELD.TEXTS, tl = isTexts ? (Array.isArray(fv[i]) && fv[i].length ? fv[i] : [BLANK_TEXT]) : [];
        const setTexts = (a) => set({ fv: Object.assign({}, fv, { [i]: a }) }), edit = (j, nx) => setTexts(tl.map((x, k) => k === j ? Object.assign({}, x, nx) : x));
        const tv = tl.filter((x) => x.t.trim());
        if (isTexts) tl.forEach((x, j) => { if (x.t.trim()) prTexts.push({ t: x.t.trim(), face: PRINT_FONTS[x.f][1], x: x.x, y: x.y, fi: i, j }); });
        if (many && !prImg) { const im = fl.find((x) => x.u); if (im) prImg = im.u; }
        return acc.concat([{ t: fd[0], ph: fd[2] || '', v: isTexts ? tv.map((x) => quoted(x.t.trim(), x.f)).join(TEXTS_SEP) : fv[i] || '', min: today, accept: FILE_ACCEPT, wide: kind === FIELD.AREA || many || isTexts,
          isTexts, canAddText: tl.length < TEXTS_MAX, addTextT: TEXTS_ADD, addText: () => setTexts(tl.concat([BLANK_TEXT])), dragT: TEXTS_DRAG, resetT: TEXTS_RESET,
          canReset: tl.some((x) => x.y != null) || !!z.ap, relayout: () => set({ ap: null, fv: Object.assign({}, fv, { [i]: tl.map((x) => ({ t: x.t, f: x.f })) }) }),
          texts: tl.map((x, j) => ({ v: x.t, ph: j ? TEXTS_MORE_PH : fd[2] || '', aria: TEXTS_NTH + (j + 1), canDrop: tl.length > TEXTS_MIN, xT: TEXTS_DROP + (j + 1), canUp: j > 0, upT: TEXTS_UP + (j + 1),
            fontLab: FONT_LAB + (j + 1), fonts: fontChips(x.f, (f) => edit(j, { f })),
            up: () => setTexts(tl.map((y, k) => k === j - 1 ? { t: x.t, f: x.f } : k === j ? { t: tl[j - 1].t, f: tl[j - 1].f } : y)),
            input: (e) => edit(j, { t: e.target.value }), drop: () => setTexts(tl.filter((_, k) => k !== j)) })), maxT: TEXT_MAX, maxA: AREA_MAX, rows: AREA_ROWS, clearT: FILE_CLEAR,
          isText: kind === FIELD.TEXT, isArea: kind === FIELD.AREA, isDate: kind === FIELD.DATE, isFile: kind === FIELD.FILE, isFiles: many, isPlain: !many && !isTexts,
          fileT: fi ? fi.n : FILE_PROMPT, hasFile: !!fi, thumb: fi && fi.u ? fi.u : '', hasThumb: !!(fi && fi.u), fileList: fl.map((x) => x.n).join(FILE_LIST_SEP),
          canAdd: fl.length < cap, isFull: fl.length >= cap, addT: UPLOADS_ADD + MID_DOT + fl.length + UPLOADS_OF + cap, fullT: UPLOADS_FULL + MID_DOT + cap + UPLOADS_OF + cap,
          files: fl.map((x, j) => ({ n: x.n, u: x.u, hasU: !!x.u, noU: !x.u, xT: UPLOADS_DROP + x.n, drop: () => { revoke(x); setFiles(i, fl.filter((_, k) => k !== j)); } })),
          input: (e) => set({ fv: Object.assign({}, fv, { [i]: e.target.value }) }), pick: pickFiles(i, cap),
          clear: () => { fl.forEach(revoke); setFiles(i, []); } }]);
      }, []);
      let run = 0;
      fields.forEach((x, j) => {
        run = x.wide ? 0 : run + 1;
        const lone = run % FIELD_COLS !== 0 && (j === fields.length - 1 || fields[j + 1].wide);
        x.cls = Q_FIELD + (x.wide || lone ? Q_WIDE : '');
      });
      const details = fields.map((x) => ({ k: x.t, v: x.isFile || x.isFiles ? x.fileList : x.isDate && x.v ? DATE_FMT.format(new Date(x.v + DATE_NOON)) : x.v })).filter((x) => x.v);
      const picked = d.steps.reduce((acc, x, i) => acc.concat(x[1] === STEP_BODY ? (hasEdit ? tats.map((t, ti) => ({ k: tn(ti), v: tatTxt(t) })) : [{ k: 'Diseño', v: dsg }, { k: 'Zona', v: zinfo[0] }, { k: 'Tamaño', v: sizeTxt(tats[at]) }]) : x[1] === STEP_EDIT ? [] : x[1] === 'subj' ? [{ k: 'Quiénes', v: sjTxt }] : x[1] === 'scene' ? [{ k: 'Escena', v: scTxt || SCENES[0][0] }] : [{ k: x[0], v: optTxt(x[3][Math.max(sel[i], 0)]) }]), []).concat(key === 'merch' ? [{ k: 'Tamaño del diseño', v: m3st(PRODS[Math.max(0, sel[0])][1] === 'mug' ? 'mug' : PRODS[Math.max(0, sel[0])][1] === 'tee' ? 'tee' : 'tumbler').cm + ' cm' }] : []);
      const folio = 'RM21-' + d.pre + '-0' + (142 + sel.reduce((a, b) => a + Math.max(b, 0), 0));
      const waUrl = WA_URL + WA_PHONE + WA_QUERY + encodeURIComponent([WA_HI + folio + WA_HI_END, [d.kind].concat(picked.map((x) => x.v)).join(MID_DOT), WA_RANGE + rg(lo * f, hi * f)].concat(details.map((x) => x.k + WA_KV + x.v), [d.ask]).join(WA_NL));
      const hasWorks = !done && !!cur && !special && sel[st] >= 0 && cur[3][sel[st]][4] === DESIGN_WORKS;
      return [{
        title: d.title, sub: d.sub, cName: d.cName, cPct: d.cPct, cUntil: d.cUntil,
        tabs: vis.map((i, p) => ({ n: p + 1, t: names[i], st: 'display:inline-flex;align-items:center;gap:6px;' + (i === st && !done ? 'color:var(--ink);font-weight:600;' : i < st || done ? 'color:var(--ink);' : 'color:var(--mu);'),
          dot: 'display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-size:11px;font-weight:600;' + (i < st || done ? 'background:var(--ac);color:var(--on);' : i === st ? 'border:1.5px solid var(--ac);color:var(--ink);' : 'border:1px solid var(--ln);') })),
        barFill: 'width:' + (done ? 100 : Math.round((pos + 1) / vis.length * 100)) + '%',
        slots, showSlots: !done, sj, scn, ob, tm, wx, fx, isSubj: !done && isSubjStep, isScene: !done && isSceneStep,
        scenes: SCENES.map(pickOf(scn, 'scn')), times: SCENE_TIMES.map(pickOf(tm, 'tm')), weather: SCENE_WEATHER.map(pickOf(wx, 'wx')), bgfx: SCENE_FX.map(pickOf(fx, 'fx')),
        objs: OBJS.map((o, i) => ({ t: o[0], i: o[2], on: ob[i] ? 'true' : 'false', pick: () => { const a = ob.slice(); a[i] = !a[i]; set({ ob: a, skip: false }); } })),
        skipOn: skip ? 'true' : 'false', skipT: skip ? SKIP_ON_T : SKIP_T, skipHint: SKIP_HINT,
        skip: () => set(skip ? { skip: false } : { skip: true, scn: null, ob: null, tm: null, wx: null, fx: null, st: st + 1 }),
        subj: [['Personas', 0], ['Perros', 1], ['Gatos', 2]].map((o) => ({ t: o[0], n: sj[o[1]],
          minus: () => { const a = sj.slice(); a[o[1]] = Math.max(0, a[o[1]] - 1); set({ subj: a }); },
          plus: () => { const a = sj.slice(); if (a[0] + a[1] + a[2] < 6) a[o[1]] = Math.min(4, a[o[1]] + 1); set({ subj: a }); } })),
        isPick: !done && st < nPick && !special, isBody: !done && isBodyStep, isEdit: !done && isEditStep, isDetails: !done && st === nPick, isSum: !done && st === nPick + 1, isDone: done, showNav: !done,
        ask: cur && !special ? cur[1] : '', hint: cur && !special ? cur[2] : '',
        opts: cur && !special ? cur[3].map((o, j) => ({ t: o[0], d: o[1], on: sel[st] === j ? 'true' : 'false', sw: swatch ? 'width:22px;height:22px;border-radius:50%;margin-bottom:4px;border:1px solid var(--ln);background:' + (PCOLS[j][2] || PCOLS[j][1]) : 'display:none',
          st: 'display:flex;flex-direction:column;gap:4px;text-align:left;padding:16px;border-radius:12px;min-height:76px;transition:all .3s ease;' + (sel[st] === j ? 'background:var(--ac);color:var(--on);border:1px solid var(--ac);transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.12);' : 'background:var(--bg);color:var(--ink);border:1px solid var(--ln);'),
          pick: () => { const ns = sel.slice(); ns[st] = j; set({ sel: ns }); } })) : [],
        hasWorks, wi, works: ASSETS.map((a, i) => ({ t: a[0], d: a[1], on: i === wi ? 'true' : 'false', st: 'display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;border-radius:999px;font-size:14px;' + (i === wi ? 'background:var(--ac);color:var(--on);border:1px solid var(--ac);' : 'background:var(--bg);color:var(--ink);border:1px solid var(--ln);'), pick: () => set({ work: i }) })),
        fields, details, hasDetails: details.length > 0,
        workCls: Q_WORK + (d.stage ? (!done && ((cur && d.stage.indexOf(cur[1]) >= 0) || (hasEdit && st === nPick + 1)) ? '' : Q_SOLO) : done || st >= nPick ? Q_LATE : ''),
        picked,
        disc, cpOpen: !!z.cpo, cpOpenA: z.cpo ? 'true' : 'false', toggleCp: () => set({ cpo: !z.cpo }),
        cpBtnT: used.length ? 'Cupones aplicados (' + used.length + ') · ver disponibles' : 'Ver cupones disponibles (' + cps.length + ')',
        cpChev: 'transition:transform .3s ease;' + (z.cpo ? 'transform:rotate(180deg)' : ''),
        coupons: cps.map((c, i) => { const u = used.indexOf(i) >= 0, full = !u && used.length >= 2; return { name: c[0], pct: c[1], cond: c[2], btnT: u ? 'Quitar' : 'Usar',
          row: 'display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;' + (u ? 'background:var(--ac);color:var(--on);' : 'border:1px solid var(--ln);'),
          btn: 'min-height:36px;padding:0 14px;' + (u ? 'border-color:var(--on);color:var(--on);' : '') + (full ? 'opacity:.35;pointer-events:none;' : ''),
          toggle: () => set({ cp: u ? used.filter((j) => j !== i) : used.concat([i]) }) }; }),
        discNote: disc.length ? 'Los descuentos se aplican a todo el rango: el precio final, ya con descuento, queda entre estos dos montos.' : 'Sin descuentos aplicados.',
        hasDisc: disc.length > 0, range: rg(lo, hi), rangeDisc: disc.length ? rg(lo * f, hi * f) : rg(lo, hi),
        codeTxt: on ? PROMO[0] : 'Código promocional', codeBtn: on ? 'Quitar' : 'Aplicar',
        codeBox: 'flex:1;min-width:0;display:flex;align-items:center;padding:0 14px;min-height:42px;border-radius:999px;font-size:14px;letter-spacing:.04em;border:1px ' + (on ? 'solid var(--ink);color:var(--ink);font-weight:600;' : 'dashed var(--mu);color:var(--mu);'),
        codeMsg: on ? 'Código válido: −' + PROMO[1] + '% adicional' : 'Un código por cotización · válido por producto y fecha · no se combina con otros códigos',
        msgStyle: 'font-size:12px;line-height:1.4;' + (on ? 'color:var(--ink);font-weight:600;' : 'color:var(--mu);'),
        toggle: () => this.setState({ qc: Object.assign({}, qc, { [key]: !on }) }),
        waUrl, doneT: DONE_T, doneSub: DONE_SUB + folio, againT: DONE_AGAIN,
        submit: () => set({ done: true }), reset: () => { dropUrls(); set({ st: 0, sel: [], subj: [0, 0, 0], scn: null, ob: null, tm: null, wx: null, fx: null, skip: false, fv: {}, ff: {}, ap: null, tats: null, at: 0, ae: 0, v3: false, selo: false, done: false }); }, z, set, sel, cm, elArts, elTexts, 
        addImgs, imgAccept: IMG_ACCEPT, photoT: ADD_PHOTO, photoD: ADD_PHOTO_D, imgIcon: IMG_ICON, editHint: EDIT_HINT,
        formLab: FORM_LAB, forms: TAT_FORMS.map((fm, i) => ({ t: fm[0], on: (tats[at].fm || 0) === i ? 'true' : 'false', pick: () => set({ tats: tatsRaw.map((t, k) => k === at ? Object.assign({}, t, { fm: i }) : t) }) })),
        tatsLab: TATS_LAB, showTats: !done && hasEdit && (isBodyStep || isEditStep), canAddTat: tats.length < TATS_MAX, addTatT: TAT_ADD, addTat,
        tats: tats.map((t, i) => ({ t: tn(i), sub: tatWhere(t), on: i === at ? 'true' : 'false', pick: () => { if (i !== at) goTat(i); }, canDrop: tats.length > 1, xT: TAT_DROP + (i + 1), drop: () => dropTat(i), flat: flatOf(t, noEdit ? [] : t.els || [], NO_PICK) })),
        countAsk: COUNT_ASK, countHint: COUNT_HINT, countLab: COUNT_LAB, needCount: !allEls.length, hasCount: allEls.length > 0,
        counts: COUNT_OPTS.map((n) => ({ t: n, on: allEls.length === n ? 'true' : 'false', pick: () => setCount(n) })),
        sumLab: SUM_LAB, sumTats: tats.map((t, i) => ({ t: tn(i), sub: tatWhere(t), on: i === at ? 'true' : 'false', pick: () => { if (i !== at) goTat(i); }, els: noEdit ? '' : tatEls(t), hasEls: !noEdit, flat: flatOf(t, noEdit ? [] : t.els || [], NO_PICK) })),
        sumOpts: d.steps.map((x, i) => ({ x, i })).filter((o) => o.x.length > STEP_OPTS && sel[o.i] >= 0).map((o) => ({ k: o.x[0], v: optTxt(o.x[STEP_OPTS][sel[o.i]]) })),
        isPhotoSrc: !done && hasEdit && st === STEP_SRC && src === SRC_PHOTO, upT: allEls.some((e) => e.k === KIND_IMG) ? UP_MORE : UP_ADD,
        imgs: allEls.map((e, j) => ({ e, j })).filter((o) => o.e.k === KIND_IMG).map((o) => ({ u: o.e.u, n: o.e.n, xT: ELS_DROP + o.e.n, drop: () => dropEl(o.j) })),
        flat: flatOf(tats[at], els, ae),
        v3: !!z.v3, v3T: z.v3 ? VIEW_FLAT : VIEW_3D, v3Toggle: () => set({ v3: !z.v3 }), noV3: !z.v3,
        selOpen: !!z.selo, selOpenA: z.selo ? 'true' : 'false', selToggle: () => set({ selo: !z.selo }), selPh: SEL_PH, showSel: !done && st > 0 && st <= nPick,
        selLine: slots.filter((x) => x.f).map((x) => x.v).join(MID_DOT) || SEL_PH,
        els: els.map((e, j) => j !== ae ? null : e.k ? ({ k: kindName(e.k) + ' ' + (j + 1), i: kindIcon(e.k), xT: ELS_DROP + kindName(e.k) + ' ' + (j + 1), drop: () => dropEl(j), full: true, empty: false,
          isImg: e.k === KIND_IMG, u: e.u || '', sum: elTxt(e),
          lkOn: e.lk ? 'true' : 'false', free: !e.lk, lock: () => editEl(j, { lk: !e.lk }), lockT: e.lk ? EL_TOOLS.unlock : EL_TOOLS.lock,
          fxOn: e.fx ? 'true' : 'false', tools: EL_TOOLS, j, rotL: -1, rotR: 1,
          flip: () => editEl(j, { fx: !e.fx }), rot: e.r, rotMax: EL_DEG - 1, rotT: e.r + DEG_SIGN, setRot: (ev) => editEl(j, { r: Number(ev.target.value) % EL_DEG }),
          scMin: EL_SC_MIN, scMax: EL_SC_MAX, scStep: EL_SC_STEP, sc: e.sc, size: (ev) => editEl(j, { sc: Math.round(Number(ev.target.value) * EL_PREC) / EL_PREC }),
          canDup: allEls.length < ELS_MAX, dup: () => { if (allEls.length < ELS_MAX) setEls(allEls.slice(0, j + 1).concat([Object.assign({}, e, { x: Math.min(EL_BOX, e.x + EL_DUP_OFF), y: Math.min(EL_BOX, e.y + EL_DUP_OFF) })], allEls.slice(j + 1)), { ae: j + 1 }); },
          canUp: j < els.length - 1, up: () => { if (j < els.length - 1) setEls(allEls.slice(0, j).concat([allEls[j + 1], e], allEls.slice(j + 2)), { ae: j + 1 }); },
          isShape: e.k === KIND_SHAPE, isText: e.k === KIND_TEXT, isFace: e.k === KIND_FACE, faceT: ELS_FACE_HINT, v: e.t || '', ph: ELS_TEXT_PH, maxT: TEXT_MAX, input: (ev) => editEl(j, { t: ev.target.value }),
          fontLab: FONT_LAB + (j + 1), fonts: e.k === KIND_TEXT ? fontChips(e.f, (f) => editEl(j, { f })) : [],
          shapes: e.k === KIND_SHAPE ? SHAPES.map((a, si) => ({ t: a[0], d: a[1], on: si === e.s ? 'true' : 'false', pick: () => editEl(j, { s: si }) })) : [] })
          : ({ full: false, empty: true, k: SLOT_LAB + (j + 1), ask: SLOT_ASK, xT: ELS_DROP + SLOT_LAB + (j + 1), drop: () => dropEl(j), photo: imgAt(j),
            kinds: DESIGN_KINDS.map((x) => ({ t: x[0], i: x[2], d: x[3], add: () => setEls(allEls.map((o, k) => k === j ? Object.assign({}, o, x[1] === KIND_SHAPE ? { k: x[1], s: 0 } : x[1] === KIND_TEXT ? { k: x[1], t: '', f: 0 } : { k: x[1] }) : o), { ae: j }) })) })).filter(Boolean),
        car: { has: els.length > 1, n: (ae + 1) + EL_TOOLS.of + els.length, noPrev: ae > 0 ? 'false' : 'true', noNext: ae < els.length - 1 ? 'false' : 'true', l: ae > 0 ? 'true' : 'false', r: ae < els.length - 1 ? 'true' : 'false', prevT: EL_TOOLS.prev, nextT: EL_TOOLS.next,
          prev: () => { if (ae > 0) set({ ae: ae - 1 }); }, next: () => { if (ae < els.length - 1) set({ ae: ae + 1 }); },
          dots: els.map((e, j) => ({ on: j === ae ? 'true' : 'false', t: (j + 1) + ' ' + (e.k ? elTxt(e) : SLOT_LAB), pick: () => set({ ae: j }) })) },
        prTexts, prImg, ap: z.ap || null,
        moveEl: (j, x, y) => { const c = (v) => Math.round(Math.max(0, Math.min(EL_BOX, v))); if (allEls[j] && !allEls[j].lk) setEls(allEls.map((o, k) => k === j ? Object.assign({}, o, { x: c(x), y: c(y) }) : o), { ae: j }); },
        elAt: (j) => allEls[j] || null, curEl: () => noEdit || !els.length ? null : ae,
        groupAt: () => allEls.map((e, j) => ({ j, x: e.x, y: e.y, on: !!e.k && !e.lk })).filter((o) => o.on),
        moveAll: (base, dx, dy) => {
          if (!base.length) return;
          const xs = base.map((o) => o.x), ys = base.map((o) => o.y), cx = Math.max(-Math.min(...xs), Math.min(EL_BOX - Math.max(...xs), dx)), cy = Math.max(-Math.min(...ys), Math.min(EL_BOX - Math.max(...ys), dy));
          const nx = {}; base.forEach((o) => { nx[o.j] = { x: Math.round(o.x + cx), y: Math.round(o.y + cy) }; });
          setEls(allEls.map((o, k) => nx[k] ? Object.assign({}, o, nx[k]) : o));
        },
        gestEl: (j, sc, r) => { const e = allEls[j]; if (e && e.k && !e.lk) editEl(j, { sc: Math.round(Math.max(EL_SC_MIN, Math.min(EL_SC_MAX, sc)) * EL_GEST_PREC) / EL_GEST_PREC, r: (Math.round(r) % EL_DEG + EL_DEG) % EL_DEG }); },
        rotEl: (j, dl) => { const e = allEls[j]; if (e && e.k && !e.lk) editEl(j, { r: ((e.r + dl) % EL_DEG + EL_DEG) % EL_DEG }); },
        moveItem: (k, x, y) => { const r = (v) => Math.round(v * PRINT_ROUND) / PRINT_ROUND; if (k === PRINT_ART) { set({ ap: { x: r(x), y: r(y) } }); return; } const pt = prTexts[k]; if (!pt) return; const a = fv[pt.fi].slice(); a[pt.j] = Object.assign({}, a[pt.j], { x: r(x), y: r(y) }); set({ fv: Object.assign({}, fv, { [pt.fi]: a }) }); },
        back: () => { if (prevOf != null) set({ st: prevOf }); }, backSt: st === 0 ? 'visibility:hidden' : '',
        next: () => { if (canNext && nextOf != null) set({ st: nextOf }); },
        nextT: st === nPick ? 'Ver rango aproximado' : 'Siguiente', hasNeed: !canNext, needT: isSubjStep ? NEED_SUBJ : isEditStep ? NEED_EL : needPhoto ? NEED_PHOTO : NEED_PICK, detHint: DETAILS_HINT,
        nextSt: 'border:0;background:var(--ac);color:var(--on);' + (st === nPick + 1 ? 'display:none;' : '') + (canNext ? '' : 'opacity:.35;pointer-events:none;')
      }];
    };
    const qT = mkQuote('tattoo')[0], qM = mkQuote('merch')[0];
    const zT = zoneOf(m3st('body').dec);
    this._qT = qT;
    const m3T = m3view('T', 'body', qT.elArts, '#a39d95', '#151515', { texts: qT.elTexts });
    const mProd = PRODS[Math.max(0, qM.sel[0])][1], mCol = PCOLS[Math.max(0, qM.sel[1])];
    const mDesign = QUOTES.merch.steps[MERCH_DESIGN_STEP][3][Math.max(0, qM.sel[MERCH_DESIGN_STEP])];
    const mPick = qM.sel[MERCH_DESIGN_STEP], mWork = mDesign[4] === DESIGN_WORKS && mPick >= 0;
    const m3M = m3view('M', mProd, mWork ? ASSETS[qM.wi][1] : '', mCol[1], [1, 3, 4].indexOf(qM.sel[1]) >= 0 ? '#f2f2f2' : '#1d1d1d',
      { texts: mWork ? [] : qM.prTexts, img: mPick === MERCH_OWN ? qM.prImg : '', ap: qM.ap, move: qM.moveItem });
    const bst = m3st('body');
    const body = {
      cm: bst.cm,
      cmMin: CM_MIN, cmMax: CM_MAX, cmT: bst.cm + CM_UNIT, setCm: (ev) => m3T.set({ cm: Number(ev.target.value) }),
      pose: { t: bst.au ? 'Cambiar a pose relajada' : 'Cambiar a pose extendida',
        d: bst.au ? 'M10.2 4.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 7v7M12 8.5l-2.5 5.5M12 8.5l2.5 5.5M12 14l-1.2 7M12 14l1.2 7' : 'M10.2 4.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 7v7M3.5 8.5h17M12 14l-4 7M12 14l4 7',
        pick: () => m3T.set({ au: !bst.au, lo: !bst.au }) },
      poses: [['Relajar brazos', 'Extender brazos', 'au'], ['Juntar piernas', 'Abrir piernas', 'lo']].map((o) => ({ t: bst[o[2]] ? o[0] : o[1], on: bst[o[2]] ? 'false' : 'true',
        st: 'flex:1;white-space:nowrap;padding:8px 12px;border-radius:999px;font-size:13px;background:transparent;color:var(--ink);border:1px solid var(--ln);',
        pick: () => m3T.set({ [o[2]]: !bst[o[2]] }) })),
      zones: ZONES.map((zn) => ({ t: zn[0], on: zn[0] === zT[0] ? 'true' : 'false', st: 'padding:8px 14px;border-radius:999px;font-size:14px;' + (zn[0] === zT[0] ? 'background:var(--ink);color:var(--bg);border:1px solid var(--ink);' : 'background:var(--bg);color:var(--ink);border:1px solid var(--ln);'), pick: () => m3T.set(zoneDec(zn, m3T.mdl)) }))
    };
    const PR = PRODS[Math.max(0, qM.sel[0])], box = PR[2], C = PCOLS[Math.max(0, qM.sel[1])];
    const cx = box[0] + box[2] / 2, cy = box[1] + box[3] * 0.42, r = Math.min(box[2], box[3]) * 0.22;
    const ax = box[0] + box[2] * 0.18, aw = box[2] * 0.64, ay = box[1] + box[3] * 0.78;
    const sim = {
      mug: PR[1] === 'mug', tee: PR[1] === 'tee', tumbler: PR[1] === 'tumbler', fill: C[1],
      x: box[0], y: box[1], w: box[2], h: box[3], cx: cx, cy: cy, r: r,
      art: 'M' + ax + ' ' + ay + 'H' + (ax + aw) + 'M' + (ax + aw * 0.2) + ' ' + (ay + 9) + 'H' + (ax + aw * 0.8),
      artInk: qM.sel[1] === 1 ? '#f2f2f2' : '#1d1d1d'
    };
    const qD = mkQuote('drawing')[0];
    const FIG = {
      p: [76, 'M33 30a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z M12 100C12 72 28 57 50 57C72 57 88 72 88 100Z'],
      d: [58, 'M36 26Q50 16 64 26Q70 40 62 52Q50 60 38 52Q30 40 36 26Z M36 27Q22 31 25 52Q32 52 38 41Z M64 27Q78 31 75 52Q68 52 62 41Z M31 100Q28 72 42 59Q50 55 58 59Q72 72 69 100Z'],
      g: [52, 'M30 42L33 16L45 29Q50 27 55 29L67 16L70 42Q72 58 50 60Q28 58 30 42Z M33 100Q27 76 40 62Q50 58 60 62Q73 76 67 100Z M65 97Q92 96 86 66Q83 63 81 67Q86 88 65 90Z']
    };
    const dsel = qD.sel, dsj = qD.sj, fmt = dsel[0], tec = dsel[3], dscn = qD.scn, dob = qD.ob, dtm = qD.tm, dwx = qD.wx, dfx = qD.fx, colr = tec === 3;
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
    const mono = (c, g) => colr ? c : g;
    const R = (x, y, w, h) => 'M' + f1(x) + ' ' + f1(y) + 'h' + f1(w) + 'v' + f1(h) + 'h' + f1(-w) + 'Z';
    const X = ppx, Y = ppy, PW = pp[0], PH = pp[1];
    const bg = [];
    if (dscn > 0 && fmt >= 0) {
      bg.push({ d: R(X, Y, PW, PH), fill: mono('#cfe8f5', '#f1f0eb') });
      if (dscn === 1) { bg.push({ d: 'M' + f1(X + PW * .78 - 9) + ' ' + f1(Y + PH * .2) + 'a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', fill: mono('#f6c945', '#dcdad3') }, { d: R(X, Y + PH * .5, PW, PH * .16), fill: mono('#4fa3c7', '#bfbcb4') }, { d: 'M' + f1(X) + ' ' + f1(Y + PH * .66) + 'Q' + f1(X + PW * .5) + ' ' + f1(Y + PH * .62) + ' ' + f1(X + PW) + ' ' + f1(Y + PH * .67) + 'V' + f1(Y + PH) + 'H' + f1(X) + 'Z', fill: mono('#ecd9a8', '#e3e0d6') }); }
      if (dscn === 2) { bg.push({ d: 'M' + f1(X) + ' ' + f1(Y + PH * .62) + 'Q' + f1(X + PW * .3) + ' ' + f1(Y + PH * .48) + ' ' + f1(X + PW * .6) + ' ' + f1(Y + PH * .6) + 'T' + f1(X + PW) + ' ' + f1(Y + PH * .55) + 'V' + f1(Y + PH) + 'H' + f1(X) + 'Z', fill: mono('#6fae58', '#c8c6be') }, { d: 'M' + f1(X) + ' ' + f1(Y + PH * .72) + 'Q' + f1(X + PW * .5) + ' ' + f1(Y + PH * .64) + ' ' + f1(X + PW) + ' ' + f1(Y + PH * .74) + 'V' + f1(Y + PH) + 'H' + f1(X) + 'Z', fill: mono('#8cc26a', '#dad8d0') }); }
      if (dscn === 3) { [[.02, .38, .16], [.2, .28, .14], [.36, .44, .18], [.56, .3, .12], [.7, .4, .16], [.86, .34, .14]].forEach((b) => bg.push({ d: R(X + PW * b[0], Y + PH * b[1], PW * b[2], PH * (1 - b[1])), fill: mono('#9aa3b5', '#cac8c1') })); bg.push({ d: R(X, Y + PH * .78, PW, PH * .22), fill: mono('#b9b5ad', '#e2dfd7') }); }
      if (dscn === 4) { bg.push({ d: 'M' + f1(X) + ' ' + f1(Y + PH * .7) + 'L' + f1(X + PW * .3) + ' ' + f1(Y + PH * .3) + 'L' + f1(X + PW * .55) + ' ' + f1(Y + PH * .62) + 'L' + f1(X + PW * .75) + ' ' + f1(Y + PH * .38) + 'L' + f1(X + PW) + ' ' + f1(Y + PH * .66) + 'V' + f1(Y + PH) + 'H' + f1(X) + 'Z', fill: mono('#7d8fa6', '#bdbbb4') }, { d: 'M' + f1(X + PW * .3) + ' ' + f1(Y + PH * .3) + 'L' + f1(X + PW * .24) + ' ' + f1(Y + PH * .38) + 'L' + f1(X + PW * .36) + ' ' + f1(Y + PH * .38) + 'Z', fill: '#ffffff' }, { d: R(X, Y + PH * .76, PW, PH * .24), fill: mono('#8cc26a', '#dad8d0') }); }
      if (dscn === 5) { bg.push({ d: R(X, Y, PW, PH * .7), fill: mono('#efe3d0', '#ecebe6') }, { d: R(X + PW * .12, Y + PH * .14, PW * .26, PH * .24), fill: mono('#cfe8f5', '#f7f7f4') }, { d: R(X + PW * .62, Y + PH * .2, PW * .2, PH * .16), fill: mono('#c9785b', '#d6d3cb') }, { d: R(X, Y + PH * .7, PW, PH * .3), fill: mono('#b98a5e', '#d6d3cb') }); }
      if (dscn === 6) { bg.push({ d: R(X, Y, PW, PH), fill: mono('#ece6f6', '#efeee9') }, { d: R(X, Y + PH * .72, PW, PH * .28), fill: mono('#d9cfe9', '#dedcd4') }); }
    }
    const wxs = [];
    const WX_COLS = 7, WX_ROWS = 6, WX_RAIN_W = 1.2, WX_RAIN_H = 7, WX_SNOW_R = 1.6, WX_TOP = 0.08;
    if (fmt >= 0 && (dwx === WX_RAIN || dwx === WX_SNOW)) {
      for (let r = 0; r < WX_ROWS; r++) for (let c = 0; c < WX_COLS; c++) {
        const wx0 = X + PW * (c + (r % 2 ? 0.75 : 0.25)) / WX_COLS, wy0 = Y + PH * (WX_TOP + r / WX_ROWS);
        wxs.push(dwx === WX_RAIN ? { d: 'M' + f1(wx0) + ' ' + f1(wy0) + 'l' + f1(WX_RAIN_W) + ' 0l' + f1(-WX_RAIN_W * 2) + ' ' + f1(WX_RAIN_H) + 'l' + f1(-WX_RAIN_W) + ' 0Z', fill: mono('#6f8fb3', '#9c9a94') }
          : { d: 'M' + f1(wx0 - WX_SNOW_R) + ' ' + f1(wy0) + 'a' + WX_SNOW_R + ' ' + WX_SNOW_R + ' 0 1 0 ' + f1(WX_SNOW_R * 2) + ' 0a' + WX_SNOW_R + ' ' + WX_SNOW_R + ' 0 1 0 ' + f1(-WX_SNOW_R * 2) + ' 0Z', fill: '#ffffff' });
      }
    }
    const tint = fmt >= 0 && dtm >= 0 ? SCENE_TIMES[dtm] : fmt >= 0 && dwx === WX_CLOUD ? TINT_CLOUD : SCENE_TIMES[TIME_NOON];
    const objs = [];
    const OB_PAD = 6, OB_GAP = 4, OB_LIFT = 0.17, OB_SIZE = 0.78, OB_BOX = 100, OB_MIN = 0.11;
    const picks = fmt < 0 ? [] : OBJS.filter((o, i) => dob[i]);
    const pSpan = wsum * fit * 0.8, pL = X + PW / 2 - pSpan / 2, pR = X + PW / 2 + pSpan / 2;
    const nL = Math.ceil(picks.length / 2), nR = picks.length - nL;
    const roomL = pL - OB_GAP - X - OB_PAD, roomR = X + PW - OB_PAD - pR - OB_GAP;
    const besides = kinds.length > 0 && picks.length > 0 && roomL / nL >= PW * OB_MIN && (nR === 0 || roomR / nR >= PW * OB_MIN);
    const rows = besides ? [[X + OB_PAD, pL - OB_GAP, picks.slice(0, nL)], [pR + OB_GAP, X + PW - OB_PAD, picks.slice(nL)]] : [[X + OB_PAD, X + PW - OB_PAD, picks]];
    rows.forEach(([x0, x1, list]) => {
      if (!list.length) return;
      const ws = list.map((o) => PW * o[4] * OB_SIZE), room = x1 - x0;
      const k = Math.min(1, (room - OB_GAP * (list.length - 1)) / ws.reduce((a, w) => a + w, 0)), slot = room / list.length;
      list.forEach((o, j) => { const w = ws[j] * k, sc = w / OB_BOX, ox = x0 + slot * (j + 0.5) - w / 2; objs.push({ d: o[2], fill: mono(o[3], '#a9a6a0'), stroke: tc[1], sw: f1(1.2 / sc), tf: 'translate(' + f1(ox) + ' ' + f1(base - PH * OB_LIFT - w) + ') scale(' + sc.toFixed(3) + ')' }); });
    });
    const dp = {
      bg, objs, wx: wxs, tint: tint[4] === TINT_NONE ? TINT_NONE : mono(tint[4], TINT_GRAY), tintO: String(tint[5]), blurStd: BLUR_STD, bgFx: fmt >= 0 && (dfx === FX_BLUR || dfx === FX_BOKEH) ? BLUR_REF : null,
      px: f1(ppx), py: f1(ppy), pw: pp[0], ph: pp[1], paper: fmt >= 0 ? '#fbfaf6' : 'none', edge: fmt >= 0 ? 'rgba(0,0,0,.18)' : 'var(--mu)', dash: fmt >= 0 ? '0' : '5 4',
      empty: kinds.length === 0, hasFmt: fmt >= 0, fmt: fmt >= 0 ? QUOTES.drawing.steps[0][3][fmt][0] + MID_DOT + QUOTES.drawing.steps[0][3][fmt][1] : '',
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
      body, m3T, m3M, q_tattoo: [qT], q_drawing: [qD], dp, q_merch: [qM],
      rootStyle, palettes, fonts, layouts, devices, groups, s, count, paths, sim, navLinks,
      navMain: seq.filter((id) => ['tattoo', 'drawing', 'merch', 'about', 'contact'].indexOf(id) >= 0 && s[id].show).map((id) => ({ t: NAVL[id], href: SEC_HASH + id })),
      brand: BRAND, brandSub: BRAND_SUB, igUrl: IG_URL, waUrl: waLink(WA_BOOK), ctWaUrl: waLink(WA_BOOK + WA_BOOK_SEP + CT_SERVICES[S.ctS || 0]),
      fixedTop: [item('nav', null, 0, 1)], fixedBottom: [item('footer', null, 0, 1)],
      fab: (() => { const tabs = [['vista', 'Vista'], ['esq', 'Esqueleto'], ['tema', 'Tema'], ['fuente', 'Fuente'], ['est', 'Estructura']], cur = S.ft || 'vista', o = { open: !!S.fab, closed: !S.fab, a: S.fab ? 'true' : 'false', toggle: () => this.setState({ fab: !S.fab }), tabs: tabs.map((t) => ({ t: t[1], on: t[0] === cur ? 'true' : 'false', pick: () => this.setState({ ft: t[0] }) })) }; tabs.forEach((t) => { o[t[0]] = t[0] === cur; }); return o; })(),
      ctChips: CT_SERVICES.map((t, i) => ({ t, on: (S.ctS || 0) === i ? 'true' : 'false', pick: () => this.setState({ ctS: i }) })),
      ctDate: (S.ctS || 0) === 0 ? { l: 'Fecha preferida para tu sesión', tat: true, del: false } : { l: '¿Para cuándo lo necesitas?', tat: false, del: true },
      ctDel: ['En el estudio', 'A domicilio', 'Envío', 'Punto medio'].map((t, i) => ({ t, on: (S.ctD || 0) === i ? 'true' : 'false', pick: () => this.setState({ ctD: i }) })),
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
      mural: GAL_KEYS.reduce((o, k) => { o[k] = GAL_ITEMS[k].slice(0, MURAL_N).map((it, i) => ({ t: it.t, st: it.src ? MURAL_BG + it.src + MURAL_BG_END : '', open: (e) => window.rmGallery.open(GAL_TITLES[k], GAL_ITEMS[k], i, e.currentTarget) })); return o; }, {}),
      gal: GAL_KEYS.reduce((o, k) => { o[k] = { open: (e) => window.rmGallery.open(GAL_TITLES[k], GAL_ITEMS[k], window.rmGallery.GRID, e.currentTarget) }; return o; }, {}),
      qOpen: ['tattoo', 'drawing', 'merch'].reduce((o, k) => { const on = !!(S.qo || {})[k]; const flip = () => this.setState({ qo: Object.assign({}, S.qo || {}, { [k]: !on }) }); o[k] = { on, closed: !on, t: Q_OPEN_T, closeT: Q_CLOSE_T,
        open: (e) => { const sc = e.currentTarget.closest(Q_SECTION); this._qY = Object.assign({}, this._qY, { [k]: window.scrollY }); flip(); requestAnimationFrame(() => { const q = sc && sc.querySelector(Q_PANEL); if (q) q.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); },
        close: (e) => { const sc = e.currentTarget.closest(Q_SECTION); flip(); requestAnimationFrame(() => requestAnimationFrame(() => { if (!sc) return; const y = (this._qY || {})[k]; if (y == null) jumpTo(sc, JUMP_BEHAVIOR); else window.scrollTo({ top: y, behavior: JUMP_BEHAVIOR }); const b = sc.querySelector(Q_OPEN_BTN); if (b) b.focus({ preventScroll: true }); })); } }; return o; }, {}),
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
