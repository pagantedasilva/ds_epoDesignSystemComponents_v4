import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowExpandRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 938.666h-85.333v-853.333h85.333v384h604.587l-234.667-234.667 60.16-60.587 337.92 337.92-337.92 337.92-60.16-60.587 234.667-234.667h-604.587v384z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowExpandRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowExpandRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 938.666h-85.333v-853.333h85.333v384h604.587l-234.667-234.667 60.16-60.587 337.92 337.92-337.92 337.92-60.16-60.587 234.667-234.667h-604.587v384z"
        />
      </SvgIcon>
    );
  })
);
