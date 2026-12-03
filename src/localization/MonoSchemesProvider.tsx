import { createContext, useContext, type ReactNode } from 'react';

export interface RatingLabels {
  count: (count: string) => string;
  summary: (value: string, count?: string) => string;
}

export interface ThemeSwitcherLabels {
  light: string;
  dark: string;
  system: string;
  label: string;
}

export interface Labels {
  selection: { label: string };
  action: { button: string; link: string };
  table: { name: string; search: string; selected: (count: number, locale: string) => string; clearSelection: string; selectRows: string; selectAll: string; selectRow: (row: number, locale: string) => string; noResults: string; noData: string; adjustSearch: string; nothing: string; clearSearch: string; loading: string; rows: string; pages: string; range: (start: number, end: number, total: number, locale: string) => string };
  formInput: { placeholder: string; protocol: string; input: string };
  formTextarea: { placeholder: string };
  formSearch: { placeholder: string };
  searchTrigger: { placeholder: string };
  formMultiSelect: { placeholder: string };
  formFileUpload: { choose: string; upload: string; drop: string };
  chip: { remove: string };
  formColorField: { choose: (label: string) => string };
  drawer: { close: string };
  confirmDialog: { cancel: string; typeToConfirm: (text: string) => string; error: string };
  logo: { name: string };
  agentStatus: { group: string; stop: string; thinking: string; tool: string; approval: string; streaming: string; stopped: string; error: string };
  agentThread: { title: string; close: string; conversation: string };
  composer: { placeholder: string; busy: string; listening: string; transcription: string; message: string; attach: string; endVoice: string; startVoice: string; stop: string; send: string; sendHint: string; lineHint: string; stopHint: string; voiceNote: string; voiceActive: string; remove: (name: string) => string };
  suggestions: { group: string };
  messageActions: { copyAnswer: string; retry: string; good: string; bad: string; edit: string; copyMessage: string };
  message: { you: string; agent: string };
  approvalRequest: { allow: string; deny: string; edit: string; allowed: (title: string) => string; denied: (title: string) => string };
  toolCall: { running: string; done: string; error: string; input: string };
  codeBlock: { copy: string; copied: string; failed: string; copiedStatus: string; failedStatus: string; example: string };
  formCombobox: { search: string; loading: string; empty: (query: string) => string; results: (count: number, locale: string) => string; updating: (count: number, locale: string) => string };
  tagGroup: { list: string; less: string; more: (count: number) => string; lessAria: string };
  pagination: { nav: string; pages: string; previous: string; next: string; page: (page: number, locale?: string, label?: string) => string; current: (page: number, locale?: string, label?: string) => string };
  ratingInput: { label: string; levels: readonly string[]; score: (score: number, level: string) => string };
  mediaCard: { useVoice: string };
  announcementBar: { announcement: string; dismiss: string; learnMore: string };
  formPassword: { placeholder: string; show: string; hide: string };
  formDate: { chooseDate: string };
  calendar: { previousMonth: string; nextMonth: string };
  commandPalette: { placeholder: string; cancel: string; commands: string; dialog: string; loading: string; empty: string; trySearch: string; navigate: string; open: string; close: string; results: (count: number) => string };
  gallery: { viewAll: (count: number, locale?: string) => string; openPhoto: (index: number, total: number, alt: string, locale?: string) => string };
  cookieConsent: { title: string; message: string; policy: string; customize: string; rejectAll: string; acceptAll: string; alwaysOn: string; preferences: string; close: string; save: string };
  image: { placeholder: string };
  formNumber: { decrease: string; increase: string };
  formSelect: { noOptions: string; placeholder: string };
  formTime: { chooseTime: string; hours: string; minutes: string };
  breadcrumb: { nav: string };
  footer: { footer: string };
  nav: { nav: string };
  sideNav: { side: string };
  megaMenu: { mega: string };
  modal: { close: string };
  toast: { close: string };
  banner: { close: string };
  spinner: { loading: string; visible: string };
  galleryViewer: { dialog: string; close: string; previous: string; next: string; thumbnails: string; showPhoto: (index: number, alt: string, locale?: string) => string };
  map: { controls: string; zoomIn: string; zoomOut: string; attribution: string };
  appHeader: { openMenu: string; closeMenu: string };
  rating: RatingLabels;
  themeSwitcher: ThemeSwitcherLabels;
}

export type PartialLabels = { [Group in keyof Labels]?: Partial<Labels[Group]> };

const format = (value: number, locale = 'en') => new Intl.NumberFormat(locale).format(value);

export const labels: Record<'en' | 'es', Labels> = {
  en: {
    selection: { label: 'Label' },
    action: { button: 'Button', link: 'Link' },
    table: {
      name: 'Data table', search: 'Search', selected: (count, locale) => `${format(count, locale)} selected`,
      clearSelection: 'Clear selection', selectRows: 'Select rows', selectAll: 'Select all rows on this page',
      selectRow: (row, locale) => `Select row ${format(row, locale)}`,
      noResults: 'No results', noData: 'No data', adjustSearch: 'Try changing or clearing your search.',
      nothing: 'There is nothing to show yet.', clearSearch: 'Clear search', loading: 'Loading rows',
      rows: 'Rows per page', pages: 'Table pages',
      range: (start, end, total, locale) => `${format(start, locale)}–${format(end, locale)} of ${format(total, locale)}`,
    },
    formInput: { placeholder: "Placeholder", protocol: "protocol", input: "Input" },
    formTextarea: { placeholder: "Text" },
    formSearch: { placeholder: "Search" },
    searchTrigger: { placeholder: "Search" },
    formMultiSelect: { placeholder: "Select" },
    formFileUpload: { choose: "Choose file", upload: "Click to upload", drop: "or drag and drop" },
    chip: { remove: "Remove" },
    formColorField: { choose: label => `Choose ${label} color` },
    drawer: { close: "Close" },
    confirmDialog: { cancel: "Cancel", typeToConfirm: text => `Type “${text}” to confirm`, error: "Couldn’t complete the action. Try again." },
    logo: { name: "Logo" },
    agentStatus: { group: "Agent status", stop: "Stop", thinking: "Thinking…", tool: "Using a tool…", approval: "Waiting for your approval", streaming: "Writing…", stopped: "Stopped", error: "Something went wrong. Try again." },
    agentThread: { title: "Assistant", close: "Close assistant", conversation: "Conversation" },
    composer: { placeholder: "Ask anything…", busy: "Agent is answering…", listening: "Listening… speak normally", transcription: "Live transcription", message: "Message the agent", attach: "Attach file", endVoice: "End voice", startVoice: "Start voice input", stop: "Stop generating", send: "Send message", sendHint: "to send ·", lineHint: "for a new line", stopHint: "to stop", voiceNote: "Voice stays on until you end it. Everything you say is written in the thread.", voiceActive: "Voice input active", remove: name => `Remove ${name}` },
    suggestions: { group: "Suggested messages" },
    messageActions: { copyAnswer: "Copy response", retry: "Retry response", good: "Good response", bad: "Bad response", edit: "Edit message", copyMessage: "Copy message" },
    message: { you: "You", agent: "Agent" },
    approvalRequest: { allow: "Allow", deny: "Deny", edit: "Edit first", allowed: title => `You allowed: ${title}`, denied: title => `You denied: ${title}` },
    toolCall: { running: "Running", done: "Done", error: "Failed", input: "Input" },
    codeBlock: { copy: "Copy", copied: "Copied", failed: "Copy failed", copiedStatus: "Copied to clipboard", failedStatus: "Unable to copy code", example: "Code example" },
    formCombobox: { search: "Search", loading: "Loading…",
      empty: query => `No matches for “${query}”`,
      results: (count, locale) => `${format(count, locale)} ${count === 1 ? 'result' : 'results'}`,
      updating: (count, locale) => count ? `Loading results; showing ${format(count, locale)} previous results` : 'Loading results', },
    tagGroup: { list: "Tags", less: "Show less", more: count => `Show ${count} more tags`, lessAria: "Show fewer tags" },
    pagination: { nav: "Pagination", pages: "Pages", previous: "Prev", next: "Next", page: (page, locale, label) => `Go to page ${label ?? format(page, locale)}`, current: (page, locale, label) => `Page ${label ?? format(page, locale)}, current page` },
    ratingInput: { label: "Rating", levels: ["Poor", "Fair", "Good", "Very good", "Excellent"], score: (score, level) => `${score} ${score === 1 ? "star" : "stars"}, ${level}` },
    mediaCard: { useVoice: "Use this voice" },
    announcementBar: { announcement: "Announcement", dismiss: "Dismiss announcement", learnMore: "Learn more" },
    formPassword: { placeholder: "Password", show: "Show password", hide: "Hide password" },
    formDate: { chooseDate: "Choose date" },
    calendar: { previousMonth: "Previous month", nextMonth: "Next month" },
    commandPalette: { placeholder: "Search commands", cancel: "Cancel", commands: "Commands", dialog: "Command palette", loading: "Loading results", empty: "No results", trySearch: "Try a different search.", navigate: "navigate", open: "open", close: "close", results: count => `${count} results` },
    gallery: { viewAll: (count, locale) => `View all ${format(count, locale)} photos`, openPhoto: (index, total, alt, locale) => `Open photo ${format(index, locale)} of ${format(total, locale)}: ${alt}` },
    cookieConsent: { title: "We use cookies", message: "Choose which cookies to allow.", policy: "Cookie policy", customize: "Customize", rejectAll: "Reject all", acceptAll: "Accept all", alwaysOn: "Always on", preferences: "Cookie preferences", close: "Close preferences", save: "Save preferences" },
    image: { placeholder: "Image placeholder" },
    formNumber: { decrease: "Decrease", increase: "Increase" },
    formSelect: { noOptions: "No options", placeholder: "Select" },
    formTime: { chooseTime: "Choose time", hours: "Hours", minutes: "Minutes" },
    breadcrumb: { nav: "Breadcrumb" },
    footer: { footer: "Site footer" },
    nav: { nav: "Main navigation" },
    sideNav: { side: "Side navigation" },
    megaMenu: { mega: "Mega menu" },
    modal: { close: "Close modal" },
    toast: { close: "Close notification" },
    banner: { close: "Close banner" },
    spinner: { loading: "Loading", visible: "Loading..." },
    galleryViewer: { dialog: "Photo gallery", close: "Close gallery", previous: "Previous photo", next: "Next photo", thumbnails: "Choose a photo", showPhoto: (index, alt, locale) => `Show photo ${format(index, locale)}: ${alt}` },
    map: { controls: "Map controls", zoomIn: "Zoom in", zoomOut: "Zoom out", attribution: "Map data © provider" },
    appHeader: { openMenu: "Open menu", closeMenu: "Close menu" },
    rating: {
      count: count => `${count} reviews`,
      summary: (value, count) => `${value} out of 5${count === undefined ? '' : `, ${count} reviews`}`,
    },
    themeSwitcher: { light: 'Light', dark: 'Dark', system: 'System', label: 'Color theme' },
  },
  es: {
    selection: { label: 'Opción' },
    action: { button: 'Botón', link: 'Enlace' },
    table: {
      name: 'Tabla de datos', search: 'Buscar', selected: (count, locale) => `${format(count, locale)} seleccionadas`,
      clearSelection: 'Quitar selección', selectRows: 'Seleccionar filas', selectAll: 'Seleccionar todas las filas de esta página',
      selectRow: (row, locale) => `Seleccionar fila ${format(row, locale)}`,
      noResults: 'Sin resultados', noData: 'Sin datos', adjustSearch: 'Cambia o borra la búsqueda.',
      nothing: 'Todavía no hay nada que mostrar.', clearSearch: 'Borrar búsqueda', loading: 'Cargando filas',
      rows: 'Filas por página', pages: 'Páginas de la tabla',
      range: (start, end, total, locale) => `${format(start, locale)}–${format(end, locale)} de ${format(total, locale)}`,
    },
    formInput: { placeholder: "Escribe aquí", protocol: "protocolo", input: "Campo" },
    formTextarea: { placeholder: "Texto" },
    formSearch: { placeholder: "Buscar" },
    searchTrigger: { placeholder: "Buscar" },
    formMultiSelect: { placeholder: "Seleccionar" },
    formFileUpload: { choose: "Elegir archivo", upload: "Pulsa para subir", drop: "o arrastra y suelta" },
    chip: { remove: "Quitar" },
    formColorField: { choose: label => `Elegir color para ${label}` },
    drawer: { close: "Cerrar" },
    confirmDialog: { cancel: "Cancelar", typeToConfirm: text => `Escribe «${text}» para confirmar`, error: "No se pudo completar la acción. Inténtalo de nuevo." },
    logo: { name: "Logotipo" },
    agentStatus: { group: "Estado del agente", stop: "Detener", thinking: "Pensando…", tool: "Usando una herramienta…", approval: "Esperando tu aprobación", streaming: "Escribiendo…", stopped: "Detenido", error: "Algo ha ido mal. Inténtalo de nuevo." },
    agentThread: { title: "Asistente", close: "Cerrar asistente", conversation: "Conversación" },
    composer: { placeholder: "Pregunta lo que quieras…", busy: "El agente está respondiendo…", listening: "Escuchando… habla con normalidad", transcription: "Transcripción en directo", message: "Escribe al agente", attach: "Adjuntar archivo", endVoice: "Terminar voz", startVoice: "Iniciar entrada de voz", stop: "Detener generación", send: "Enviar mensaje", sendHint: "para enviar ·", lineHint: "para una línea nueva", stopHint: "para detener", voiceNote: "La voz sigue activa hasta que la desactives. Lo que digas se transcribe en el hilo.", voiceActive: "Entrada de voz activa", remove: name => `Quitar ${name}` },
    suggestions: { group: "Mensajes sugeridos" },
    messageActions: { copyAnswer: "Copiar respuesta", retry: "Reintentar respuesta", good: "Buena respuesta", bad: "Mala respuesta", edit: "Editar mensaje", copyMessage: "Copiar mensaje" },
    message: { you: "Tú", agent: "Agente" },
    approvalRequest: { allow: "Permitir", deny: "Denegar", edit: "Editar primero", allowed: title => `Has permitido: ${title}`, denied: title => `Has denegado: ${title}` },
    toolCall: { running: "En curso", done: "Completado", error: "Fallido", input: "Entrada" },
    codeBlock: { copy: "Copiar", copied: "Copiado", failed: "Error al copiar", copiedStatus: "Copiado al portapapeles", failedStatus: "No se pudo copiar el código", example: "Ejemplo de código" },
    formCombobox: { search: "Buscar", loading: "Cargando…",
      empty: query => `Sin coincidencias para «${query}»`,
      results: (count, locale) => `${format(count, locale)} ${count === 1 ? 'resultado' : 'resultados'}`,
      updating: (count, locale) => count ? `Cargando resultados. Se muestran ${format(count, locale)} resultados anteriores` : 'Cargando resultados', },
    tagGroup: { list: "Etiquetas", less: "Ver menos", more: count => `Ver ${count} etiquetas más`, lessAria: "Ver menos etiquetas" },
    pagination: { nav: "Paginación", pages: "Páginas", previous: "Anterior", next: "Siguiente", page: (page, locale, label) => `Ir a la página ${label ?? format(page, locale)}`, current: (page, locale, label) => `Página ${label ?? format(page, locale)}, actual` },
    ratingInput: { label: "Valoración", levels: ["Muy mala", "Mala", "Buena", "Muy buena", "Excelente"], score: (score, level) => `${score} ${score === 1 ? "estrella" : "estrellas"}, ${level}` },
    mediaCard: { useVoice: "Usar esta voz" },
    announcementBar: { announcement: "Aviso", dismiss: "Descartar aviso", learnMore: "Más información" },
    formPassword: { placeholder: "Contraseña", show: "Mostrar contraseña", hide: "Ocultar contraseña" },
    formDate: { chooseDate: "Elegir fecha" },
    calendar: { previousMonth: "Mes anterior", nextMonth: "Mes siguiente" },
    commandPalette: { placeholder: "Buscar comandos", cancel: "Cancelar", commands: "Comandos", dialog: "Paleta de comandos", loading: "Cargando resultados", empty: "Sin resultados", trySearch: "Prueba otra búsqueda.", navigate: "navegar", open: "abrir", close: "cerrar", results: count => `${count} resultados` },
    gallery: { viewAll: (count, locale) => `Ver las ${format(count, locale)} fotos`, openPhoto: (index, total, alt, locale) => `Abrir foto ${format(index, locale)} de ${format(total, locale)}: ${alt}` },
    cookieConsent: { title: "Usamos cookies", message: "Elige qué cookies quieres permitir.", policy: "Política de cookies", customize: "Personalizar", rejectAll: "Rechazar todo", acceptAll: "Aceptar todo", alwaysOn: "Siempre activas", preferences: "Preferencias de cookies", close: "Cerrar preferencias", save: "Guardar preferencias" },
    image: { placeholder: "Imagen de ejemplo" },
    formNumber: { decrease: "Disminuir", increase: "Aumentar" },
    formSelect: { noOptions: "Sin opciones", placeholder: "Seleccionar" },
    formTime: { chooseTime: "Elegir hora", hours: "Horas", minutes: "Minutos" },
    breadcrumb: { nav: "Ruta de navegación" },
    footer: { footer: "Pie del sitio" },
    nav: { nav: "Navegación principal" },
    sideNav: { side: "Navegación lateral" },
    megaMenu: { mega: "Menú" },
    modal: { close: "Cerrar diálogo" },
    toast: { close: "Cerrar notificación" },
    banner: { close: "Cerrar aviso" },
    spinner: { loading: "Cargando", visible: "Cargando…" },
    galleryViewer: { dialog: "Galería de fotos", close: "Cerrar galería", previous: "Foto anterior", next: "Foto siguiente", thumbnails: "Elegir una foto", showPhoto: (index, alt, locale) => `Mostrar foto ${format(index, locale)}: ${alt}` },
    map: { controls: "Controles del mapa", zoomIn: "Acercar", zoomOut: "Alejar", attribution: "Datos del mapa © proveedor" },
    appHeader: { openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
    rating: {
      count: count => `${count} opiniones`,
      summary: (value, count) => `${value} de 5${count === undefined ? '' : `, ${count} opiniones`}`,
    },
    themeSwitcher: { light: 'Claro', dark: 'Oscuro', system: 'Sistema', label: 'Tema de color' },
  },
};

interface Localization {
  locale: string;
  overrides?: PartialLabels;
}

const LocalizationContext = createContext<Localization>({ locale: 'en' });

export interface MonoSchemesProviderProps {
  locale?: string;
  labels?: PartialLabels;
  children: ReactNode;
}

export function MonoSchemesProvider({ locale = 'en', labels: overrides, children }: MonoSchemesProviderProps) {
  return <LocalizationContext.Provider value={{ locale, overrides }}>{children}</LocalizationContext.Provider>;
}

export function useLocale() {
  const { locale } = useContext(LocalizationContext);
  return Intl.NumberFormat.supportedLocalesOf(safeLocale(locale))[0] ?? 'en';
}

function safeLocale(locale: string) {
  try {
    return Intl.getCanonicalLocales(locale)[0] ?? 'en';
  } catch {
    return 'en';
  }
}

export function useLabels<Group extends keyof Labels>(group: Group, overrides?: Partial<Labels[Group]>): Labels[Group] {
  const context = useContext(LocalizationContext);
  const pack = safeLocale(context.locale).split('-')[0] === 'es' ? labels.es : labels.en;
  return { ...labels.en[group], ...pack[group], ...context.overrides?.[group], ...overrides };
}
