/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FirstPage = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FirstPageIcon" ref={ref} {...props}>
        <path d="M128 384H171.09V128H128zM392.96 157.86L363.09 128L235.09 256L363.09 384L392.96 354.13L294.82 256zM392.96 157.86" />
      </SvgIcon>
    );
  })
);

FirstPage.displayName = 'FirstPage';

export { FirstPage };
export type { IconComponentProps } from '../types';
