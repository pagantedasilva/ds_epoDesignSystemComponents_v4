/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountQuestion = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountQuestionIcon" ref={ref} {...props}>
        <path d="M277.33 341.33A85.33 85.33 0 1 0 106.66 341.33A85.33 85.33 0 0 0 277.33 341.33M362.66 128V85.33H21.33V128C21.33 175.14 97.70 213.33 192 213.33S362.66 175.14 362.66 128M437.33 202.66V170.66H405.33V202.66zM394.66 309.33H362.66V320A64 64 0 1 0 490.66 320C490.66 299.30 480 279.89 463.14 268.58L456.74 264.32C444.58 256 437.33 242.98 437.33 228.05V224.00H405.33V228.26C405.33 253.86 418.13 277.33 439.25 291.20L445.44 295.25C453.76 300.80 458.66 310.18 458.66 320.00A32 32 0 0 1 394.66 320.00zM394.66 309.33" />
      </SvgIcon>
    );
  })
);

AccountQuestion.displayName = 'AccountQuestion';

export { AccountQuestion };
export type { IconComponentProps } from '../types';
