/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalMall = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalMallIcon" ref={ref} {...props}>
        <path d="M256 235.09C315.09 235.09 363.09 282.02 363.09 340.90H320C320 305.92 290.98 276.90 256 276.90S192 305.92 192 340.90H148.90A106.66 106.66 0 0 1 256 235.09M256 448C221.01 448 192 418.98 192 384H320C320 418.98 290.98 448 256 448M404.90 384C427.94 384 448 363.94 448 340.90V84.90C448 62.08 427.94 43.09 404.90 43.09H107.09A42.66 42.66 0 0 0 64 84.90V340.90C64 363.94 84.05 384 107.09 384H148.90A107.09 107.09 0 0 0 363.09 384zM404.90 384" />
      </SvgIcon>
    );
  })
);

LocalMall.displayName = 'LocalMall';

export { LocalMall };
export type { IconComponentProps } from '../types';
