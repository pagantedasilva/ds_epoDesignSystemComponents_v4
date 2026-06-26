/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CloudUpload = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloudUploadIcon" ref={ref} {...props}>
        <path d="M299.09 235.09H363.09L256 340.90L148.90 235.09H212.90V148.90H299.09zM413.01 298.02A106.66 106.66 0 0 0 404.90 84.90H128A127.57 127.57 0 0 0 113.92 340.05A160 160 0 0 0 413.01 298.02M413.01 298.02" />
      </SvgIcon>
    );
  })
);

CloudUpload.displayName = 'CloudUpload';

export { CloudUpload };
export type { IconComponentProps } from '../types';
