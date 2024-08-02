import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cast'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M42 598c258 0 470-210 470-470h-86c0 212-172 384-384 384v86zM42 426c166 0 300-132 300-298h-86c0 118-96 214-214 214v84zM42 256c70 0 128-58 128-128h-128v128zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-298v86h298v596h-768v-128h-86v128c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const Cast = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cast'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M42 598c258 0 470-210 470-470h-86c0 212-172 384-384 384v86zM42 426c166 0 300-132 300-298h-86c0 118-96 214-214 214v84zM42 256c70 0 128-58 128-128h-128v128zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-298v86h298v596h-768v-128h-86v128c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
