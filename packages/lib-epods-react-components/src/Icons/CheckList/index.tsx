import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CheckList'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 725.333h-384v-85.333h384v85.333zM938.667 384h-384v-85.333h384v85.333zM236.373 554.667l-151.040 151.040 60.16 60.16 90.453-90.453 180.907 180.907 60.16-60.16-240.64-241.493zM236.373 213.333l-151.040 151.040 60.16 60.16 90.453-90.453 180.907 180.907 60.16-60.16-240.64-241.493z"
        />
      </SvgIcon>
    );
  })
);

export const CheckList = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CheckList'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 725.333h-384v-85.333h384v85.333zM938.667 384h-384v-85.333h384v85.333zM236.373 554.667l-151.040 151.040 60.16 60.16 90.453-90.453 180.907 180.907 60.16-60.16-240.64-241.493zM236.373 213.333l-151.040 151.040 60.16 60.16 90.453-90.453 180.907 180.907 60.16-60.16-240.64-241.493z"
        />
      </SvgIcon>
    );
  })
);
