/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const QuestionAnswer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="QuestionAnswerIcon" ref={ref} {...props}>
        <path d="M363.09 256A21.33 21.33 0 0 0 340.90 235.09H128L43.09 148.90V448C43.09 459.94 52.05 468.90 64 468.90H340.90A21.33 21.33 0 0 0 363.09 448zM448 384C459.94 384 468.90 375.04 468.90 363.09V43.09L384 128H148.90A20.48 20.48 0 0 0 128 148.90V192H404.90V384zM448 384" />
      </SvgIcon>
    );
  })
);

QuestionAnswer.displayName = 'QuestionAnswer';

export { QuestionAnswer };
export type { IconComponentProps } from '../types';
