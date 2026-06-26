/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Work = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WorkIcon" ref={ref} {...props}>
        <path d="M299.09 384V427.09H212.90V384zM427.09 384C450.98 384 468.90 364.8 468.90 340.90V107.09C468.90 82.98 450.98 64 427.09 64H84.90C61.01 64 43.09 83.2 43.09 107.09V340.90C43.09 365.01 61.01 384 84.90 384H171.09V427.09C171.09 450.98 189.01 468.90 212.90 468.90H299.09C322.98 468.90 340.90 450.98 340.90 427.09V384zM427.09 384" />
      </SvgIcon>
    );
  })
);

Work.displayName = 'Work';

export { Work };
export type { IconComponentProps } from '../types';
