/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TextFields = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TextFieldsIcon" ref={ref} {...props}>
        <path d="M459.09 308.90V244.90H395.09V96H331.09V244.90H267.09V308.90zM52.90 416H331.09V352H224V96H160V352H52.90zM52.90 416" />
      </SvgIcon>
    );
  })
);

TextFields.displayName = 'TextFields';

export { TextFields };
export type { IconComponentProps } from '../types';
