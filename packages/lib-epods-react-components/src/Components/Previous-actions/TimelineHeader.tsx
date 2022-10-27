import styled from '../../styles/styled-components';

export default styled.div`
    background-color: ${props => props.theme.epo.colors.baseWhite};
    display: flex;
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 19px 16px 19px 16px;

    & > h2.label,
    & > h3.label {
      padding: ${props => props.theme.epo.spacing.small}
        ${props => props.theme.epo.spacing.extraSmall};
      font-weight: bold;
    }

    & > h3.label {
      font-size: ${props => props.theme.epo.fontSize.big};
    }
  }
`;
