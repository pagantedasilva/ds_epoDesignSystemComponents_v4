import { StyleObject } from 'styletron-react';

export const rootStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'row', // Cambiado de string genérico a valor específico
  borderRadius: 'var(--epods--landscapecard-radius)',
  border: '1px solid var(--epods--landscapecard-border-color)',
  fontSize: '14px',
  lineHeight: '0px',
};

export const getThemebackground = (theme: string): StyleObject => {
  return { backgroundColor: 'transparent' };
};

export const imageRootStyles: StyleObject = {
  flex: '50%',
  alignItems: 'center',
  borderTop: '1px solid var(--epods--landscapecard-border-color)',
  maxWidth: '200px',
};

export const preHeaderRootStyles: StyleObject = {
  // lineHeight: '24px',
};

export const headerRootStyles: StyleObject = {
  display: 'flex',
  fontSize: 'var(--epods--landscapecard-header-font-size)',
  paddingBottom: 'var(--epods--landscapecard-header-padding-bottom)',
  marginBottom: 'var(--epods--landscapecard-header-margin-bottom)',
  // lineHeight: '24px',
};

export const buttonsRootStyles: StyleObject = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '15px',
  paddingTop: '48px',
  paddingBottom: 'var(--epods--landscapecard-padding-bottom)',
};

export const contentRootStyles: StyleObject = {
  padding: '24px',
};

export const imageLargeStyles: StyleObject = {
  width: '703px',
};

export const contentLargeStyles: StyleObject = {
  width: '497px',
};

export const imageMediumStyles: StyleObject = {
  width: '550px',
};

export const contentMediumStyles: StyleObject = {
  width: '410px',
};