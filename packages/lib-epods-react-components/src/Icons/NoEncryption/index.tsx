import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NoEncryption'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M380 768v-52l-78 78c12 106 100 188 210 188 118 0 214-96 214-214v-86h42c46 0 86-38 86-84v-356l-442 440h232v86c0 72-60 132-132 132s-132-60-132-132zM896 94l-52-52-48 48c-8-2-18-4-28-4h-512c-46 0-86 38-86 84v428c0 32 20 60 46 74l-88 86 52 52z"
        />
      </SvgIcon>
    );
  })
);

export const NoEncryption = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NoEncryption'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M380 768v-52l-78 78c12 106 100 188 210 188 118 0 214-96 214-214v-86h42c46 0 86-38 86-84v-356l-442 440h232v86c0 72-60 132-132 132s-132-60-132-132zM896 94l-52-52-48 48c-8-2-18-4-28-4h-512c-46 0-86 38-86 84v428c0 32 20 60 46 74l-88 86 52 52z"
        />
      </SvgIcon>
    );
  })
);
