import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Usb'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 726h170v-172h-42v-84c0-48-38-86-86-86h-128v-130c30-16 52-48 52-84 0-52-42-94-94-94s-94 42-94 94c0 36 22 68 52 84v130h-128c-48 0-86 38-86 86v88c-30 16-52 46-52 82 0 52 42 94 94 94s94-42 94-94c0-36-20-66-50-82v-88h128v340h-86l128 172 128-172h-86v-340h128v84h-42v172z"
        />
      </SvgIcon>
    );
  })
);

export const Usb = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Usb'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 726h170v-172h-42v-84c0-48-38-86-86-86h-128v-130c30-16 52-48 52-84 0-52-42-94-94-94s-94 42-94 94c0 36 22 68 52 84v130h-128c-48 0-86 38-86 86v88c-30 16-52 46-52 82 0 52 42 94 94 94s94-42 94-94c0-36-20-66-50-82v-88h128v340h-86l128 172 128-172h-86v-340h128v84h-42v172z"
        />
      </SvgIcon>
    );
  })
);
