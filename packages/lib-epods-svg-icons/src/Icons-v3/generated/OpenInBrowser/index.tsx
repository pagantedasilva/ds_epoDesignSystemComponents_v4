/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OpenInBrowser = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OpenInBrowserIcon" ref={ref} {...props}>
        <path d="M256 299.09L340.90 212.90H276.90V84.90H235.09V212.90H171.09zM404.90 427.09C429.01 427.09 448 407.04 448 384V128C448 104.96 427.94 84.90 404.90 84.90H320V128H404.90V340.90H107.09V128H192V84.90H107.09A43.30 43.30 0 0 0 64 128V384C64 407.04 83.2 427.09 107.09 427.09zM404.90 427.09" />
      </SvgIcon>
    );
  })
);

OpenInBrowser.displayName = 'OpenInBrowser';

export { OpenInBrowser };
export type { IconComponentProps } from '../types';
