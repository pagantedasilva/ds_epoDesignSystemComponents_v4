import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuPinned'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512.332 852.733v-340.731l84.999-84.932v-85.931h-221.998v-255.805h-67.999v255.805h-222v85.931l85 84.932v340.731h-42v85.932h425.995v-85.932h-41.997zM938.669 903.569h-290.357v-86h290.357v86zM597.331 689.57v-84h341.332v84h-341.332zM648.308 426.494v-34.927h290.357v85.997h-309.472l19.113-51.071z"
        />
      </SvgIcon>
    );
  })
);

export const MenuPinned = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuPinned'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512.332 852.733v-340.731l84.999-84.932v-85.931h-221.998v-255.805h-67.999v255.805h-222v85.931l85 84.932v340.731h-42v85.932h425.995v-85.932h-41.997zM938.669 903.569h-290.357v-86h290.357v86zM597.331 689.57v-84h341.332v84h-341.332zM648.308 426.494v-34.927h290.357v85.997h-309.472l19.113-51.071z"
        />
      </SvgIcon>
    );
  })
);
