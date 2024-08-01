import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MosaicA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 896v-768h-768v768h768zM810.667 810.667h-597.333v-597.333h597.333v597.333z"
        />
      </SvgIcon>
    );
  })
);

export const MosaicA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MosaicA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 896v-768h-768v768h768zM810.667 810.667h-597.333v-597.333h597.333v597.333z"
        />
      </SvgIcon>
    );
  })
);
