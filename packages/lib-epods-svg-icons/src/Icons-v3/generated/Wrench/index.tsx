/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Wrench = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WrenchIcon" ref={ref} {...props}>
        <path d="M484.05 107.09C493.01 100.90 493.01 85.97 481.92 77.01L432.85 27.94C424.10 18.98 411.94 18.98 402.98 27.94L208.85 222.08C160 202.88 103.04 212.90 62.08 254.08A136.53 136.53 0 0 0 33.92 411.94L128 320L192 384L100.05 475.94A140.8 140.8 0 0 0 257.92 448A136.53 136.53 0 0 0 289.92 300.8zM484.05 107.09" />
      </SvgIcon>
    );
  })
);

Wrench.displayName = 'Wrench';

export { Wrench };
export type { IconComponentProps } from '../types';
