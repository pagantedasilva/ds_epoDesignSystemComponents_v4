/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderSearch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderSearchIcon" ref={ref} {...props}>
        <path d="M352 256A95.57 95.57 0 0 0 433.06 108.80L499.2 42.66L469.33 12.80L402.77 78.50A95.78 95.78 0 0 0 256 160C256 213.33 298.66 256 352 256M352 213.33A53.33 53.33 0 1 1 352 106.66A53.33 53.33 0 0 1 352 213.33M192 426.66L234.66 384H405.33A42.66 42.66 0 0 0 448 341.33V260.26A138.66 138.66 0 0 1 213.33 160C213.33 132.48 221.22 106.66 234.66 85.33H64A42.66 42.66 0 0 0 21.33 128V384C21.33 407.46 40.53 426.66 64 426.66zM192 426.66" />
      </SvgIcon>
    );
  })
);

FolderSearch.displayName = 'FolderSearch';

export { FolderSearch };
export type { IconComponentProps } from '../types';
