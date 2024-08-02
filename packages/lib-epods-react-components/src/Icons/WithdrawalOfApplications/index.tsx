import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WithdrawalOfApplications'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M352 128l-224 224v320l224 224h320l224-224v-320l-224-224h-320zM390.4 330.667l121.6 121.6 121.6-121.6 59.733 59.733-121.6 121.6 121.6 121.6-59.733 59.733-121.6-121.6-121.6 121.6-59.733-59.733 121.6-121.6-121.6-121.6 59.733-59.733zM388.267 213.333h247.467l174.933 174.933v247.467l-174.933 174.933h-247.467l-174.933-174.933v-247.467l174.933-174.933z"
        />
      </SvgIcon>
    );
  })
);

export const WithdrawalOfApplications = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WithdrawalOfApplications'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M352 128l-224 224v320l224 224h320l224-224v-320l-224-224h-320zM390.4 330.667l121.6 121.6 121.6-121.6 59.733 59.733-121.6 121.6 121.6 121.6-59.733 59.733-121.6-121.6-121.6 121.6-59.733-59.733 121.6-121.6-121.6-121.6 59.733-59.733zM388.267 213.333h247.467l174.933 174.933v247.467l-174.933 174.933h-247.467l-174.933-174.933v-247.467l174.933-174.933z"
        />
      </SvgIcon>
    );
  })
);
