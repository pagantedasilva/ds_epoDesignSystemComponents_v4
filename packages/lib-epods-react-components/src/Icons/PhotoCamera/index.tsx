import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoCamera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298c118 0 214 96 214 214s-96 214-214 214-214-96-214-214 96-214 214-214zM384 938h256l78-84h136c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h136zM376 512c0 76 60 136 136 136s136-60 136-136-60-136-136-136-136 60-136 136z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoCamera = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoCamera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298c118 0 214 96 214 214s-96 214-214 214-214-96-214-214 96-214 214-214zM384 938h256l78-84h136c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h136zM376 512c0 76 60 136 136 136s136-60 136-136-60-136-136-136-136 60-136 136z"
        />
      </SvgIcon>
    );
  })
);
