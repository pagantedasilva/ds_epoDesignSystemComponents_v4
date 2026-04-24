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
        <path d="M107.09 117.54H404.90V74.45H107.09zM192 160.64V288.64H107.09L256 437.54L404.90 288.64H320V160.64zM192 160.64" />
      </SvgIcon>
    );
  })
);

FileUpload.displayName = 'FileUpload';

export { FileUpload };
export type { IconComponentProps } from '../types';
