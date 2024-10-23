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
  paddingTop: 'var(--epods--space-inset-xs2)',
  paddingBottom: 'var(--epods--space-inset-xs2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-m)',
} as StyleObject;

export const leftBarStyles = {
  flexGrow: '0',
  backgroundColor: 'var(--epods--color-corporate-brand-red)',
  width: '100%',
  height: 'var(--epods--space-inset-xxs)',
} as StyleObject;

export const rightSectionStyles = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100%',
  flexGrow: '1',
} as StyleObject;

export const rightContentStyles = {
  flexGrow: '1',
  paddingTop: 'var(--epods--space-inset-xs2)',
  paddingBottom: 'var(--epods--space-inset-xs2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  paddingRight: 'var(--epods--space-inset-m)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
} as StyleObject;

export const rightBarStyles = {
  flexGrow: '0',
  backgroundColor: 'var(--epods--color-corporate-brand-grey)',
  width: '100%',
  height: 'var(--epods--space-inset-xxs)',
} as StyleObject;

export const rightButtonsStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-xs2)',
} as StyleObject;

export const rightDesktopButtonsStyles = {
  display: 'none',
  '@media screen and (min-width: 768px)': rightButtonsStyles,
} as StyleObject;
