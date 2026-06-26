/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WifiTethering = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WifiTetheringIcon" ref={ref} {...props}>
        <path d="M256 448A212.48 212.48 0 0 0 468.90 235.09C468.90 156.16 427.09 87.04 363.09 49.92L340.90 87.04A172.8 172.8 0 0 1 427.09 235.09A170.66 170.66 0 0 1 256 404.90A170.66 170.66 0 0 1 170.02 87.04L148.90 49.92A213.33 213.33 0 0 0 43.09 235.09A212.48 212.48 0 0 0 256 448M384 235.09C384 188.16 357.97 145.92 320 124.16L299.09 161.06A85.76 85.76 0 0 1 256 320A85.76 85.76 0 0 1 212.90 161.06L192 123.73C154.02 145.70 128 187.73 128 234.66C128 305.70 184.96 362.66 256 362.66S384 305.70 384 234.66M256 276.48C279.04 276.48 299.09 257.49 299.09 234.66C299.09 211.62 279.04 191.57 256 191.57A43.94 43.94 0 0 0 212.90 234.66C212.90 257.49 232.96 276.48 256 276.48M256 276.48" />
      </SvgIcon>
    );
  })
);

WifiTethering.displayName = 'WifiTethering';

export { WifiTethering };
export type { IconComponentProps } from '../types';
