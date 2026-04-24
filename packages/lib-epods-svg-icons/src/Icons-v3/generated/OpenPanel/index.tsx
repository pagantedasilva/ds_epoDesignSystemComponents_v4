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
        <path d="M384.32 384.42V85.54H426.56V385.06Q426.56 393.59 423.57 401.49Q420.16 408.95 414.18 414.50A42.66 42.66 0 0 1 401.59 423.46A42.66 42.66 0 0 1 385.59 426.45H85.44V384.42zM298.98 269.43L114.88 85.54L85.44 115.41L269.33 298.87L157.33 299.94V342.61H341.86V157.43L298.98 158.07zM298.98 269.43" />
      </SvgIcon>
    );
  })
);

OpenPanel.displayName = 'OpenPanel';

export { OpenPanel };
export type { IconComponentProps } from '../types';
