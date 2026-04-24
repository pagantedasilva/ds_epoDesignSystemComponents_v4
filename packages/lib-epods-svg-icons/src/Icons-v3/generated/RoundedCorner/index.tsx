/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const RoundedCorner = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RoundedCornerIcon" ref={ref} {...props}>
        <path d="M447.99 340.90V235.09H404.90V340.90C404.90 375.89 375.89 404.90 340.90 404.90H235.09V447.99H340.90A106.66 106.66 0 0 0 447.99 340.90M63.99 63.99V107.09H107.09V63.99zM148.90 63.99V107.09H191.99V63.99zM235.09 63.99V107.09H276.90V63.99zM148.90 404.90V447.99H191.99V404.90zM63.99 404.90V447.99H107.09V404.90zM63.99 319.99V363.09H107.09V319.99zM63.99 148.90V191.99H107.09V148.90zM63.99 235.09V276.90H107.09V235.09zM404.90 148.90V191.99H447.99V148.90zM404.90 107.09H447.99V63.99H404.90zM404.90 107.09" />
      </SvgIcon>
    );
  })
);

RoundedCorner.displayName = 'RoundedCorner';

export { RoundedCorner };
export type { IconComponentProps } from '../types';
