import { styled } from 'styletron-react';

export default styled('div', (props: any) => ({
  backgroundColor: '#ffffff',
  //display: ${({ mode }) => (mode === 'list' ? 'flex' : mode)};
  gridGap: '0px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(384px, 1fr))',
  gridAutoRows: 'minmax(calc(20px * 4),auto)',
  flexDirection: 'column',
  overflowY: 'auto',
  padding: '12px',
  paddingTop: '0',
  position: 'relative'
}));

// styled.div<{ mode: 'grid' | 'list' }>`
//   background-color: #ffffff;
//   display: ${({ mode }) => (mode === 'list' ? 'flex' : mode)};
//   grid-gap: 0px;
//   grid-template-columns: repeat(auto-fill, minmax(384px, 1fr));
//   grid-auto-rows: minmax(
//     calc(20px * 4),
//     auto
//   );
//   flex-direction: column;
//   overflow-y: auto;
//   padding: 12px;
//   padding-top: 0;
//   position: relative;
// `;
