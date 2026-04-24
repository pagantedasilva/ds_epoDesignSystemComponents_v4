/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ScreenRotation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ScreenRotationIcon" ref={ref} {...props}>
        <path d="M160 53.97L189.01 81.92L270.08 0.85L256 0A256.85 256.85 0 0 0 1.06 235.09H33.06A224 224 0 0 1 160 53.97M315.94 59.94L452.05 196.05L196.05 452.05L59.73 315.73zM217.81 475.09L475.09 218.02C487.89 206.08 487.89 186.02 475.09 173.01L338.98 36.90C327.04 24.10 306.98 24.10 294.18 36.90L36.69 293.97C23.89 305.92 23.89 325.97 36.69 338.98L172.8 475.09C184.74 487.89 204.8 487.89 217.6 475.09M351.78 458.02L322.77 430.08L241.70 511.14L256 512C389.97 512 500.05 407.89 510.93 276.90H478.93A224 224 0 0 1 352 458.02M352 458.02" />
      </SvgIcon>
    );
  })
);

ScreenRotation.displayName = 'ScreenRotation';

export { ScreenRotation };
export type { IconComponentProps } from '../types';
