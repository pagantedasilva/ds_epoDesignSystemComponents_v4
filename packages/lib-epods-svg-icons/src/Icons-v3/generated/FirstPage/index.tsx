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
        <path d="M123.52 384H166.61V128H123.52zM388.48 157.86L358.61 128L230.61 256L358.61 384L388.48 354.13L290.34 256zM388.48 157.86" />
      </SvgIcon>
    );
  })
);

FirstPage.displayName = 'FirstPage';

export { FirstPage };
export type { IconComponentProps } from '../types';
