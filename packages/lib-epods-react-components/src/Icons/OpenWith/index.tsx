import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenWith'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 384v-128h128l-214-214-214 214h128v128h172zM982 512l-214-214v128h-128v172h128v128zM384 598v-172h-128v-128l-214 214 214 214v-128h128zM426 640v128h-128l214 214 214-214h-128v-128h-172z"
        />
      </SvgIcon>
    );
  })
);

export const OpenWith = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenWith'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 384v-128h128l-214-214-214 214h128v128h172zM982 512l-214-214v128h-128v172h128v128zM384 598v-172h-128v-128l-214 214 214 214v-128h128zM426 640v128h-128l214 214 214-214h-128v-128h-172z"
        />
      </SvgIcon>
    );
  })
);
