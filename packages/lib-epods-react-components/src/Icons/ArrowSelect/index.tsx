import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSelect'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M146.286 877.714l305.98-731.429h39.82l107.686 277.943 277.943 107.276v39.822l-731.43 306.387z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowSelect = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSelect'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M146.286 877.714l305.98-731.429h39.82l107.686 277.943 277.943 107.276v39.822l-731.43 306.387z"
        />
      </SvgIcon>
    );
  })
);
