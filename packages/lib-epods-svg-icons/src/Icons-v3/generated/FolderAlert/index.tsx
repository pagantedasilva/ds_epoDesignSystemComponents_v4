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
        <path d="M319.99 288.08H362.66V181.41H319.99zM319.99 160.08H362.66V117.41H319.99zM490.66 202.75A149.33 149.33 0 0 0 218.66 117.41H63.99A42.66 42.66 0 0 0 21.33 160.08V416.08C21.33 439.55 40.53 458.75 63.99 458.75H191.99L234.66 416.08H405.33A42.66 42.66 0 0 0 447.99 373.41V307.28A149.33 149.33 0 0 0 490.66 202.75M341.33 309.41A106.66 106.66 0 1 1 341.33 96.08A106.66 106.66 0 0 1 341.33 309.41M341.33 309.41" />
      </SvgIcon>
    );
  })
);

FolderAlert.displayName = 'FolderAlert';

export { FolderAlert };
export type { IconComponentProps } from '../types';
