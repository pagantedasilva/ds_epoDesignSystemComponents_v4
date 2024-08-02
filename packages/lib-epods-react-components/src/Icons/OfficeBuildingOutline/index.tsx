import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfficeBuildingOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 896v-768h-256v149.333h-85.333v-149.333h-256v768h597.333zM640 725.333h85.333v85.333h-85.333v-85.333zM469.333 725.333h85.333v85.333h-85.333v-85.333zM298.667 725.333h85.333v85.333h-85.333v-85.333zM640 554.667h85.333v85.333h-85.333v-85.333zM469.333 554.667h85.333v85.333h-85.333v-85.333zM298.667 554.667h85.333v85.333h-85.333v-85.333zM640 384h85.333v85.333h-85.333v-85.333zM469.333 384h85.333v85.333h-85.333v-85.333zM298.667 384h85.333v85.333h-85.333v-85.333zM640 213.333h85.333v85.333h-85.333v-85.333zM298.667 213.333h85.333v85.333h-85.333v-85.333zM896 981.333h-768v-938.667h768v938.667z"
        />
      </SvgIcon>
    );
  })
);

export const OfficeBuildingOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfficeBuildingOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 896v-768h-256v149.333h-85.333v-149.333h-256v768h597.333zM640 725.333h85.333v85.333h-85.333v-85.333zM469.333 725.333h85.333v85.333h-85.333v-85.333zM298.667 725.333h85.333v85.333h-85.333v-85.333zM640 554.667h85.333v85.333h-85.333v-85.333zM469.333 554.667h85.333v85.333h-85.333v-85.333zM298.667 554.667h85.333v85.333h-85.333v-85.333zM640 384h85.333v85.333h-85.333v-85.333zM469.333 384h85.333v85.333h-85.333v-85.333zM298.667 384h85.333v85.333h-85.333v-85.333zM640 213.333h85.333v85.333h-85.333v-85.333zM298.667 213.333h85.333v85.333h-85.333v-85.333zM896 981.333h-768v-938.667h768v938.667z"
        />
      </SvgIcon>
    );
  })
);
