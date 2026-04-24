/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddLocation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddLocationIcon" ref={ref} {...props}>
        <path d="M340.90 299.09V340.90H276.90V404.90H235.09V340.90H171.09V299.09H235.09V235.09H276.90V299.09zM256 468.90A149.33 149.33 0 0 0 404.90 320C404.90 208 256 43.09 256 43.09S107.09 208 107.09 320A149.33 149.33 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

AddLocation.displayName = 'AddLocation';

export { AddLocation };
export type { IconComponentProps } from '../types';
