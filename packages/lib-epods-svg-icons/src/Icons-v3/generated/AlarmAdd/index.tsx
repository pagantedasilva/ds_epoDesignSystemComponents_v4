/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AlarmAdd = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AlarmAddIcon" ref={ref} {...props}>
        <path d="M276.90 320V256H340.90V212.90H276.90V148.90H235.09V212.90H171.09V256H235.09V320zM256 84.90C339.2 84.90 404.90 151.89 404.90 235.09S339.2 384 256 384S107.09 317.86 107.09 235.09C107.09 151.89 173.01 84.90 256 84.90M256 427.09A192 192 0 1 0 256 43.09A192 192 0 0 0 256 427.09M468.90 389.97L442.02 356.90L343.89 440.10L370.98 472.10zM168.10 439.89L69.97 357.97L43.09 389.97L140.8 471.89zM168.10 439.89" />
      </SvgIcon>
    );
  })
);

AlarmAdd.displayName = 'AlarmAdd';

export { AlarmAdd };
export type { IconComponentProps } from '../types';
