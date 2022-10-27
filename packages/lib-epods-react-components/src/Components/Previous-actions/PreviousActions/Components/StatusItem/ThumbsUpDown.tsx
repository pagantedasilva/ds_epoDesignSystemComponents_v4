import React from 'react';
import styled from '../../styles/styled-components';
import { theme } from '../../styles/theme';

import { ThumbDown } from '../../../../../Icons/ThumbDown';
import { ThumbUp } from '../../../../../Icons/ThumbUp';

const ThumbsUpDown = ({
  isUp,
  dataQa,
}: {
  isUp?: boolean;
  dataQa?: string;
}) => (
  <ThumbsUpDownWrapper data-qa={dataQa}>
    {isUp ? (
      <ThumbUp color={theme.epo.colors.corporateGreen} />
    ) : (
      <ThumbDown color={theme.epo.colors.corporateRed} />
    )}
  </ThumbsUpDownWrapper>
);

const ThumbsUpDownWrapper = styled.span`
  margin-left: ${props => props.theme.epo.spacing.extraSmall};
`;

export default ThumbsUpDown;
