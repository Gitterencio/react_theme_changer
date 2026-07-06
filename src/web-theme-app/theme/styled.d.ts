import 'styled-components/native';

declare module 'styled-components/native' {
  export interface DefaultTheme {
    // Colores de Acento (Botones, íconos activos, etc.)
    primary: string;
    secondary: string;
    tertiary: string;
    
    // Colores de Estructura
    background: string;   // El fondo principal de la app
    surface: string;      // Fondos de tarjetas, paneles laterales, modales
    
    // Colores de Texto
    text: string;         // Texto principal (títulos, párrafos)
    textMuted: string;    // Texto secundario (fechas, descripciones sutiles)
    
    // Colores de Estado
    error: string;        // Alertas, botones de eliminar
    success: string;  // Confirmaciones   
    warning: string ;
    info: string;
    disabled: string;
  }
}

import React from 'react';
import styled from 'styled-components/native';

// Usamos 'background' para la pantalla y 'surface' para el panel
const AppWrapper = styled.View`
  flex: 1;
  background-color: ${(props) => props.theme.background};
  padding: 20px;
`;

const ChatCard = styled.View`
  background-color: ${(props) => props.theme.surface};
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 12px;
`;

const ContactName = styled.Text`
  color: ${(props) => props.theme.text};
  font-size: 18px;
  font-weight: bold;
`;

const LastMessage = styled.Text`
  color: ${(props) => props.theme.textMuted};
  font-size: 14px;
`;

// Botones usando los colores de acento
const PrimaryButton = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.primary};
  padding: 12px;
  border-radius: 8px;
`;

const SecondaryButton = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.secondary};
  padding: 12px;
  border-radius: 8px;
`;