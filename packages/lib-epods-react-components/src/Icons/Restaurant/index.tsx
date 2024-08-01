import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Restaurant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768c0 76 96 170 214 170v-852h-106v340h-108v342zM470 640v298h84v-298c0-90-70-164-160-170v-384h-106v384c-90 6-160 80-160 170v298h86v-298h84v298h86v-298h86z"
        />
      </SvgIcon>
    );
  })
);

export const Restaurant = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Restaurant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768c0 76 96 170 214 170v-852h-106v340h-108v342zM470 640v298h84v-298c0-90-70-164-160-170v-384h-106v384c-90 6-160 80-160 170v298h86v-298h84v298h86v-298h86z"
        />
      </SvgIcon>
    );
  })
);
