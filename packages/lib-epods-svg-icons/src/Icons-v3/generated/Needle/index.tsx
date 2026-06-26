/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Needle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NeedleIcon" ref={ref} {...props}>
        <path d="M237.86 188.16L207.57 218.24L237.86 248.53L267.73 218.24L298.02 248.53L267.94 278.40L297.81 308.69L328.32 278.61L358.4 308.48L298.02 369.06L147.2 218.24L207.57 157.86zM65.70 106.66L132.26 172.8L87.04 218.24L298.02 429.44L343.46 384L373.33 414.29L343.46 444.58L373.33 474.66L464 384L433.92 354.13L403.62 384L373.33 354.13L418.77 308.69L207.57 97.49L162.34 142.93L65.70 46.08zM65.70 106.66" />
      </SvgIcon>
    );
  })
);

Needle.displayName = 'Needle';

export { Needle };
export type { IconComponentProps } from '../types';
