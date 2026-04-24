/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PlusOne = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PlusOneIcon" ref={ref} {...props}>
        <path d="M320 371.41L416 394.45V117.54H374.18V343.68L320 332.58zM224 330.45V245.54H310.18V202.45H224V117.54H182.18V202.45H96V245.54H182.18V330.45zM224 330.45" />
      </SvgIcon>
    );
  })
);

PlusOne.displayName = 'PlusOne';

export { PlusOne };
export type { IconComponentProps } from '../types';
