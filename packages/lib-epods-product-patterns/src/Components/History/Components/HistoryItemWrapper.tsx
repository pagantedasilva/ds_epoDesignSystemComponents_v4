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
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 'var(--epods--line-height-p) !important',
  fontSize: 'var(--epods--font-size-p) !important',
  backgroundColor: 'white',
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

export const BottomContainer: StyletronComponent<any, any> = styled('div', (props: any) => ({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: 'auto',
  alignItems: props.isGridItem && 'center',
  paddingTop: props.isGridItem && '12px',
  borderTop: props.isGridItem && '1px solid #dddddd',
}));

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
export const Comment: StyletronComponent<any, any> = styled('span', (props: any) => ({
  fontSize: '16px',
  overflowX: props.ellipsis ? 'hidden' : 'initial',
  textOverflow: props.ellipsis ? 'ellipsis' : 'initial',
  whiteSpace: props.ellipsis ? 'nowrap' : 'break-spaces',
  marginBottom: !props.ellipsis && props.gridItem ? '14px' : '',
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

export const NoComments: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  flex: '1',
  justifyContent: 'center',
  fontStyle: 'italic',
  color: '#546E7A',
  marginBottom: '14px',
});

export const BlueDot: StyletronComponent<any, any> = styled('div', {
  height: '8px',
  width: '8px',
  borderRadius: '100%',
  background: 'var(--epods--color-blue-a-700)',
  position: 'absolute',
  left: '21px',
});
