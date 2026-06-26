/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwitchCamera = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwitchCameraIcon" ref={ref} {...props}>
        <path d="M320 180.90L395.09 256L320 331.09V276.90H192V331.09L116.90 256L192 180.90V235.09H320zM427.09 427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H153.17L192 468.90H320L359.04 427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

SwitchCamera.displayName = 'SwitchCamera';

export { SwitchCamera };
export type { IconComponentProps } from '../types';
