import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReplyAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640c298-42 428-256 470-470-106 150-256 218-470 218v-174l-298 298 298 298v-170zM298 682l-170-170 170-170v-128l-298 298 298 298v-128z"
        />
      </SvgIcon>
    );
  })
);

export const ReplyAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReplyAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640c298-42 428-256 470-470-106 150-256 218-470 218v-174l-298 298 298 298v-170zM298 682l-170-170 170-170v-128l-298 298 298 298v-128z"
        />
      </SvgIcon>
    );
  })
);
