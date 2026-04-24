/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Tablet = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TabletIcon" ref={ref} {...props}>
        <path d="M404.90 128V384H107.09V128zM448 427.09C471.04 427.09 491.09 407.04 491.09 384L490.02 128C490.02 104.96 470.82 84.90 448 84.90H64A43.94 43.94 0 0 0 20.90 128V384C20.90 407.04 40.96 427.09 64 427.09zM448 427.09" />
      </SvgIcon>
    );
  })
);

Tablet.displayName = 'Tablet';

export { Tablet };
export type { IconComponentProps } from '../types';
