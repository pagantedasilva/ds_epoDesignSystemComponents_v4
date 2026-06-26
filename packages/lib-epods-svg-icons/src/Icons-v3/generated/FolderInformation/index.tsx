/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderInformation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderInformationIcon" ref={ref} {...props}>
        <path d="M448 275.20V341.33A42.66 42.66 0 0 1 405.33 384H234.66L192 426.66H64A42.66 42.66 0 0 1 21.33 384V128C21.33 104.53 40.53 85.33 64 85.33H219.73A148.90 148.90 0 1 1 448 275.20M341.33 64C281.6 64 234.66 110.93 234.66 170.66S281.6 277.33 341.33 277.33S448 230.40 448 170.66S401.06 64 341.33 64M362.66 85.33H320V192H362.66zM362.66 213.33H320V256H362.66zM362.66 213.33" />
      </SvgIcon>
    );
  })
);

FolderInformation.displayName = 'FolderInformation';

export { FolderInformation };
export type { IconComponentProps } from '../types';
