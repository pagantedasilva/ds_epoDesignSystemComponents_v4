/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ImportExport = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ImportExportIcon" ref={ref} {...props}>
        <path d="M340.90 148.90H404.90L320 64L235.09 148.90H299.09V299.09H340.90zM192 448L276.90 363.09H212.90V212.90H171.09V363.09H107.09zM192 448" />
      </SvgIcon>
    );
  })
);

ImportExport.displayName = 'ImportExport';

export { ImportExport };
export type { IconComponentProps } from '../types';
