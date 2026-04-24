/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddMarker = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddMarkerIcon" ref={ref} {...props}>
        <path d="M167.04 362.66H208L245.33 259.62L259.62 220.37H261.33L275.62 259.62L311.04 362.66H352V152.96H316.37V264.96C316.37 270.29 316.37 275.62 318.29 282.66C318.29 288.00 320 295.04 320 300.37S321.70 311.04 321.70 316.37H320L302.29 268.37L266.66 174.29H248.96L213.33 268.37L197.33 316.37Q196.90 308.26 199.04 300.37C199.04 295.04 200.96 289.70 200.96 282.66C200.96 277.33 202.66 272 202.66 264.96V152.96H167.04zM42.66 469.33V42.66H469.33V469.33zM432 80H78.29V433.70H432zM432 80" />
      </SvgIcon>
    );
  })
);

AddMarker.displayName = 'AddMarker';

export { AddMarker };
export type { IconComponentProps } from '../types';
