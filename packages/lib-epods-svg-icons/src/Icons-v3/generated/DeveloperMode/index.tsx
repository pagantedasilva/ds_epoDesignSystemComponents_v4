/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DeveloperMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeveloperModeIcon" ref={ref} {...props}>
        <path d="M363.09 107.09V148.90H404.90V64C404.90 40.96 385.92 20.90 363.09 20.90H148.90A42.66 42.66 0 0 0 107.09 64V148.90H148.90V107.09zM212.90 188.16L183.04 158.08L84.90 256L183.04 354.13L212.90 324.05L145.92 256zM328.96 158.08L299.09 187.94L366.08 256L299.09 324.05L328.96 353.92L427.09 256zM148.90 404.90V363.09H107.09V448C107.09 471.04 126.08 491.09 148.90 491.09L363.09 490.02C385.92 490.02 404.90 470.82 404.90 448V363.09H363.09V404.90zM148.90 404.90" />
      </SvgIcon>
    );
  })
);

DeveloperMode.displayName = 'DeveloperMode';

export { DeveloperMode };
export type { IconComponentProps } from '../types';
