import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Backspace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 358l-152 154 152 154-60 60-152-154-154 154-60-60 154-154-154-154 60-60 154 154 152-154zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-640c-30 0-52 16-68 38l-230 346 230 346c16 22 38 38 68 38h640z"
        />
      </SvgIcon>
    );
  })
);

export const Backspace = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Backspace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 358l-152 154 152 154-60 60-152-154-154 154-60-60 154-154-154-154 60-60 154 154 152-154zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-640c-30 0-52 16-68 38l-230 346 230 346c16 22 38 38 68 38h640z"
        />
      </SvgIcon>
    );
  })
);
