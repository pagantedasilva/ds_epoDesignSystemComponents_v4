/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardTab = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardTabIcon" ref={ref} {...props}>
        <path d="M427.09 384H468.90V128H427.09zM247.04 354.13L276.90 384L404.90 256L276.90 128L247.04 157.86L323.84 235.09H21.12V276.90H324.05zM247.04 354.13" />
      </SvgIcon>
    );
  })
);

KeyboardTab.displayName = 'KeyboardTab';

export { KeyboardTab };
export type { IconComponentProps } from '../types';
