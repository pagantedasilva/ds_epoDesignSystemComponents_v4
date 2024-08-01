import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Deficiency'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M402.892 938.667c-15.367 0-28.792-10.386-32.65-25.261l-113.127-436.085c-6.469-24.934 16.274-47.625 41.195-41.101l195.31 51.145-90.639-402.342c-8.739-38.793 45.11-58.112 63.021-22.609l148.838 295.040 149.717 311.98c12.006 25.022-9.655 53.030-36.894 47.696l-188.949-37.004 79.543 213.009c8.235 22.045-8.068 45.532-31.599 45.532h-183.767z"
        />
      </SvgIcon>
    );
  })
);

export const Deficiency = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Deficiency'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M402.892 938.667c-15.367 0-28.792-10.386-32.65-25.261l-113.127-436.085c-6.469-24.934 16.274-47.625 41.195-41.101l195.31 51.145-90.639-402.342c-8.739-38.793 45.11-58.112 63.021-22.609l148.838 295.040 149.717 311.98c12.006 25.022-9.655 53.030-36.894 47.696l-188.949-37.004 79.543 213.009c8.235 22.045-8.068 45.532-31.599 45.532h-183.767z"
        />
      </SvgIcon>
    );
  })
);
