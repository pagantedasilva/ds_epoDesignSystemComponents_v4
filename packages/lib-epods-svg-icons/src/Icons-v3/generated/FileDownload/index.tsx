/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FileDownload = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FileDownloadIcon" ref={ref} {...props}>
        <path d="M107.09 128H404.90V84.90H107.09zM404.90 320L256 171.09L107.09 320H192V448H320V320zM404.90 320" />
      </SvgIcon>
    );
  })
);

FileDownload.displayName = 'FileDownload';

export { FileDownload };
export type { IconComponentProps } from '../types';
