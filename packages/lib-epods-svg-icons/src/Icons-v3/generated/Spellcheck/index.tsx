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
        <path d="M460.8 264.96L491.09 235.09L288.00 32L180.05 140.80L209.92 171.09L288.00 92.16zM136.96 276.90H225.06L180.90 395.09zM266.02 171.09L241.06 235.09H120.96L97.06 171.09H52.05L160.85 448H200.96L309.97 171.09zM266.02 171.09" />
      </SvgIcon>
    );
  })
);

Spellcheck.displayName = 'Spellcheck';

export { Spellcheck };
export type { IconComponentProps } from '../types';
