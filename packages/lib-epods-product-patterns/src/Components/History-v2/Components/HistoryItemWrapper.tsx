import { focusRingNoGap } from '@epo/epods-react-components/lib/Themes/base/focusRing';
import { StyletronComponent, styled } from 'styletron-react';

export const HistoryItemWrapper: StyletronComponent<any, any> = styled('div', {
  border: '1px solid var(--epods--color-border-light)',
  borderRadius: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  marginBottom: '5px',
  marginRight: '3px',
  marginLeft: '3px',
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 'var(--epods--line-height-p) !important',
  fontSize: 'var(--epods--font-size-p) !important',
  backgroundColor: 'var(--epods--history-color-bg)',
  bordercolor: 'var(--epods--color-border-light)',
  overflowX: 'auto',
  ':focus-visible': focusRingNoGap,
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
  minWidth: '30px',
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

export const Comment: StyletronComponent<any, any> = styled('span', ({ isExpanded, numberOfLines }) => ({
  maxHeight: isExpanded ? 'none' : `calc(1.5em * ${numberOfLines})`,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: 'flex',
  flexDirection: 'column',
  WebkitBoxOrient: 'vertical',
  MozBoxOrient: 'vertical',
  msFlexDirection: 'column',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  fontSize: '16px',
  marginTop: '6px',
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
