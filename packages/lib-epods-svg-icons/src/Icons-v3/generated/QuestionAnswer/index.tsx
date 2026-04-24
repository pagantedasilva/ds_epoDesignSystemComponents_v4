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
        <path d="M363.09 255.99A21.33 21.33 0 0 0 340.90 235.08H128L43.09 148.89V447.99C43.09 459.93 52.05 468.89 64 468.89H340.90A21.33 21.33 0 0 0 363.09 447.99zM448 383.99C459.94 383.99 468.90 375.03 468.90 363.08V43.08L384 127.99H148.90A20.48 20.48 0 0 0 128 148.89V191.99H404.90V383.99zM448 383.99" />
      </SvgIcon>
    );
  })
);

QuestionAnswer.displayName = 'QuestionAnswer';

export { QuestionAnswer };
export type { IconComponentProps } from '../types';
