/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WrapText = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WrapTextIcon" ref={ref} {...props}>
        <path d="M363.09 276.90A84.90 84.90 0 1 0 363.09 107.09H320V64L256 128L320 192V148.90H368C391.04 148.90 411.09 168.96 411.09 192S391.04 235.09 368 235.09H84.90V276.90zM427.09 404.90V363.09H84.90V404.90zM84.90 107.09V148.90H212.90V107.09zM84.90 107.09" />
      </SvgIcon>
    );
  })
);

WrapText.displayName = 'WrapText';

export { WrapText };
export type { IconComponentProps } from '../types';
