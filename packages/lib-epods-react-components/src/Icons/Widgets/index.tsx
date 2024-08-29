import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Widgets'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M710 952l242-242-242-240h186v-342h-342v342h156l-240 240v-156h-342v342h342v-186zM128 128v342h342v-342h-342z"
        />
      </SvgIcon>
    );
  })
);

export const Widgets = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Widgets'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M710 952l242-242-242-240h186v-342h-342v342h156l-240 240v-156h-342v342h342v-186zM128 128v342h342v-342h-342z"
        />
      </SvgIcon>
    );
  })
);
