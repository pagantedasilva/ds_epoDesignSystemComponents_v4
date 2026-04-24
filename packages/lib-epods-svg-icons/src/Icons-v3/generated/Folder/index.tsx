/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Folder = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderIcon" ref={ref} {...props}>
        <path d="M212.90 427.09L256.00 384H427.09C449.92 384 468.90 363.94 468.90 340.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09zM212.90 427.09" />
      </SvgIcon>
    );
  })
);

Folder.displayName = 'Folder';

export { Folder };
export type { IconComponentProps } from '../types';
