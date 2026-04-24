/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Power = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PowerIcon" ref={ref} {...props}>
        <path d="M341.97 363.09C363.09 363.09 384 340.90 384 320V203.09L308.90 128V64H203.09V128L128 203.09V320C128 340.90 148.90 363.09 170.02 363.09H171.09V448H212.90V363.09H299.09V448H340.90zM341.97 363.09" />
      </SvgIcon>
    );
  })
);

Power.displayName = 'Power';

export { Power };
export type { IconComponentProps } from '../types';
