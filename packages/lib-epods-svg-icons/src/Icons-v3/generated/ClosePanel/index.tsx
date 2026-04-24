/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ClosePanel = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ClosePanelIcon" ref={ref} {...props}>
        <path d="M127.36 127.36V426.66H85.33V127.14A41.6 41.6 0 0 1 126.29 85.33H426.66V127.36zM354.98 211.62L242.98 212.26L426.66 396.16L397.01 426.02L213.33 241.92V352.85L170.02 354.13V169.17H354.98zM354.98 211.62" />
      </SvgIcon>
    );
  })
);

ClosePanel.displayName = 'ClosePanel';

export { ClosePanel };
export type { IconComponentProps } from '../types';
