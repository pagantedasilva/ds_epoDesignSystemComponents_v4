import { StyletronComponent, styled } from 'styletron-react';

export const HistoryItemWrapper: StyletronComponent<any, any> = styled('div', {
  borderTop: '1px solid var(--epods--color-border-light)',
  borderLeft: '1px solid var(--epods--color-border-light)',
  borderRight: '1px solid var(--epods--color-border-light)',
  paddingTop: '5px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  marginRight: '3px',
  marginLeft: '3px',
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 'var(--epods--line-height-p) !important',
  fontSize: 'var(--epods--font-size-p) !important',
  backgroundColor: 'var(--epods--history-color-bg)',
  bordercolor: 'var(--epods--color-border-light)',
  overflowX: 'auto',
  ':first-child': {
    marginTop: 'var(--epods--space-inset-xs)',
  },
  ':last-child': {
    borderBottom: '1px solid var(--epods--color-border-light)',
  },
});

export const HistoryItemGridWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  flexGrow: 1,
  flexDirection: 'column',
  height: '100%',
});

export const TopContainer: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
});

export const BottomContainer: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: 'auto',
  alignItems: 'center',
  paddingTop: '12px',
  borderTop: '1px solid #dddddd',
});

export const TopLeft: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  minWidth: '150px',
  '.text-bold': {
    fontWeight: '600',
  },
});

export const TopRight: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  justifyContent: 'flex-end',
});

export const BottomRight: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  justifyContent: 'flex-end',
});

export const Comment: StyletronComponent<any, any> = styled('span', () => ({
  display: 'flex',
  flexDirection: 'column',
  WebkitBoxOrient: 'vertical',
  MozBoxOrient: 'vertical',
  msFlexDirection: 'column',
  fontSize: '16px',
  marginTop: '6px',
  whiteSpace: 'pre-wrap',
}));

export const EventDate: StyletronComponent<any, any> = styled('span', {
  fontSize: '16px',
  alignItems: 'center',
  minWidth: 'max-content',
});

export const Name: StyletronComponent<any, any> = styled('span', {
  fontWeight: '600',
  fontSize: '16px',
  marginTop: 'auto',
  marginBottom: 'auto',
});

export const VerticalLineContainer = styled<'div', { $isBlue?: boolean }>('div', ({ $isBlue }) => ({
  position: 'relative',
  paddingLeft: '14px',
  marginLeft: '8px',
  '::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '1px',
    backgroundColor: $isBlue ? 'var(--epods--color-blue-600)' : 'var(--epods--color-grey-300)',
  },
}));
