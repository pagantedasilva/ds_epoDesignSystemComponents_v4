/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CertificateOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CertificateOutlineIcon" ref={ref} {...props}>
        <path d="M277.33 64L320 85.33L362.66 64V213.33H277.33zM362.66 320V362.66L320 341.33L277.33 362.66V320L234.66 298.66L277.33 277.33V234.66L320 256L362.66 234.66V277.33L405.33 298.66zM426.66 448H85.33A42.66 42.66 0 0 1 42.66 405.33V192C42.66 168.53 61.86 149.33 85.33 149.33H234.66V192H85.33V405.33H426.66V192H405.33V149.33H426.66A42.66 42.66 0 0 1 469.33 192V405.33A42.66 42.66 0 0 1 426.66 448M234.66 341.33H106.66V384H234.66zM192 277.33H106.66V320H192zM234.66 213.33H106.66V256H234.66zM234.66 213.33" />
      </SvgIcon>
    );
  })
);

CertificateOutline.displayName = 'CertificateOutline';

export { CertificateOutline };
export type { IconComponentProps } from '../types';
