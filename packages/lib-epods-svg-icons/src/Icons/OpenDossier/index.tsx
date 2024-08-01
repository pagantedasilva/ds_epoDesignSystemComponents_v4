import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenDossier'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M806.186 170.668h-640c-47.36 0-85.333 38.4-85.333 85.333v512c0 47.36 37.973 85.333 85.333 85.333h256l85.333-85.333h298.667c22.63 0 44.335-8.99 60.339-24.994s24.994-37.708 24.994-60.34h-725.333v-426.667l91.307 341.333h728.32l-97.28-362.667c-9.813-37.12-43.093-64-82.347-64z"
        />
      </SvgIcon>
    );
  })
);

export const OpenDossier = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenDossier'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M806.186 170.668h-640c-47.36 0-85.333 38.4-85.333 85.333v512c0 47.36 37.973 85.333 85.333 85.333h256l85.333-85.333h298.667c22.63 0 44.335-8.99 60.339-24.994s24.994-37.708 24.994-60.34h-725.333v-426.667l91.307 341.333h728.32l-97.28-362.667c-9.813-37.12-43.093-64-82.347-64z"
        />
      </SvgIcon>
    );
  })
);
