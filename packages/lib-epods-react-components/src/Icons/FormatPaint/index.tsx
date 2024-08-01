import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatPaint'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854h128v-342h-342v-384c0-24-18-42-42-42h-86c-24 0-42 18-42 42v470h426v170h-42v-42c0-24-18-44-42-44h-512c-24 0-44 20-44 44v170c0 24 20 42 44 42h512c24 0 42-18 42-42v-42z"
        />
      </SvgIcon>
    );
  })
);

export const FormatPaint = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatPaint'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854h128v-342h-342v-384c0-24-18-42-42-42h-86c-24 0-42 18-42 42v470h426v170h-42v-42c0-24-18-44-42-44h-512c-24 0-44 20-44 44v170c0 24 20 42 44 42h512c24 0 42-18 42-42v-42z"
        />
      </SvgIcon>
    );
  })
);
