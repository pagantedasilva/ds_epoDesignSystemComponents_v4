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
        <path d="M347.73 292.26A95.57 95.57 0 0 0 428.8 145.06L494.93 78.93L465.06 49.06L398.50 114.77A95.78 95.78 0 0 0 251.73 196.26C251.73 249.6 294.39 292.26 347.73 292.26M347.73 249.6A53.33 53.33 0 1 1 347.73 142.93A53.33 53.33 0 0 1 347.73 249.6M187.73 462.93L230.4 420.26H401.06A42.66 42.66 0 0 0 443.73 377.6V296.53A138.66 138.66 0 0 1 209.06 196.26C209.06 168.74 216.95 142.93 230.4 121.6H59.73A42.66 42.66 0 0 0 17.06 164.26V420.26C17.06 443.73 36.26 462.93 59.73 462.93zM187.73 462.93" />
      </SvgIcon>
    );
  })
);

FolderSearch.displayName = 'FolderSearch';

export { FolderSearch };
export type { IconComponentProps } from '../types';
