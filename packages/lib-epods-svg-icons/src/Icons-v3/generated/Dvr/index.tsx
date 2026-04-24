/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Dvr = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DvrIcon" ref={ref} {...props}>
        <path d="M148.90 256V212.90H107.09V256zM148.90 340.90V299.09H107.09V340.90zM404.90 256V212.90H171.09V256zM404.90 340.90V299.09H171.09V340.90zM448 148.90V404.90H64V148.90zM448 448C471.04 448 491.09 427.94 491.09 404.90L490.02 148.90C490.02 126.08 470.82 107.09 448 107.09H340.90V64H171.09V107.09H64A42.66 42.66 0 0 0 20.90 148.90V404.90C20.90 427.94 40.96 448 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

Dvr.displayName = 'Dvr';

export { Dvr };
export type { IconComponentProps } from '../types';
