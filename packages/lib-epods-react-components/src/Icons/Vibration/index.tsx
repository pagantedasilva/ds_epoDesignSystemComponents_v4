import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Vibration'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 214v596h-340v-596h340zM704 896c36 0 64-28 64-64v-640c0-36-28-64-64-64h-384c-36 0-64 28-64 64v640c0 36 28 64 64 64h384zM810 298v428h86v-428h-86zM938 640h86v-256h-86v256zM128 298v428h86v-428h-86zM0 384v256h86v-256h-86z"
        />
      </SvgIcon>
    );
  })
);

export const Vibration = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Vibration'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 214v596h-340v-596h340zM704 896c36 0 64-28 64-64v-640c0-36-28-64-64-64h-384c-36 0-64 28-64 64v640c0 36 28 64 64 64h384zM810 298v428h86v-428h-86zM938 640h86v-256h-86v256zM128 298v428h86v-428h-86zM0 384v256h86v-256h-86z"
        />
      </SvgIcon>
    );
  })
);
