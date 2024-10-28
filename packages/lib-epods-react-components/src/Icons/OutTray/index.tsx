import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OutTray'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M212.907 896h597.76c46.933 0 85.333-37.973 85.333-85.333v-597.333c0-46.933-38.4-85.333-85.333-85.333h-597.76c-47.36 0-84.907 38.4-84.907 85.333l0.427 597.333c0 47.36 37.12 85.333 84.48 85.333zM640 384h170.667v426.667h-597.76v-426.667h171.093c0-70.827 57.6-128 128-128s128 57.173 128 128zM468.902 594.368v-228.467h86.195v228.467l75.422-88.849 52.147 61.431-170.667 201.050-170.667-201.050 52.148-61.431 75.421 88.849z"
        />
      </SvgIcon>
    );
  })
);

export const OutTray = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OutTray'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M212.907 896h597.76c46.933 0 85.333-37.973 85.333-85.333v-597.333c0-46.933-38.4-85.333-85.333-85.333h-597.76c-47.36 0-84.907 38.4-84.907 85.333l0.427 597.333c0 47.36 37.12 85.333 84.48 85.333zM640 384h170.667v426.667h-597.76v-426.667h171.093c0-70.827 57.6-128 128-128s128 57.173 128 128zM468.902 594.368v-228.467h86.195v228.467l75.422-88.849 52.147 61.431-170.667 201.050-170.667-201.050 52.148-61.431 75.421 88.849z"
        />
      </SvgIcon>
    );
  })
);
