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
        <path d="M107.09 117.54H404.90V74.45H107.09zM404.90 309.54L256 160.64L107.09 309.54H192V437.54H320V309.54zM404.90 309.54" />
      </SvgIcon>
    );
  })
);

FileDownload.displayName = 'FileDownload';

export { FileDownload };
export type { IconComponentProps } from '../types';
