/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ConfirmationNumber = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ConfirmationNumberIcon" ref={ref} {...props}>
        <path d="M276.90 331.09V372.90H235.09V331.09zM276.90 235.09V276.90H235.09V235.09zM276.90 139.09V180.90H235.09V139.09zM468.90 299.09A43.09 43.09 0 0 1 468.90 213.12V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V212.90C66.98 212.90 84.90 232.96 84.90 256S66.13 299.09 43.09 299.09V384A42.66 42.66 0 0 0 84.90 427.09H427.09A42.66 42.66 0 0 0 468.90 384zM468.90 299.09" />
      </SvgIcon>
    );
  })
);

ConfirmationNumber.displayName = 'ConfirmationNumber';

export { ConfirmationNumber };
export type { IconComponentProps } from '../types';
