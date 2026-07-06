// Convierte Hexadecimal (#RRGGBB) a HSL
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  hex = hex.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

// Convierte HSL de vuelta a Hexadecimal
function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;

  if (0 <= h && h < 60) { r = c; g = x; b = 0; }
  else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
  else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
  else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
  else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
  else if (300 <= h && h < 360) { r = c; g = 0; b = x; }

  const toHex = (n: number) => {
    const hex = Math.round((n + m) * 255).toString(16);
    return hex.padStart(2, "0");
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * Genera un tema claro dinámico basado en un único color primario.
 */
export function generarThemeClaro(primaryHex: string) {
  const { h } = hexToHsl(primaryHex);

  return {
    primary: primaryHex,
    
    // Secondary: Un gris elegante con un ligero tinte del color primario (15% saturación, 45% brillo)
    secondary: hslToHex(h, 15, 45), 
    
    // Tertiary: Una armonía de color rotando el tono 120 grados en la rueda cromática
    tertiary: hslToHex((h + 120) % 360, 65, 60), 
    
    // Background: Un fondo casi blanco pero impregnado del tono primario (25% saturación, 97% brillo)
    background: hslToHex(h, 25, 97), 
    
    surface: '#FFFFFF', 
    
    // Textos: Tonos oscuros basados en el primario para máxima coherencia visual
    text: hslToHex(h, 30, 10), 
    textMuted: hslToHex(h, 15, 45), 
    
    // Alertas estándar de interfaz (pueden ser fijas o usar también HSL si lo requieres)
    error: '#bb2124',
    success: '#22bb33',
    warning: '#f0ad4e',
    info: '#5bc0de',
    disabled: '#aaaaaa',
  };
}






/**
 * Genera un tema oscuro dinámico basado en un único color primario.
 */
export function generarThemeOscuro(primaryHex: string) {
  const { h } = hexToHsl(primaryHex);

  return {
    // Primary: Mantenemos tu color base (o podrías aumentar un poco su brillo si es muy oscuro)
    primary: primaryHex,
    
    // Secondary: Un tono tintado más claro (65% brillo) para que se lea bien sobre el fondo oscuro
    secondary: hslToHex(h, 20, 65), 
    
    // Tertiary: Armonía rotando 120 grados, con buen brillo para resaltar
    tertiary: hslToHex((h + 120) % 360, 65, 65), 
    
    // Background: Un fondo muy profundo (10% brillo) impregnado de tu color primario (15% saturación)
    background: hslToHex(h, 15, 10), 
    
    // Surface: Un poco más claro que el background (15% brillo) para separar los paneles y tarjetas
    surface: hslToHex(h, 15, 15), 
    
    // Textos: Blancos tintados con tu color para máxima legibilidad y armonía
    text: hslToHex(h, 10, 90), // Casi blanco
    textMuted: hslToHex(h, 15, 60), // Gris medio tintado
    
    // Alertas estándar de interfaz 
    // Nota: En dark mode, a veces es recomendable usar versiones ligeramente más claras/pastel 
    // de las alertas para evitar vibración visual, pero mantenemos tu base:
    error: '#bb2124',
    success: '#22bb33',
    warning: '#f0ad4e',
    info: '#5bc0de',
    disabled: '#555555', // Oscurecido para que no parezca un botón activo en dark mode
  };
}