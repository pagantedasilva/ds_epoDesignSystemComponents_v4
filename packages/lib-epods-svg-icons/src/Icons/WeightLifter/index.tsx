import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const WeightLifter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WeightLifter'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 810.667c-47.36 0-85.333-37.973-85.333-85.333s37.973-85.333 85.333-85.333 85.333 37.973 85.333 85.333-37.973 85.333-85.333 85.333zM938.667 981.333v-213.333h-85.333v85.333h-682.667v-85.333h-85.333v213.333h85.333v-85.333h682.667v85.333h85.333zM640 543.573v-500.907h-85.333v213.333h-85.333v-213.333h-85.333v500.907c-88.32 46.507-149.333 139.093-149.333 245.76v21.333h85.333v-21.333c0-106.667 85.333-192 192-192s192 85.333 192 192v21.333h85.333v-21.333c0-106.667-61.013-199.253-149.333-245.76z" />
      </SvgIcon>
    );
  })
);
