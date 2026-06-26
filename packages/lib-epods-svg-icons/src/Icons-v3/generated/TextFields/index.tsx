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
        <path d="M459.09 320V256H395.09V107.09H331.09V256H267.09V320zM52.90 427.09H331.09V363.09H224V107.09H160V363.09H52.90zM52.90 427.09" />
      </SvgIcon>
    );
  })
);

TextFields.displayName = 'TextFields';

export { TextFields };
export type { IconComponentProps } from '../types';
