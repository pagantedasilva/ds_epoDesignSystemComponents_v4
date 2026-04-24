/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HouseCircleOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HouseCircleOutlineIcon" ref={ref} {...props}>
        <path d="M256 85.33C162.13 85.33 85.33 162.13 85.33 256S162.13 426.66 256 426.66S426.66 349.86 426.66 256S349.86 85.33 256 85.33M256 469.33C138.66 469.33 42.66 373.33 42.66 256S138.66 42.66 256 42.66S469.33 138.66 469.33 256S373.33 469.33 256 469.33M234.66 213.33H277.33V149.33H341.33V256H384L256 362.66L128 256H170.66V149.33H234.66zM234.66 213.33" />
      </SvgIcon>
    );
  })
);

HouseCircleOutline.displayName = 'HouseCircleOutline';

export { HouseCircleOutline };
export type { IconComponentProps } from '../types';
