/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Spellcheck = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SpellcheckIcon" ref={ref} {...props}>
        <path d="M445.22 280.96L475.52 251.09L272.42 48L164.48 156.80L194.34 187.09L272.42 108.16zM121.38 292.90H209.49L165.33 411.09zM250.45 187.09L225.49 251.09H105.38L81.49 187.09H36.48L145.28 464H185.38L294.40 187.09zM250.45 187.09" />
      </SvgIcon>
    );
  })
);

Spellcheck.displayName = 'Spellcheck';

export { Spellcheck };
export type { IconComponentProps } from '../types';
