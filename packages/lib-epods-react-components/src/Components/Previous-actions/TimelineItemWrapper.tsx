import { styled, StyletronComponent } from 'styletron-react';

export const TimelineItemWrapper: StyletronComponent<any> = styled('div', {
  border: '1px solid var(--epods--color-border-light)',
  borderRadius: '4px',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  marginBottom: '8px',
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 'var(--epods--line-height-p) !important',
  fontSize: 'var(--epods--font-size-p) !important',
  backgroundColor: 'white',
  bordercolor: 'var(--epods--color-border-light)',
  overflowX: 'auto'
});

export const TimelineItemGridWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
  flexDirection: 'column',
  marginTop: '-20px'
});

export const TopContainer: StyletronComponent<any> = styled('div', {
	display: 'flex',
  justifyContent: 'space-between'
});

export const BottomContainer: StyletronComponent<any> = styled('div', (props: any) => ({
	display: 'flex',
  justifyContent: 'space-between',
  marginTop: 'auto',
    // props.isGridItem &&
    // alignItems: 'center',
    // paddingTop: '${props.theme.epo.spacing.medium}',
    // borderTop: '1px solid ${props.theme.epo.colors.barsBg}}'
}));

export const TopLeft: StyletronComponent<any> = styled('div', {
	display: 'flex',
  minWidth: '30px',
  '.text-bold' : {
    fontWeight: '600'
  }
});

export const TopRight: StyletronComponent<any> = styled('div', {
	display: 'flex',
  justifyContent: 'flex-end'
});

export const BottomRight: StyletronComponent<any> = styled('div', {
	display: 'flex',
  justifyContent: 'flex-end'
});

export const Comment: StyletronComponent<any> = styled('span', (props: any) => ({
  fontSize: '${props => props.theme.epo.fontSize.medium}'
    // props.ellipsis &&
    //   overflowX: 'hidden',
    //   textOverflow: 'ellipsis',
    //   whiteSpace: 'nowrap',
    // !props.ellipsis && props.gridItem && `marginBottom: '14px'
}));

export const EventDate: StyletronComponent<any> = styled('span', {
  fontSize: '${props => props.theme.epo.fontSize.medium}'
});

export const Name: StyletronComponent<any> = styled('span', {
  fontWeight: '600',
  fontSize: '${props => props.theme.epo.fontSize.medium}',
  marginTop: 'auto',
  marginBottom: 'auto'
});

export const NoComments: StyletronComponent<any> = styled('div', {
	display: 'flex',
  flex: '1',
  justifyContent: 'center',
  fontStyle: 'italic',
  color: '${props => props.theme.epo.colors.grey[600]}',
  marginBottom: '14px'
});

export const BlueDot: StyletronComponent<any> = styled('div', {
  height: '8px',
  width: '8px',
  borderRadius: '100%',
  background: 'var(--epods--color-blue-a-700)',
  position: 'absolute',
  left: '21px'
});
