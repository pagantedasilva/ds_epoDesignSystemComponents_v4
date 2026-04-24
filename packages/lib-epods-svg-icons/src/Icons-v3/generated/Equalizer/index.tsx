/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Equalizer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EqualizerIcon" ref={ref} {...props}>
        <path d="M340.90 320H427.09V84.90H340.90zM84.90 84.90V256H171.09V84.90zM212.90 84.90V427.09H299.09V84.90zM212.90 84.90" />
      </SvgIcon>
    );
  })
);

Equalizer.displayName = 'Equalizer';

export { Equalizer };
export type { IconComponentProps } from '../types';
