/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ViewArray = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ViewArrayIcon" ref={ref} {...props}>
        <path d="M160.64 117.54V394.45H352.64V117.54zM373.54 394.45H437.54V117.54H373.54zM74.45 117.54V394.45H138.45V117.54zM74.45 117.54" />
      </SvgIcon>
    );
  })
);

ViewArray.displayName = 'ViewArray';

export { ViewArray };
export type { IconComponentProps } from '../types';
