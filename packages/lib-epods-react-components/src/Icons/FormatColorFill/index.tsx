import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M0 170h1024v-170h-1024v170zM810 534c0 0 86-94 86-150 0-46-40-86-86-86s-84 40-84 86c0 56 84 150 84 150zM222 598h410l-206 204zM706 642c26-26 26-66 0-90l-234-234c-12-12-30-20-46-20s-32 8-44 20l-236 234c-26 24-26 64 0 90l220 220-102 102 62 60z"
        />
      </SvgIcon>
    );
  })
);

export const FormatColorFill = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M0 170h1024v-170h-1024v170zM810 534c0 0 86-94 86-150 0-46-40-86-86-86s-84 40-84 86c0 56 84 150 84 150zM222 598h410l-206 204zM706 642c26-26 26-66 0-90l-234-234c-12-12-30-20-46-20s-32 8-44 20l-236 234c-26 24-26 64 0 90l220 220-102 102 62 60z"
        />
      </SvgIcon>
    );
  })
);
