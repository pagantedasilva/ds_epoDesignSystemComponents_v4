import { styled } from 'styletron-react';

export default styled('div', (props: any) => ({
  backgroundColor: '${props => props.theme.epo.colors.baseWhite}',
  border: '1px solid ${props => props.theme.epo.colors.secondary}',
  position: 'relative',
  overflowY: 'auto',
  flex: props.expanded ? 'auto' : '1'
}));
