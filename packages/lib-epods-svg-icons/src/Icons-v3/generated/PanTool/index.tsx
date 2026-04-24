/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PanTool = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PanToolIcon" ref={ref} {...props}>
        <path d="M451.51 371.62V113.49A70.4 70.4 0 0 0 380.47 42.66H250.34C231.35 42.66 213.22 50.34 199.99 64.00L60.47 205.65S82.87 227.62 83.51 227.84A21.33 21.33 0 0 0 108.26 229.97C108.90 229.97 184.85 186.45 184.85 186.45V398.29A26.66 26.66 0 0 0 211.51 424.96A26.66 26.66 0 0 0 238.18 398.29V273.70H255.89V442.66A26.66 26.66 0 0 0 282.55 469.33C297.49 469.33 309.22 457.38 309.22 442.66V273.70H327.14V425.17A26.66 26.66 0 0 0 372.58 443.73Q380.26 435.84 380.47 424.96V273.49H398.18V371.62A26.66 26.66 0 0 0 424.85 398.29A26.66 26.66 0 0 0 451.51 371.62M451.51 371.62" />
      </SvgIcon>
    );
  })
);

PanTool.displayName = 'PanTool';

export { PanTool };
export type { IconComponentProps } from '../types';
