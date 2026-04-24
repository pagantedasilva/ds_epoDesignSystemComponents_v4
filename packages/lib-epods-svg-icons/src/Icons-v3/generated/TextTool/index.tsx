/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TextTool = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextToolIcon" ref={ref} {...props}>
        <path d="M106.66 405.33V362.66H64V405.33C64 428.8 83.2 448 106.66 448H149.33V405.33zM234.66 448H192V405.33H234.66zM106.66 234.66H64V192H106.66zM320 106.66H277.33V64H320zM192 106.66H234.66V64H192zM64 320H106.66V277.33H64zM362.66 405.33H405.33V362.66H448V405.33A42.66 42.66 0 0 1 405.33 448H362.66zM405.33 149.33V106.66H362.66V64H405.33A42.66 42.66 0 0 1 448 106.66V149.33zM106.66 106.66H149.33V64H106.66A42.66 42.66 0 0 0 64 106.66V149.33H106.66zM448 234.66H405.33V192H448zM405.33 320H448V277.33H405.33zM320 448H277.33V405.33H320zM170.66 362.66H341.33V320H277.33V149.33H232.10V320H170.66zM170.66 362.66" />
      </SvgIcon>
    );
  })
);

TextTool.displayName = 'TextTool';

export { TextTool };
export type { IconComponentProps } from '../types';
