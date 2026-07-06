export const lightTheme = {
  primary: '#2563EB',     // Azul fuerte
  secondary: '#10B981',   // Verde esmeralda
  tertiary: '#8B5CF6',    // Morado sutil
  
  background: '#F3F4F6',  // Gris muy claro para el fondo
  surface: '#FFFFFF',     // Blanco puro para las tarjetas/paneles
  
  text: '#111827',        // Casi negro
  textMuted: '#6B7280',   // Gris medio
  
  error: '#EF4444',
  success: '#22C55E',
  warning: '#c5c222',
};

export const darkTheme = {
...lightTheme, 
  background: '#111827',  // Casi negro para el fondo global
  surface: '#1F2937',     // Gris oscuro para separar los paneles del fondo
  text: '#F9FAFB',        // Casi blanco
  textMuted: '#9CA3AF',   // Gris claro

};

export const redTheme = {
  ...lightTheme,
  primary: '#EF4444',     // Rojo principal
  secondary: '#F59E0B',   // Naranja/Amarillo de apoyo
  tertiary: '#EC4899',    // Rosa sutil

};

export const darkRedTheme = {
  ...darkTheme,
  primary: '#F87171',     // Rojo más vibrante para contrastar en oscuro
  secondary: '#FBBF24',   
  tertiary: '#F472B6',
};


// /src/web-theme-app/theme/theme.ts

// --- AZUL ---
export const blueTheme = {
  primary: '#2563EB', secondary: '#10B981', tertiary: '#8B5CF6',
  background: '#F3F4F6', surface: '#FFFFFF',
  text: '#111827', textMuted: '#6B7280',
  error: '#EF4444', success: '#22C55E',
};
export const darkBlueTheme = {
  primary: '#3B82F6', secondary: '#34D399', tertiary: '#A78BFA',
  background: '#111827', surface: '#1F2937',
  text: '#F9FAFB', textMuted: '#9CA3AF',
  error: '#F87171', success: '#4ADE80',
};

// --- VERDE ---
export const greenTheme = {
  ...lightTheme,
  primary: '#059669', secondary: '#2563EB', tertiary: '#D97706',

};
export const darkGreenTheme = {
  ...darkTheme,
  primary: '#10B981', secondary: '#60A5FA', tertiary: '#FBBF24',

};

// --- AMARILLO ---
export const yellowTheme = {
  primary: '#CA8A04', secondary: '#EA580C', tertiary: '#7C3AED',
  background: '#FEFCE8', surface: '#FFFFFF',
  text: '#713F12', textMuted: '#A16207',
  error: '#B91C1C', success: '#15803D',
};
export const darkYellowTheme = {
  primary: '#FACC15', secondary: '#FB923C', tertiary: '#A78BFA',
  background: '#713F12', surface: '#854D0E',
  text: '#FEFCE8', textMuted: '#FDE68A',
  error: '#F87171', success: '#4ADE80',
};

// --- NARANJA ---
export const orangeTheme = {
  primary: '#EA580C', secondary: '#0891B2', tertiary: '#DB2777',
  background: '#FFF7ED', surface: '#FFFFFF',
  text: '#7C2D12', textMuted: '#C2410C',
  error: '#B91C1C', success: '#15803D',
};
export const darkOrangeTheme = {
  primary: '#FB923C', secondary: '#22D3EE', tertiary: '#F472B6',
  background: '#7C2D12', surface: '#9A3412',
  text: '#FFF7ED', textMuted: '#FFEDD5',
  error: '#F87171', success: '#4ADE80',
};

// --- MORADO ---
export const purpleTheme = {
  primary: '#7C3AED', secondary: '#DB2777', tertiary: '#0891B2',
  background: '#F5F3FF', surface: '#FFFFFF',
  text: '#4C1D95', textMuted: '#6D28D9',
  error: '#B91C1C', success: '#15803D',
};
export const darkPurpleTheme = {
  primary: '#A78BFA', secondary: '#F472B6', tertiary: '#22D3EE',
  background: '#4C1D95', surface: '#5B21B6',
  text: '#F5F3FF', textMuted: '#DDD6FE',
  error: '#F87171', success: '#4ADE80',
};

// --- LAVANDA ---
export const lavenderTheme = {
  primary: '#6D28D9', secondary: '#4F46E5', tertiary: '#9333EA',
  background: '#EDE9FE', surface: '#FFFFFF',
  text: '#4C1D95', textMuted: '#7C3AED',
  error: '#B91C1C', success: '#15803D',
};
export const darkLavenderTheme = {
  primary: '#C4B5FD', secondary: '#818CF8', tertiary: '#D8B4FE',
  background: '#2E1065', surface: '#4C1D95',
  text: '#EDE9FE', textMuted: '#DDD6FE',
  error: '#F87171', success: '#4ADE80',
};

// --- GRIS (NEUTRAL) ---
export const grayTheme = {
  primary: '#4B5563', secondary: '#9CA3AF', tertiary: '#6B7280',
  background: '#F3F4F6', surface: '#FFFFFF',
  text: '#1F2937', textMuted: '#6B7280',
  error: '#DC2626', success: '#059669',
};
export const darkGrayTheme = {
  primary: '#9CA3AF', secondary: '#4B5563', tertiary: '#6B7280',
  background: '#111827', surface: '#1F2937',
  text: '#F9FAFB', textMuted: '#9CA3AF',
  error: '#F87171', success: '#34D399',
};