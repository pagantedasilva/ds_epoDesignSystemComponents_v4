import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Crop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 298h684v-84h-172v-172h-84v172h-428c-46 0-84 38-84 84v428h-172v84h172v172h84v-684zM726 384v342h-342v84h342c46 0 84-38 84-84v-342h-84z"
        />
      </SvgIcon>
    );
  })
);

export const Crop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Crop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 298h684v-84h-172v-172h-84v172h-428c-46 0-84 38-84 84v428h-172v84h172v172h84v-684zM726 384v342h-342v84h342c46 0 84-38 84-84v-342h-84z"
        />
      </SvgIcon>
    );
  })
);
