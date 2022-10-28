import { styled } from 'styletron-react';

export default styled('div', (props: any) => ({
  backgroundColor: '#ffffff',
  border: '1px solid #dfe5e9',
  position: 'relative',
  overflowY: 'auto',
  flex: props.expanded ? 'auto' : '1'
}));
