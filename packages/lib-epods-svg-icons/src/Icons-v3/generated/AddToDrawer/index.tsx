/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddToDrawer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddToDrawerIcon" ref={ref} {...props}>
        <path d="M427.62 341.54V127.14H125.12V157.01H82.66V127.14A42.66 42.66 0 0 1 95.46 96.42Q107.84 83.62 124.90 83.84H427.84Q445.33 83.84 457.49 97.06Q470.08 109.86 470.08 127.14V341.54Q470.08 359.04 457.28 371.84Q444.69 384.64 427.84 384.64H296.64L253.54 428.16H124.90Q107.2 428.16 94.82 414.93Q82.66 402.13 82.66 384.85V307.62H124.90V341.76zM280.64 232.32L204.48 157.01L182.72 178.56L221.76 216.96H41.92V247.68H221.76L182.93 286.08L204.48 307.62zM280.64 232.32" />
      </SvgIcon>
    );
  })
);

AddToDrawer.displayName = 'AddToDrawer';

export { AddToDrawer };
export type { IconComponentProps } from '../types';
