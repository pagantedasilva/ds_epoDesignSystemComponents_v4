import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChromeReaderMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 214v554h-384v-554h384zM896 854c46 0 86-40 86-86v-554c0-46-40-86-86-86h-768c-46 0-86 40-86 86v554c0 46 40 86 86 86h768zM554 406h300v-64h-300v64zM554 618h300v-64h-300v64zM554 512h300v-64h-300v64z"
        />
      </SvgIcon>
    );
  })
);

export const ChromeReaderMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChromeReaderMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 214v554h-384v-554h384zM896 854c46 0 86-40 86-86v-554c0-46-40-86-86-86h-768c-46 0-86 40-86 86v554c0 46 40 86 86 86h768zM554 406h300v-64h-300v64zM554 618h300v-64h-300v64zM554 512h300v-64h-300v64z"
        />
      </SvgIcon>
    );
  })
);
