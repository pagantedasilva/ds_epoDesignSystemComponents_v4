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
        <path d="M426.66 371.62V113.49A70.4 70.4 0 0 0 355.62 42.66H225.49C206.50 42.66 188.37 50.34 175.14 64L35.62 205.65S58.02 227.62 58.66 227.84A21.33 21.33 0 0 0 83.41 229.97C84.05 229.97 160.00 186.45 160.00 186.45V398.29A26.66 26.66 0 0 0 186.66 424.96A26.66 26.66 0 0 0 213.33 398.29V273.70H231.04V442.66A26.66 26.66 0 0 0 257.70 469.33C272.64 469.33 284.37 457.38 284.37 442.66V273.70H302.29V425.17A26.66 26.66 0 0 0 347.73 443.73Q355.41 435.84 355.62 424.96V273.49H373.33V371.62A26.66 26.66 0 0 0 400 398.29A26.66 26.66 0 0 0 426.66 371.62M426.66 371.62" />
      </SvgIcon>
    );
  })
);

PanTool.displayName = 'PanTool';

export { PanTool };
export type { IconComponentProps } from '../types';
