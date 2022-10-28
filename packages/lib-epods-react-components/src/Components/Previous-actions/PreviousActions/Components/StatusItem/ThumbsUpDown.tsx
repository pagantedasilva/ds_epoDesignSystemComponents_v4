import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';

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

const ThumbsUpDownWrapper: StyletronComponent<any> = styled('span', {
  marginLeft: '${props => props.theme.epo.spacing.extraSmall}'
});

export default ThumbsUpDown;
