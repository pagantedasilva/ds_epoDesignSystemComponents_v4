/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderShared = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderSharedIcon" ref={ref} {...props}>
        <path d="M404.90 148.90V171.09C404.90 198.82 347.94 212.90 320.00 212.90S235.09 199.04 235.09 171.09V148.90zM320.00 320C296.96 320 276.90 299.94 276.90 276.90A43.09 43.09 0 0 1 362.88 276.90A43.52 43.52 0 0 1 320.00 320M427.09 384C449.92 384 468.90 363.94 468.90 340.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H212.90L256.00 384zM427.09 384" />
      </SvgIcon>
    );
  })
);

FolderShared.displayName = 'FolderShared';

export { FolderShared };
export type { IconComponentProps } from '../types';
