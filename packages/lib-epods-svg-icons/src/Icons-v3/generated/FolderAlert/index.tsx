/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderAlert = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderAlertIcon" ref={ref} {...props}>
        <path d="M320 256H362.66V149.33H320zM320 128H362.66V85.33H320zM490.66 170.66A149.33 149.33 0 0 0 218.66 85.33H64A42.66 42.66 0 0 0 21.33 128V384C21.33 407.46 40.53 426.66 64 426.66H192L234.66 384H405.33A42.66 42.66 0 0 0 448 341.33V275.20A149.33 149.33 0 0 0 490.66 170.66M341.33 277.33A106.66 106.66 0 1 1 341.33 64A106.66 106.66 0 0 1 341.33 277.33M341.33 277.33" />
      </SvgIcon>
    );
  })
);

FolderAlert.displayName = 'FolderAlert';

export { FolderAlert };
export type { IconComponentProps } from '../types';
