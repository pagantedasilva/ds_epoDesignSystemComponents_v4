import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Source = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Source'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M597.333 938.667h-341.333c-47.36 0-85.333-38.4-85.333-85.333v-682.667c0-47.36 37.973-85.333 85.333-85.333h512c47.36 0 85.333 37.973 85.333 85.333v512l-256 256zM768 170.667h-512v682.667h298.667v-213.333h213.333v-469.333zM407.040 356.267l89.173-89.173-54.613-53.76-142.933 142.933 142.933 142.933 54.613-53.76-89.173-89.173zM725.333 356.267l-142.933-142.933-54.187 53.76 89.173 89.173-89.173 89.173 54.187 53.76 142.933-142.933z" />
      </SvgIcon>
    );
  })
);
