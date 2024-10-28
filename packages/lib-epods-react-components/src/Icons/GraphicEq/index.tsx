import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GraphicEq'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598h86v-172h-86v172zM640 256v512h86v-512h-86zM128 426v172h86v-172h-86zM470 86v852h84v-852h-84zM298 256v512h86v-512h-86z"
        />
      </SvgIcon>
    );
  })
);

export const GraphicEq = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GraphicEq'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598h86v-172h-86v172zM640 256v512h86v-512h-86zM128 426v172h86v-172h-86zM470 86v852h84v-852h-84zM298 256v512h86v-512h-86z"
        />
      </SvgIcon>
    );
  })
);
