/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pen = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PenIcon" ref={ref} {...props}>
        <path d="M441.81 361.81C434.56 354.56 427.52 347.52 427.30 340.48C426.66 333.65 433.92 326.61 440.74 320C450.98 309.33 461.01 299.73 460.58 289.28S449.28 267.94 438.4 257.28L350.29 168.96L320 199.25L410.66 289.70L390.18 310.18L359.89 280.10L279.89 360.10L361.81 441.81A21.33 21.33 0 0 0 391.89 441.81L441.81 391.89A21.33 21.33 0 0 0 441.81 362.02M64 144L267.94 348.16L347.94 268.16L144 64H64zM64 144" />
      </SvgIcon>
    );
  })
);

Pen.displayName = 'Pen';

export { Pen };
export type { IconComponentProps } from '../types';
