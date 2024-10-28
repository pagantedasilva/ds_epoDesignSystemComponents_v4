import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 938c236 0 428-190 428-426s-192-426-428-426c-78 0-150 20-212 56 128 74 212 212 212 370s-84 296-212 370c62 36 134 56 212 56z"
        />
      </SvgIcon>
    );
  })
);

export const BrightnessB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 938c236 0 428-190 428-426s-192-426-428-426c-78 0-150 20-212 56 128 74 212 212 212 370s-84 296-212 370c62 36 134 56 212 56z"
        />
      </SvgIcon>
    );
  })
);
