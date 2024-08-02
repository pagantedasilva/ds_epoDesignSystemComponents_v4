import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GridOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 682v172h-172v-172h172zM854 426v172h-172v-172h172zM854 170v172h-172v-172h172zM598 682v172h-172v-172h172zM598 426v172h-172v-172h172zM598 170v172h-172v-172h172zM342 682v172h-172v-172h172zM342 426v172h-172v-172h172zM342 170v172h-172v-172h172zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const GridOn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GridOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 682v172h-172v-172h172zM854 426v172h-172v-172h172zM854 170v172h-172v-172h172zM598 682v172h-172v-172h172zM598 426v172h-172v-172h172zM598 170v172h-172v-172h172zM342 682v172h-172v-172h172zM342 426v172h-172v-172h172zM342 170v172h-172v-172h172zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
