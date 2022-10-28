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
      <ThumbUp color="#2E7D32" />
    ) : (
      <ThumbDown color="#be0f05" />
    )}
  </ThumbsUpDownWrapper>
);

const ThumbsUpDownWrapper: StyletronComponent<any> = styled('span', {
  marginLeft: '4px'
});

export default ThumbsUpDown;
