import { styled } from 'styletron-react';

export default styled('div', (props: any) => ({
  backgroundColor: 'var(--epods--history-color-bg)',
  border: '1px solid #dfe5e9',
  position: 'relative',
  overflowY: 'auto',
  flex: props.expanded ? 'auto' : '1',
}));
