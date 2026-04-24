/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const IndeterminateCheckBox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="IndeterminateCheckBoxIcon" ref={ref} {...props}>
        <path d="M363.09 235.09V276.90H148.90V235.09zM404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.94 43.94 0 0 0 64 107.09V404.90C64 427.94 84.05 448 107.09 448zM404.90 448" />
      </SvgIcon>
    );
  })
);

IndeterminateCheckBox.displayName = 'IndeterminateCheckBox';

export { IndeterminateCheckBox };
export type { IconComponentProps } from '../types';
