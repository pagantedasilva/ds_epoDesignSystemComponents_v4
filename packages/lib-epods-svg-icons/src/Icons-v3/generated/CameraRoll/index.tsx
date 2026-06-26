/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CameraRoll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CameraRollIcon" ref={ref} {...props}>
        <path d="M427.09 320V363.09H384V320zM427.09 128V171.09H384V128zM340.90 320V363.09H299.09V320zM340.90 128V171.09H299.09V128zM256 320V363.09H212.90V320zM256 128V171.09H212.90V128zM299.09 404.90H468.90V84.90H299.09C299.09 62.08 279.04 43.09 256 43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V404.90C43.09 427.94 61.86 448 84.90 448H107.09V468.90A21.33 21.33 0 0 0 128 491.09H212.90C225.06 491.09 235.09 481.06 235.09 468.90V448H256C279.04 448 299.09 427.94 299.09 404.90M299.09 404.90" />
      </SvgIcon>
    );
  })
);

CameraRoll.displayName = 'CameraRoll';

export { CameraRoll };
export type { IconComponentProps } from '../types';
