import { styled } from 'styletron-react';

export default styled<'div', { expanded?: number }>('div', ({ expanded }) => ({
  backgroundColor: 'var(--epods--history-color-bg)',
  border: '1px solid #dfe5e9',
  position: 'relative',
  overflowY: 'auto',
  flex: expanded ? 'auto' : '1',
}));
