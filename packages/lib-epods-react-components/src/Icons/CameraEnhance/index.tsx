import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraEnhance'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298l-54 118-116 54 116 52 54 118 54-118 116-52-116-54zM512 256c118 0 214 96 214 214s-96 212-214 212-214-94-214-212 96-214 214-214zM384 896h256l78-86h136c46 0 84-38 84-84v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 84 84 84h136z"
        />
      </SvgIcon>
    );
  })
);

export const CameraEnhance = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraEnhance'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298l-54 118-116 54 116 52 54 118 54-118 116-52-116-54zM512 256c118 0 214 96 214 214s-96 212-214 212-214-94-214-212 96-214 214-214zM384 896h256l78-86h136c46 0 84-38 84-84v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 84 84 84h136z"
        />
      </SvgIcon>
    );
  })
);
