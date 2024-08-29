import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateIODegreesCcw'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M826 740c150-150 150-392 0-542-74-76-174-112-272-112-64 0-126 16-184 48l64 62c38-18 78-26 120-26 76 0 154 30 212 88 116 116 116 306 0 422-58 58-136 88-212 88v-138l-180 180 180 182v-138c98 0 198-38 272-114zM158 474l156-156 156 156-156 156zM314 750l276-276-276-276-278 276z"
        />
      </SvgIcon>
    );
  })
);

export const RotateIODegreesCcw = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateIODegreesCcw'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M826 740c150-150 150-392 0-542-74-76-174-112-272-112-64 0-126 16-184 48l64 62c38-18 78-26 120-26 76 0 154 30 212 88 116 116 116 306 0 422-58 58-136 88-212 88v-138l-180 180 180 182v-138c98 0 198-38 272-114zM158 474l156-156 156 156-156 156zM314 750l276-276-276-276-278 276z"
        />
      </SvgIcon>
    );
  })
);
