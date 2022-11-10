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
      <ThumbUp style={{ color: 'var(--epods--color-green-800)' }} />
    ) : (
      <ThumbDown style={{ color: 'var(--epods--color-red-900)' }} />
    )}
  </ThumbsUpDownWrapper>
);

const ThumbsUpDownWrapper: StyletronComponent<any> = styled('span', {
  marginLeft: '4px'
});

export default ThumbsUpDown;
