/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CheckBox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CheckBoxIcon" ref={ref} {...props}>
        <path d="M212.90 148.90L404.90 340.90L375.04 372.05L212.90 209.92L136.96 286.08L107.09 256zM404.90 448C429.01 448 448 427.94 448 404.90V107.09C448 84.05 428.8 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448zM404.90 448" />
      </SvgIcon>
    );
  })
);

CheckBox.displayName = 'CheckBox';

export { CheckBox };
export type { IconComponentProps } from '../types';
