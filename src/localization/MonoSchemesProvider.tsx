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
  agentStatus: { group: string; stop: string; thinking: string; tool: string; approval: string; streaming: string; stopped: string; error: string };
  agentThread: { title: string; close: string; conversation: string };
  composer: { placeholder: string; busy: string; listening: string; transcription: string; message: string; attach: string; endVoice: string; startVoice: string; stop: string; send: string; sendHint: string; lineHint: string; stopHint: string; voiceNote: string; remove: (name: string) => string };
  suggestions: { group: string };
  messageActions: { copyAnswer: string; retry: string; good: string; bad: string; edit: string; copyMessage: string };
  message: { you: string; agent: string };
  approvalRequest: { allow: string; deny: string; edit: string; allowed: (title: string) => string; denied: (title: string) => string };
  toolCall: { running: string; done: string; error: string; input: string };
  codeBlock: { copy: string; copied: string; failed: string; copiedStatus: string; failedStatus: string; example: string };
  formCombobox: { search: string; loading: string };
  tagGroup: { list: string; less: string; more: (count: number) => string; lessAria: string };
  pagination: { nav: string; pages: string; previous: string; next: string; page: (page: number) => string; current: (page: number) => string };
  ratingInput: { label: string; levels: readonly string[]; score: (score: number, level: string) => string };
  mediaCard: { useVoice: string };
  announcementBar: { announcement: string; dismiss: string; learnMore: string };
  formPassword: { placeholder: string; show: string; hide: string };
  formDate: { chooseDate: string };
  calendar: { previousMonth: string; nextMonth: string };
  commandPalette: { placeholder: string; cancel: string; commands: string; dialog: string; loading: string; empty: string; trySearch: string; navigate: string; open: string; close: string; results: (count: number) => string };
  gallery: { viewAll: (count: number) => string; openPhoto: (index: number, total: number, alt: string) => string };
  cookieConsent: { title: string; message: string; policy: string; customize: string; rejectAll: string; acceptAll: string; alwaysOn: string; preferences: string; close: string; save: string };
  image: { placeholder: string };
  formNumber: { decrease: string; increase: string };
  formSelect: { noOptions: string };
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
  galleryViewer: { dialog: string; close: string; previous: string; next: string; thumbnails: string; showPhoto: (index: number, alt: string) => string };
  map: { controls: string; zoomIn: string; zoomOut: string; attribution: string };
  appHeader: { openMenu: string; closeMenu: string };
  rating: RatingLabels;
  themeSwitcher: ThemeSwitcherLabels;
}

export type PartialLabels = { [Group in keyof Labels]?: Partial<Labels[Group]> };

export const labels: Record<'en' | 'es', Labels> = {
  en: {
    agentStatus: { group: "Agent status", stop: "Stop", thinking: "Thinking…", tool: "Using a tool…", approval: "Waiting for your approval", streaming: "Writing…", stopped: "Stopped", error: "Something went wrong. Try again." },
    agentThread: { title: "Assistant", close: "Close assistant", conversation: "Conversation" },
    composer: { placeholder: "Ask anything…", busy: "Agent is answering…", listening: "Listening… speak normally", transcription: "Live transcription", message: "Message the agent", attach: "Attach file", endVoice: "End voice", startVoice: "Start voice input", stop: "Stop generating", send: "Send message", sendHint: "to send ·", lineHint: "for a new line", stopHint: "to stop", voiceNote: "Voice stays on until you end it. Everything you say is written in the thread.", remove: name => `Remove ${name}` },
    suggestions: { group: "Suggested messages" },
    messageActions: { copyAnswer: "Copy response", retry: "Retry response", good: "Good response", bad: "Bad response", edit: "Edit message", copyMessage: "Copy message" },
    message: { you: "You", agent: "Agent" },
    approvalRequest: { allow: "Allow", deny: "Deny", edit: "Edit first", allowed: title => `You allowed: ${title}`, denied: title => `You denied: ${title}` },
    toolCall: { running: "Running", done: "Done", error: "Failed", input: "Input" },
    codeBlock: { copy: "Copy", copied: "Copied", failed: "Copy failed", copiedStatus: "Copied to clipboard", failedStatus: "Unable to copy code", example: "Code example" },
    formCombobox: { search: "Search", loading: "Loading…" },
    tagGroup: { list: "Tags", less: "Show less", more: count => `Show ${count} more tags`, lessAria: "Show fewer tags" },
    pagination: { nav: "Pagination", pages: "Pages", previous: "Prev", next: "Next", page: page => `Go to page ${page}`, current: page => `Page ${page}, current page` },
    ratingInput: { label: "Rating", levels: ["Poor", "Fair", "Good", "Very good", "Excellent"], score: (score, level) => `${score} ${score === 1 ? "star" : "stars"}, ${level}` },
    mediaCard: { useVoice: "Use this voice" },
    announcementBar: { announcement: "Announcement", dismiss: "Dismiss announcement", learnMore: "Learn more" },
    formPassword: { placeholder: "Password", show: "Show password", hide: "Hide password" },
    formDate: { chooseDate: "Choose date" },
    calendar: { previousMonth: "Previous month", nextMonth: "Next month" },
    commandPalette: { placeholder: "Search commands", cancel: "Cancel", commands: "Commands", dialog: "Command palette", loading: "Loading results", empty: "No results", trySearch: "Try a different search.", navigate: "navigate", open: "open", close: "close", results: count => `${count} results` },
    gallery: { viewAll: count => `View all ${count} photos`, openPhoto: (index, total, alt) => `Open photo ${index} of ${total}: ${alt}` },
    cookieConsent: { title: "We use cookies", message: "Choose which cookies to allow.", policy: "Cookie policy", customize: "Customize", rejectAll: "Reject all", acceptAll: "Accept all", alwaysOn: "Always on", preferences: "Cookie preferences", close: "Close preferences", save: "Save preferences" },
    image: { placeholder: "Image placeholder" },
    formNumber: { decrease: "Decrease", increase: "Increase" },
    formSelect: { noOptions: "No options" },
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
    galleryViewer: { dialog: "Photo gallery", close: "Close gallery", previous: "Previous photo", next: "Next photo", thumbnails: "Choose a photo", showPhoto: (index, alt) => `Show photo ${index}: ${alt}` },
    map: { controls: "Map controls", zoomIn: "Zoom in", zoomOut: "Zoom out", attribution: "Map data © provider" },
    appHeader: { openMenu: "Open menu", closeMenu: "Close menu" },
    rating: {
      count: count => `${count} reviews`,
      summary: (value, count) => `${value} out of 5${count === undefined ? '' : `, ${count} reviews`}`,
    },
    themeSwitcher: { light: 'Light', dark: 'Dark', system: 'System', label: 'Color theme' },
  },
  es: {
    agentStatus: { group: "Estado del agente", stop: "Detener", thinking: "Pensando…", tool: "Usando una herramienta…", approval: "Esperando tu aprobación", streaming: "Escribiendo…", stopped: "Detenido", error: "Algo ha ido mal. Inténtalo de nuevo." },
    agentThread: { title: "Asistente", close: "Cerrar asistente", conversation: "Conversación" },
    composer: { placeholder: "Pregunta lo que quieras…", busy: "El agente está respondiendo…", listening: "Escuchando… habla con normalidad", transcription: "Transcripción en directo", message: "Escribe al agente", attach: "Adjuntar archivo", endVoice: "Terminar voz", startVoice: "Iniciar entrada de voz", stop: "Detener generación", send: "Enviar mensaje", sendHint: "para enviar ·", lineHint: "para una línea nueva", stopHint: "para detener", voiceNote: "La voz sigue activa hasta que la desactives. Lo que digas se transcribe en el hilo.", remove: name => `Quitar ${name}` },
    suggestions: { group: "Mensajes sugeridos" },
    messageActions: { copyAnswer: "Copiar respuesta", retry: "Reintentar respuesta", good: "Buena respuesta", bad: "Mala respuesta", edit: "Editar mensaje", copyMessage: "Copiar mensaje" },
    message: { you: "Tú", agent: "Agente" },
    approvalRequest: { allow: "Permitir", deny: "Denegar", edit: "Editar primero", allowed: title => `Has permitido: ${title}`, denied: title => `Has denegado: ${title}` },
    toolCall: { running: "En curso", done: "Completado", error: "Fallido", input: "Entrada" },
    codeBlock: { copy: "Copiar", copied: "Copiado", failed: "Error al copiar", copiedStatus: "Copiado al portapapeles", failedStatus: "No se pudo copiar el código", example: "Ejemplo de código" },
    formCombobox: { search: "Buscar", loading: "Cargando…" },
    tagGroup: { list: "Etiquetas", less: "Ver menos", more: count => `Ver ${count} etiquetas más`, lessAria: "Ver menos etiquetas" },
    pagination: { nav: "Paginación", pages: "Páginas", previous: "Anterior", next: "Siguiente", page: page => `Ir a la página ${page}`, current: page => `Página ${page}, actual` },
    ratingInput: { label: "Valoración", levels: ["Muy mala", "Mala", "Buena", "Muy buena", "Excelente"], score: (score, level) => `${score} ${score === 1 ? "estrella" : "estrellas"}, ${level}` },
    mediaCard: { useVoice: "Usar esta voz" },
    announcementBar: { announcement: "Aviso", dismiss: "Descartar aviso", learnMore: "Más información" },
    formPassword: { placeholder: "Contraseña", show: "Mostrar contraseña", hide: "Ocultar contraseña" },
    formDate: { chooseDate: "Elegir fecha" },
    calendar: { previousMonth: "Mes anterior", nextMonth: "Mes siguiente" },
    commandPalette: { placeholder: "Buscar comandos", cancel: "Cancelar", commands: "Comandos", dialog: "Paleta de comandos", loading: "Cargando resultados", empty: "Sin resultados", trySearch: "Prueba otra búsqueda.", navigate: "navegar", open: "abrir", close: "cerrar", results: count => `${count} resultados` },
    gallery: { viewAll: count => `Ver las ${count} fotos`, openPhoto: (index, total, alt) => `Abrir foto ${index} de ${total}: ${alt}` },
    cookieConsent: { title: "Usamos cookies", message: "Elige qué cookies quieres permitir.", policy: "Política de cookies", customize: "Personalizar", rejectAll: "Rechazar todo", acceptAll: "Aceptar todo", alwaysOn: "Siempre activas", preferences: "Preferencias de cookies", close: "Cerrar preferencias", save: "Guardar preferencias" },
    image: { placeholder: "Imagen de ejemplo" },
    formNumber: { decrease: "Disminuir", increase: "Aumentar" },
    formSelect: { noOptions: "Sin opciones" },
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
    galleryViewer: { dialog: "Galería de fotos", close: "Cerrar galería", previous: "Foto anterior", next: "Foto siguiente", thumbnails: "Elegir una foto", showPhoto: (index, alt) => `Mostrar foto ${index}: ${alt}` },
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
