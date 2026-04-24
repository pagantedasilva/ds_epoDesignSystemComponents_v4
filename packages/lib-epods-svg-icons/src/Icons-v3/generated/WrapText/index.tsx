/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WrapText = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WrapTextIcon" ref={ref} {...props}>
        <path d="M352.64 298.45A84.90 84.90 0 1 0 352.64 128.64H309.54V85.54L245.54 149.54L309.54 213.54V170.45H357.54C380.58 170.45 400.64 190.50 400.64 213.54S380.58 256.64 357.54 256.64H74.45V298.45zM416.64 426.45V384.64H74.45V426.45zM74.45 128.64V170.45H202.45V128.64zM74.45 128.64" />
      </SvgIcon>
    );
  })
);

WrapText.displayName = 'WrapText';

export { WrapText };
export type { IconComponentProps } from '../types';
