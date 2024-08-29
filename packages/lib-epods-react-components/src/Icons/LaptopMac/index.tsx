import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LaptopMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c24 0 42 18 42 42s-18 42-42 42-42-18-42-42 18-42 42-42zM170 810v-468h684v468h-684zM854 256h170c0-46-40-86-86-86h-852c-46 0-86 40-86 86h170c-46 0-84 40-84 86v468c0 46 38 86 84 86h684c46 0 84-40 84-86v-468c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);

export const LaptopMac = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LaptopMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c24 0 42 18 42 42s-18 42-42 42-42-18-42-42 18-42 42-42zM170 810v-468h684v468h-684zM854 256h170c0-46-40-86-86-86h-852c-46 0-86 40-86 86h170c-46 0-84 40-84 86v468c0 46 38 86 84 86h684c46 0 84-40 84-86v-468c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);
