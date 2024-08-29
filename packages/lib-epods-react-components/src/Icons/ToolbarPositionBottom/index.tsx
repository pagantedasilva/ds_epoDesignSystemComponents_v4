import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ToolbarPositionBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M204.802 896.002h614.401c42.243 0 76.798-34.555 76.798-76.798v-614.402c0-42.243-34.555-76.798-76.798-76.798h-614.401c-42.243 0-76.798 34.555-76.798 76.798v614.402c0 42.243 34.555 76.798 76.798 76.798zM204.802 204.802h614.401v614.402h-614.401v-614.402zM780.801 358.843h-537.597v-115.2h537.597v115.2z"
        />
      </SvgIcon>
    );
  })
);

export const ToolbarPositionBottom = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ToolbarPositionBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M204.802 896.002h614.401c42.243 0 76.798-34.555 76.798-76.798v-614.402c0-42.243-34.555-76.798-76.798-76.798h-614.401c-42.243 0-76.798 34.555-76.798 76.798v614.402c0 42.243 34.555 76.798 76.798 76.798zM204.802 204.802h614.401v614.402h-614.401v-614.402zM780.801 358.843h-537.597v-115.2h537.597v115.2z"
        />
      </SvgIcon>
    );
  })
);
