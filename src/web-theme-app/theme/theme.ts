import { generarThemeClaro, generarThemeOscuro } from "./utilities/theme.generator.utilities";

// Tema Azul (Original)
export const lightThem2 = generarThemeClaro('#2563EB');
export const darkThem2 = generarThemeOscuro('#2563EB');

const defaultColor:string = '#2563EB';
export const themeList: Record<string, string> = {
  "blue": '#2563EB',
  "purple": '#D327F5',
  "green": '#27f527',
  "orange": '#f57627',
};

export function getThemeChange(color: string, dark: boolean) {
  const hexa = themeList[color] || defaultColor;
  console.log(color)
  if (dark) {
    return generarThemeOscuro(hexa); 
  } else {
    return generarThemeClaro(hexa); 
  }
}
