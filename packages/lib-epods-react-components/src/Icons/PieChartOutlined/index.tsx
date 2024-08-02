import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PieChartOutlined'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 174c154 20 276 142 296 296h-296v-296zM170 512c0-174 132-316 300-338v676c-168-20-300-164-300-338zM554 850v-296h296c-20 154-142 276-296 296zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const PieChartOutlined = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PieChartOutlined'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 174c154 20 276 142 296 296h-296v-296zM170 512c0-174 132-316 300-338v676c-168-20-300-164-300-338zM554 850v-296h296c-20 154-142 276-296 296zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
