import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M718 698h100l-50 156zM810 938l138-384h-82l-30 86h-136l-30-86h-82l138 384h84zM128 938h426l-170-384h170l-298-512v384h-128v512z"
        />
      </SvgIcon>
    );
  })
);

export const FlashAuto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M718 698h100l-50 156zM810 938l138-384h-82l-30 86h-136l-30-86h-82l138 384h84zM128 938h426l-170-384h170l-298-512v384h-128v512z"
        />
      </SvgIcon>
    );
  })
);
