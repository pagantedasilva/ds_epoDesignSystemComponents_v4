import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SortingNone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726.665 554.001h-427.998l213.999 213.999 213.999-213.999zM298.667 469.333h427.998l-213.999-213.999-213.999 213.999z"
        />
      </SvgIcon>
    );
  })
);

export const SortingNone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SortingNone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726.665 554.001h-427.998l213.999 213.999 213.999-213.999zM298.667 469.333h427.998l-213.999-213.999-213.999 213.999z"
        />
      </SvgIcon>
    );
  })
);
