/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TextSnippet = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextSnippetIcon" ref={ref} {...props}>
        <path d="M435.41 332.58L332.37 435.62A42.66 42.66 0 0 1 302.50 448H106.66A42.66 42.66 0 0 1 63.99 405.33V106.66C63.99 83.2 83.19 64 106.66 64H405.33A42.66 42.66 0 0 1 447.99 106.66V302.29A42.66 42.66 0 0 1 435.41 332.58M149.33 362.66H298.66V320H149.33zM362.66 149.33H149.33V192H362.66zM362.66 234.66H149.33V277.33H362.66zM362.66 234.66" />
      </SvgIcon>
    );
  })
);

TextSnippet.displayName = 'TextSnippet';

export { TextSnippet };
export type { IconComponentProps } from '../types';
