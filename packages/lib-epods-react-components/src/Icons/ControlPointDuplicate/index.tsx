import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ControlPointDuplicate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 214c164 0 298 134 298 298s-134 298-298 298-298-134-298-298 134-298 298-298zM640 896c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM86 512c0-120 68-222 170-270v-92c-148 52-256 196-256 362s108 310 256 362v-92c-102-48-170-150-170-270zM682 682v-128h128v-84h-128v-128h-84v128h-128v84h128v128h84z"
        />
      </SvgIcon>
    );
  })
);

export const ControlPointDuplicate = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ControlPointDuplicate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 214c164 0 298 134 298 298s-134 298-298 298-298-134-298-298 134-298 298-298zM640 896c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM86 512c0-120 68-222 170-270v-92c-148 52-256 196-256 362s108 310 256 362v-92c-102-48-170-150-170-270zM682 682v-128h128v-84h-128v-128h-84v128h-128v84h128v128h84z"
        />
      </SvgIcon>
    );
  })
);
