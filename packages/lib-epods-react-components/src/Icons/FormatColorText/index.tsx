import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M410 512h204l-102 270zM470 896h84l234-598h-96l-46 128h-268l-48-128h-96zM0 170h1024v-170h-1024v170z"
        />
      </SvgIcon>
    );
  })
);

export const FormatColorText = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M410 512h204l-102 270zM470 896h84l234-598h-96l-46 128h-268l-48-128h-96zM0 170h1024v-170h-1024v170z"
        />
      </SvgIcon>
    );
  })
);
