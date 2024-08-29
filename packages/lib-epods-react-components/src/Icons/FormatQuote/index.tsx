import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatQuote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 298l84 172h-128v256h256v-256l-84-172h-128zM256 298l86 172h-128v256h256v-256l-86-172h-128z"
        />
      </SvgIcon>
    );
  })
);

export const FormatQuote = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatQuote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 298l84 172h-128v256h256v-256l-84-172h-128zM256 298l86 172h-128v256h256v-256l-86-172h-128z"
        />
      </SvgIcon>
    );
  })
);
