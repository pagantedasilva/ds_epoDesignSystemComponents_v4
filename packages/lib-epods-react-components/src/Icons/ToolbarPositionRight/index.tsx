import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ToolbarPositionRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 819.198v-614.402c0-42.243-34.555-76.798-76.798-76.798h-614.398c-42.243 0-76.798 34.555-76.798 76.798v614.402c0 42.243 34.555 76.798 76.798 76.798h614.398c42.243 0 76.798-34.555 76.798-76.798zM204.804 819.198v-614.402h614.398v614.402h-614.398zM779.506 243.198v537.598h-115.2v-537.598h115.2z"
        />
      </SvgIcon>
    );
  })
);

export const ToolbarPositionRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ToolbarPositionRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 819.198v-614.402c0-42.243-34.555-76.798-76.798-76.798h-614.398c-42.243 0-76.798 34.555-76.798 76.798v614.402c0 42.243 34.555 76.798 76.798 76.798h614.398c42.243 0 76.798-34.555 76.798-76.798zM204.804 819.198v-614.402h614.398v614.402h-614.398zM779.506 243.198v537.598h-115.2v-537.598h115.2z"
        />
      </SvgIcon>
    );
  })
);
