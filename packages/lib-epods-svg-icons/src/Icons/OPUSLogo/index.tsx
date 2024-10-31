import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const OPUSLogo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OPUSLogo'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M213.333 128h597.333v276.736l-85.333 85.333v-276.736h-426.667v597.333l426.667-0.128 85.333-85.333v170.795h-597.333v-768zM597.248 682.667h-234.581v64h298.581l-64-64zM469.248 554.667l64 64h-170.581v-64h106.581zM805.803 509.867l30.165-30.165 60.203 60.501-180.907 180.907-60.331-60.373 30.208-30.165-150.869-150.827-30.165 30.165-60.203-60.501 180.907-180.907 60.331 60.373-30.080 30.293 45.141 45.141 193.579-193.579 60.117 60.587-193.365 193.323 45.227 45.227z" />
      </SvgIcon>
    );
  })
);
