/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CropFree = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CropFreeIcon" ref={ref} {...props}>
        <path d="M404.90 448C427.94 448 448 427.94 448 404.90V320H404.90V404.90H320V448zM404.90 107.09V192H448V107.09C448 84.05 427.94 64 404.90 64H320V107.09zM107.09 192V107.09H192V64H107.09A43.94 43.94 0 0 0 64 107.09V192zM64 404.90C64 427.94 84.05 448 107.09 448H192V404.90H107.09V320H64zM64 404.90" />
      </SvgIcon>
    );
  })
);

CropFree.displayName = 'CropFree';

export { CropFree };
export type { IconComponentProps } from '../types';
