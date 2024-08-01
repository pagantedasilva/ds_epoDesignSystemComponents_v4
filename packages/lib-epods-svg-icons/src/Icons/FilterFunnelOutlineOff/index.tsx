import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFunnelOutlineOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M723.2 768l-152.32-194.133 61.013-61.013c43.947 55.893 212.48 271.787 212.48 271.787 21.76 28.16 1.707 68.693-33.707 68.693h-519.253l85.333-85.333h346.453zM119.893 904.107l-60.587-60.16 367.36-374.613v-256c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v92.587l246.613-246.613 60.16 60.16-784.213 784.64z"
        />
      </SvgIcon>
    );
  })
);

export const FilterFunnelOutlineOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFunnelOutlineOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M723.2 768l-152.32-194.133 61.013-61.013c43.947 55.893 212.48 271.787 212.48 271.787 21.76 28.16 1.707 68.693-33.707 68.693h-519.253l85.333-85.333h346.453zM119.893 904.107l-60.587-60.16 367.36-374.613v-256c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v92.587l246.613-246.613 60.16 60.16-784.213 784.64z"
        />
      </SvgIcon>
    );
  })
);
