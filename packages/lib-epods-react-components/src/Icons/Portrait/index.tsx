import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Portrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 214v596h-596v-596h596zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM704 330v-32h-384v32c0 64 128 96 192 96s192-32 192-96zM512 502c-52 0-96 44-96 96s44 96 96 96 96-44 96-96-44-96-96-96z"
        />
      </SvgIcon>
    );
  })
);

export const Portrait = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Portrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 214v596h-596v-596h596zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM704 330v-32h-384v32c0 64 128 96 192 96s192-32 192-96zM512 502c-52 0-96 44-96 96s44 96 96 96 96-44 96-96-44-96-96-96z"
        />
      </SvgIcon>
    );
  })
);
