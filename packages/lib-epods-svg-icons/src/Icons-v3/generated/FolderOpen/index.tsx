/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderOpen = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderOpenIcon" ref={ref} {...props}>
        <path d="M427.09 128V340.90H84.90V128zM427.09 384C449.92 384 468.90 363.94 468.90 340.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H212.90L256.00 384zM427.09 384" />
      </SvgIcon>
    );
  })
);

FolderOpen.displayName = 'FolderOpen';

export { FolderOpen };
export type { IconComponentProps } from '../types';
