import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const AddMarker = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddMarker'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M334.223 725.332h81.777l74.668-206.223 28.445-78.223h3.555l28.445 78.223 71.11 206.223h81.777v-419.555h-71.11v192c0 10.668 0 21.332 0 32s0 21.332 3.555 35.555c0 10.668 3.555 24.89 3.555 35.555s3.555 21.332 3.555 32h-3.555l-35.555-96-71.11-188.445h-35.555l-71.11 188.445-32 96c0-10.668 0-21.332 3.555-32 0-10.668 3.555-21.332 3.555-35.555 0-10.668 3.555-21.332 3.555-35.555 0-10.668 0-21.332 0-32v-192h-71.11v419.555zM85.332 938.668v-853.332h853.332v853.332h-853.332zM864 160h-707.555v707.555h707.555v-707.555z" />
      </SvgIcon>
    );
  })
);
