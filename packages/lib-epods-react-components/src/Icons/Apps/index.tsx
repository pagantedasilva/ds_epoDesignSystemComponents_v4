import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Apps'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 170v172h172v-172h-172zM682 426v172h172v-172h-172zM426 682v172h172v-172h-172zM682 854h172v-172h-172v172zM426 426v172h172v-172h-172zM170 426v172h172v-172h-172zM170 170v172h172v-172h-172zM426 170v172h172v-172h-172zM170 682v172h172v-172h-172z"
        />
      </SvgIcon>
    );
  })
);

export const Apps = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Apps'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 170v172h172v-172h-172zM682 426v172h172v-172h-172zM426 682v172h172v-172h-172zM682 854h172v-172h-172v172zM426 426v172h172v-172h-172zM170 426v172h172v-172h-172zM170 170v172h172v-172h-172zM426 170v172h172v-172h-172zM170 682v172h172v-172h-172z"
        />
      </SvgIcon>
    );
  })
);
