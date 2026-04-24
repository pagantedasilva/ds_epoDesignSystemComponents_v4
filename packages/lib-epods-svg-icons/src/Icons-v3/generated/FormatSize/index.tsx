/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatSize = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatSizeIcon" ref={ref} {...props}>
        <path d="M53.54 244.90V308.90H245.54V244.90H181.54V96H117.54V244.90zM181.54 416H458.45V352H352.64V96H288.64V352H181.54zM181.54 416" />
      </SvgIcon>
    );
  })
);

FormatSize.displayName = 'FormatSize';

export { FormatSize };
export type { IconComponentProps } from '../types';
