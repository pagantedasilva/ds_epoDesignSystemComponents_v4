import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Table'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 128v768h768v-768h-768zM213.333 640h597.333v170.667h-597.333v-170.667zM440.533 426.667h142.933v128h-142.933v-128zM440.533 213.333h142.933v128h-142.933v-128zM213.333 426.667h141.867v128h-141.867v-128zM668.8 426.667h141.867v128h-141.867v-128zM213.333 213.333h141.867v128h-141.867v-128zM668.8 213.333h141.867v128h-141.867v-128z"
        />
      </SvgIcon>
    );
  })
);

export const Table = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Table'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 128v768h768v-768h-768zM213.333 640h597.333v170.667h-597.333v-170.667zM440.533 426.667h142.933v128h-142.933v-128zM440.533 213.333h142.933v128h-142.933v-128zM213.333 426.667h141.867v128h-141.867v-128zM668.8 426.667h141.867v128h-141.867v-128zM213.333 213.333h141.867v128h-141.867v-128zM668.8 213.333h141.867v128h-141.867v-128z"
        />
      </SvgIcon>
    );
  })
);
