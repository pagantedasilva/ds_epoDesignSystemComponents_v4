import styled from '../../styles/styled-components';

export default styled('div', (props: any) => ({
  backgroundColor: '${props => props.theme.epo.colors.baseWhite}',
  //display: ${({ mode }) => (mode === 'list' ? 'flex' : mode)};
  gridGap: '0px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(384px, 1fr))',
  // gridAutoRows: 'minmax(
  //   calc(${props => props.theme.epo.spacing.bigger} * 4),
  //   auto
  // )',
  flexDirection: 'column',
  overflowY: 'auto',
  padding: '${props => props.theme.epo.spacing.medium}',
  paddingTop: '0',
  position: 'relative'
}));

// styled.div<{ mode: 'grid' | 'list' }>`
//   background-color: ${props => props.theme.epo.colors.baseWhite};
//   display: ${({ mode }) => (mode === 'list' ? 'flex' : mode)};
//   grid-gap: 0px;
//   grid-template-columns: repeat(auto-fill, minmax(384px, 1fr));
//   grid-auto-rows: minmax(
//     calc(${props => props.theme.epo.spacing.bigger} * 4),
//     auto
//   );
//   flex-direction: column;
//   overflow-y: auto;
//   padding: ${props => props.theme.epo.spacing.medium};
//   padding-top: 0;
//   position: relative;
// `;
