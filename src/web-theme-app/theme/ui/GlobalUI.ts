// /src/web-theme-app/components/ui/GlobalUI.ts
import styled from 'styled-components/native';

export const GlobalContainer = styled.View`
  flex: 1;
  padding: 16px;
  background-color: ${(props) => props.theme.background};
`;


export const GlobalTitle = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
`;

export const GlobalButton = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.primary};
  padding: 12px;
  border-radius: 8px;
  align-items: center;
`;
export const SecondaryButton = styled(GlobalButton)`
  background-color: ${(props) => props.theme.secondary};
`;
export const DangerButton = styled(GlobalButton)`
  background-color: ${(props) => props.theme.error};
`;

export const GlobalButtonText = styled.Text`
  color: #FFFFFF;
  font-weight: 600;
`;