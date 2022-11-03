import { styled } from 'styletron-react';

export default styled('div', (props: any) => ({
  backgroundColor: 'var(--epods--color-grey-0)',
  display: (props.mode === 'list' ? 'flex' : props.mode),
  gridGap: '0px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(384px, 1fr))',
  gridAutoRows: 'minmax(calc(20px * 4),auto)',
  flexDirection: 'column',
  overflowY: 'auto',
  padding: '12px',
  paddingTop: '0',
  position: 'relative'
}));
