import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const DirectionsBike = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsBike'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M810 150c82 0 150 66 150 148s-68 150-150 150-148-68-148-150 66-148 148-148zM810 512c120 0 214-94 214-214s-94-212-214-212-212 92-212 212 92 214 212 214zM460 576l94-98v-264h-84v212l-138 120c-18 12-24 34-24 60 0 22 6 42 24 60l120 120c12 18 34 24 60 24s46-6 68-24l82-82c38-38 88-64 152-64v-86c-90 0-160 34-216 90l-34 34zM214 150c82 0 148 66 148 148s-66 150-148 150-150-68-150-150 68-148 150-148zM214 512c120 0 212-94 212-214s-92-212-212-212-214 92-214 212 94 214 214 214zM662 790c-46 0-86 38-86 84s40 86 86 86 84-40 84-86-38-84-84-84z" />
      </SvgIcon>
    );
  })
);
