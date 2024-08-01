import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HumanHandsup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 938.667c0-115.2 66.56-220.16 170.667-269.653v-626.347h85.333v298.667h85.333v-298.667h85.333v626.773c104.107 49.067 170.667 154.027 170.667 269.227h-85.333c0-117.821-95.513-213.333-213.333-213.333v0c-117.821 0-213.333 95.513-213.333 213.333v0zM512 938.667c-47.36 0-85.333-37.973-85.333-85.333s37.973-85.333 85.333-85.333c47.36 0 85.333 37.973 85.333 85.333s-37.973 85.333-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);

export const HumanHandsup = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HumanHandsup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 938.667c0-115.2 66.56-220.16 170.667-269.653v-626.347h85.333v298.667h85.333v-298.667h85.333v626.773c104.107 49.067 170.667 154.027 170.667 269.227h-85.333c0-117.821-95.513-213.333-213.333-213.333v0c-117.821 0-213.333 95.513-213.333 213.333v0zM512 938.667c-47.36 0-85.333-37.973-85.333-85.333s37.973-85.333 85.333-85.333c47.36 0 85.333 37.973 85.333 85.333s-37.973 85.333-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);
