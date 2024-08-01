import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextSnippet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M870.827 665.173l-206.080 206.080c-15.787 15.787-37.547 24.747-60.16 24.747h-391.253c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h597.333c46.933 0 85.333 38.4 85.333 85.333v391.253c0 22.613-8.96 44.373-25.173 60.587zM298.667 725.333h298.667v-85.333h-298.667v85.333zM725.333 298.667h-426.667v85.333h426.667v-85.333zM725.333 469.333h-426.667v85.333h426.667v-85.333z"
        />
      </SvgIcon>
    );
  })
);

export const TextSnippet = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextSnippet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M870.827 665.173l-206.080 206.080c-15.787 15.787-37.547 24.747-60.16 24.747h-391.253c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h597.333c46.933 0 85.333 38.4 85.333 85.333v391.253c0 22.613-8.96 44.373-25.173 60.587zM298.667 725.333h298.667v-85.333h-298.667v85.333zM725.333 298.667h-426.667v85.333h426.667v-85.333zM725.333 469.333h-426.667v85.333h426.667v-85.333z"
        />
      </SvgIcon>
    );
  })
);
