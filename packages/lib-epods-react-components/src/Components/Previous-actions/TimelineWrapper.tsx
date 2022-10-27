import styled from '../../styles/styled-components';

export default styled.div<{ mode: 'grid' | 'list' }>`
  background-color: ${props => props.theme.epo.colors.baseWhite};
  display: ${({ mode }) => (mode === 'list' ? 'flex' : mode)};
  grid-gap: 0px;
  grid-template-columns: repeat(auto-fill, minmax(384px, 1fr));
  grid-auto-rows: minmax(
    calc(${props => props.theme.epo.spacing.bigger} * 4),
    auto
  );
  flex-direction: column;
  overflow-y: auto;
  padding: ${props => props.theme.epo.spacing.medium};
  padding-top: 0;
  position: relative;
`;
