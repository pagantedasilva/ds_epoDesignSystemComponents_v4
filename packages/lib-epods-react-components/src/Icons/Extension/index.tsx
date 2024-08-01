import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Extension'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 554c58 0 108-48 108-106s-50-106-108-106h-64v-172c0-46-38-84-84-84h-162v64c0 64-52 114-116 114s-116-50-116-114v-64h-162c-46 0-84 38-84 84v162h64c64 0 114 52 114 116s-50 116-114 116h-64v162c0 46 38 84 84 84h172v64c0 58 48 108 106 108s106-50 106-108v-64h172c46 0 84-38 84-84v-172h64z"
        />
      </SvgIcon>
    );
  })
);

export const Extension = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Extension'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 554c58 0 108-48 108-106s-50-106-108-106h-64v-172c0-46-38-84-84-84h-162v64c0 64-52 114-116 114s-116-50-116-114v-64h-162c-46 0-84 38-84 84v162h64c64 0 114 52 114 116s-50 116-114 116h-64v162c0 46 38 84 84 84h172v64c0 58 48 108 106 108s106-50 106-108v-64h172c46 0 84-38 84-84v-172h64z"
        />
      </SvgIcon>
    );
  })
);
