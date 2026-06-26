/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OpenPanel = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OpenPanelIcon" ref={ref} {...props}>
        <path d="M384.42 384.42V85.54H426.66V385.06Q426.66 393.6 423.68 401.49Q420.26 408.96 414.29 414.50A42.66 42.66 0 0 1 401.70 423.46A42.66 42.66 0 0 1 385.70 426.45H85.54V384.42zM299.09 269.44L114.98 85.54L85.54 115.41L269.44 298.88L157.44 299.94V342.61H341.97V157.44L299.09 158.07zM299.09 269.44" />
      </SvgIcon>
    );
  })
);

OpenPanel.displayName = 'OpenPanel';

export { OpenPanel };
export type { IconComponentProps } from '../types';
