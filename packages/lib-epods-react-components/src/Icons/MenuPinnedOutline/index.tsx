import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuPinnedOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512.334 852.732v-340.731l84.999-84.932v-85.929h-221.998v-255.805h-67.999v255.805h-222v85.929l85 84.932v340.731h-42v85.932h425.995v-85.932h-41.997zM256.333 478.031l-52-50.962h274l-52 50.962v374.704h-170v-374.704zM938.663 903.609h-290.357v-86h290.357v86zM597.331 689.608v-84h341.332v84h-341.332zM648.304 426.536v-34.929h290.357v86.004h-309.472l19.113-51.069z"
        />
      </SvgIcon>
    );
  })
);

export const MenuPinnedOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuPinnedOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512.334 852.732v-340.731l84.999-84.932v-85.929h-221.998v-255.805h-67.999v255.805h-222v85.929l85 84.932v340.731h-42v85.932h425.995v-85.932h-41.997zM256.333 478.031l-52-50.962h274l-52 50.962v374.704h-170v-374.704zM938.663 903.609h-290.357v-86h290.357v86zM597.331 689.608v-84h341.332v84h-341.332zM648.304 426.536v-34.929h290.357v86.004h-309.472l19.113-51.069z"
        />
      </SvgIcon>
    );
  })
);
