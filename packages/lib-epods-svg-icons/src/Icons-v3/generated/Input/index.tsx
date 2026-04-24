/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Input = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InputIcon" ref={ref} {...props}>
        <path d="M235.09 171.09V235.09H20.90V276.90H235.09V340.90L320 256zM448 448C471.04 448 491.09 428.8 491.09 404.90V106.02C491.09 82.98 471.04 64 448 64H64C40.96 64 20.90 83.2 20.90 106.02V192H64V106.02H448V405.97H64V320H20.90V404.90C20.90 427.94 40.96 448 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

Input.displayName = 'Input';

export { Input };
export type { IconComponentProps } from '../types';
