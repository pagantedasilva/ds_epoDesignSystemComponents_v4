/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CodeBlock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CodeBlockIcon" ref={ref} {...props}>
        <path d="M204.8 179.20L234.66 209.49L188.16 256L234.66 302.50L204.8 332.8L128 256zM307.2 179.20L384 256L307.2 332.8L277.33 302.50L323.84 256L277.33 209.49zM106.66 64Q89.17 64 76.58 76.58Q63.78 89.17 64 106.66V405.33Q64 422.82 76.58 435.41Q88.96 448.21 106.66 448H405.33Q423.04 448 435.41 435.41Q448.21 423.04 448 405.33V106.66Q448 88.96 435.41 76.58Q422.82 63.78 405.33 64zM106.66 106.66H405.33V405.33H106.66zM106.66 106.66" />
      </SvgIcon>
    );
  })
);

CodeBlock.displayName = 'CodeBlock';

export { CodeBlock };
export type { IconComponentProps } from '../types';
