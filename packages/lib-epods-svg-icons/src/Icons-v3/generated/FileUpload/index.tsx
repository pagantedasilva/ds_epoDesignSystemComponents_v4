/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FileUpload = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FileUploadIcon" ref={ref} {...props}>
        <path d="M107.09 128H404.90V84.90H107.09zM192 171.09V299.09H107.09L256 448L404.90 299.09H320V171.09zM192 171.09" />
      </SvgIcon>
    );
  })
);

FileUpload.displayName = 'FileUpload';

export { FileUpload };
export type { IconComponentProps } from '../types';
