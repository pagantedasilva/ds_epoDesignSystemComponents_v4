import { StyleObject } from '../../Themes';

export const wrapperStyles = {
  display: 'flex',
  width: '100%',
  backgroundColor: 'var(--epods--color-bg)',
  minHeight: '68px',
} as StyleObject;

export const leftSectionStyles = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100%',
} as StyleObject;

export const leftContentStyles = {
  flexGrow: '1',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '16px',
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
} as StyleObject;

export const leftBarStyles = {
  flexGrow: '0',
  backgroundColor: 'var(--epods--color-corporate-brand-red)',
  width: '100%',
  height: '4px',
} as StyleObject;

export const rightSectionStyles = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100%',
  flexGrow: '1',
} as StyleObject;

export const rightContentStyles = {
  flexGrow: '1',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '16px',
  paddingRight: '16px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
} as StyleObject;

export const rightBarStyles = {
  flexGrow: '0',
  backgroundColor: 'var(--epods--color-corporate-brand-grey)',
  width: '100%',
  height: '4px',
} as StyleObject;

export const rightButtonsStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
} as StyleObject;

export const rightDesktopButtonsStyles = {
  display: 'none',
  '@media screen and (min-width: 768px)': rightButtonsStyles,
} as StyleObject;
