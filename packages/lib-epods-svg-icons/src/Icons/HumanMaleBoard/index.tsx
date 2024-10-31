import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const HumanMaleBoard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HumanMaleBoard'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M853.333 298.667c47.128 0 85.333 38.205 85.333 85.333v0 469.333c0 47.128-38.205 85.333-85.333 85.333v0h-449.707c14.933-26.027 23.040-55.467 23.040-85.333h426.667v-469.333h-384v-85.333zM640 725.333v-85.333h-256v-554.667h-85.333v256h-85.333v-256h-85.333v341.333h-64v213.333c0 47.128 38.205 85.333 85.333 85.333v0h490.667zM341.333 853.333c0-47.128-38.205-85.333-85.333-85.333v0c-47.128 0-85.333 38.205-85.333 85.333v0c0 47.128 38.205 85.333 85.333 85.333v0c47.128 0 85.333-38.205 85.333-85.333v0z" />
      </SvgIcon>
    );
  })
);
