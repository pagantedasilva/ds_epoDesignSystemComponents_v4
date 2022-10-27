import styled from '../../styles/styled-components';

export default styled.div<{ expanded?: any }>`
  background-color: ${props => props.theme.epo.colors.baseWhite};
  border: 1px solid ${props => props.theme.epo.colors.secondary};
  position: relative;
  overflow-y: auto;
  flex: ${({ expanded }) => (expanded ? 'auto' : '1')};
`;
