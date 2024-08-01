import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LaptopChromebook'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 384v426h-684v-426h684zM598 256v42h-172v-42h172zM938 256h86v-86h-1024v86h86v640h852v-640z"
        />
      </SvgIcon>
    );
  })
);

export const LaptopChromebook = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LaptopChromebook'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 384v426h-684v-426h684zM598 256v42h-172v-42h172zM938 256h86v-86h-1024v86h86v640h852v-640z"
        />
      </SvgIcon>
    );
  })
);
