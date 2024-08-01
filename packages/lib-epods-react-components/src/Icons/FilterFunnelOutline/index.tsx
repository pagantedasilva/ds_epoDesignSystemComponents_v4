import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFunnelOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298.88 768h426.667l-213.76-268.8-212.907 268.8zM181.546 784.64c86.187-110.507 245.333-315.307 245.333-315.307v-256c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v256c0 0 158.72 204.8 244.907 315.307 21.76 28.16 1.707 68.693-33.707 68.693h-593.493c-35.413 0-55.467-40.533-33.707-68.693z"
        />
      </SvgIcon>
    );
  })
);

export const FilterFunnelOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFunnelOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298.88 768h426.667l-213.76-268.8-212.907 268.8zM181.546 784.64c86.187-110.507 245.333-315.307 245.333-315.307v-256c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v256c0 0 158.72 204.8 244.907 315.307 21.76 28.16 1.707 68.693-33.707 68.693h-593.493c-35.413 0-55.467-40.533-33.707-68.693z"
        />
      </SvgIcon>
    );
  })
);
