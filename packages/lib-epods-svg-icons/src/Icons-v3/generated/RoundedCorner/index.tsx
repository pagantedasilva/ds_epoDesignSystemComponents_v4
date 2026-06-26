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
        <path d="M448 340.90V235.09H404.90V340.90C404.90 375.89 375.89 404.90 340.90 404.90H235.09V448H340.90A106.66 106.66 0 0 0 448 340.90M64 64V107.09H107.09V64zM148.90 64V107.09H192V64zM235.09 64V107.09H276.90V64zM148.90 404.90V448H192V404.90zM64 404.90V448H107.09V404.90zM64 320V363.09H107.09V320zM64 148.90V192H107.09V148.90zM64 235.09V276.90H107.09V235.09zM404.90 148.90V192H448V148.90zM404.90 107.09H448V64H404.90zM404.90 107.09" />
      </SvgIcon>
    );
  })
);

RoundedCorner.displayName = 'RoundedCorner';

export { RoundedCorner };
export type { IconComponentProps } from '../types';
