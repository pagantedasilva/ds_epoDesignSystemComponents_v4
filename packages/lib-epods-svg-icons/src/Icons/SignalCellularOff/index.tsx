import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M204 832l734-736-54-54-84 86h-758l378 378-270 272zM896 982v-734l-366 366z"
        />
      </SvgIcon>
    );
  })
);

export const SignalCellularOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M204 832l734-736-54-54-84 86h-758l378 378-270 272zM896 982v-734l-366 366z"
        />
      </SvgIcon>
    );
  })
);
