/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArchiveLock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArchiveLockIcon" ref={ref} {...props}>
        <path d="M448 362.66H64V448H448zM202.66 277.33H309.33C315.30 277.33 320 272.64 320 266.66V254.72A104.53 104.53 0 0 0 426.66 296.32V341.33H85.33V64H277.97Q277.12 67.2 277.33 70.4V145.06C277.33 165.54 288 184.74 302.93 197.54V202.66C302.93 213.33 305.49 224.64 309.33 234.66H192V266.66C192 272.64 196.69 277.33 202.66 277.33M490.66 142.93V68.26C490.66 55.46 477.86 42.66 462.93 42.66H345.6C332.8 42.66 320 55.46 320 70.4V145.06C320 157.86 332.8 170.66 345.6 170.66V202.66C345.6 232.53 375.46 256 405.33 256S465.06 232.53 465.06 202.66V170.66C477.86 170.66 490.66 157.86 490.66 142.93M437.33 202.66C437.33 219.73 422.4 230.40 405.33 230.40S373.33 219.73 373.33 202.66V170.66H437.33zM437.33 202.66" />
      </SvgIcon>
    );
  })
);

ArchiveLock.displayName = 'ArchiveLock';

export { ArchiveLock };
export type { IconComponentProps } from '../types';
