import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChairSchool'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 810.667v-85.333h-213.333l-148.053-213.333h105.387v-85.333h-65.707l158.293-341.333h-93.867l-39.68 85.333h-369.493l-43.947-85.333h-96l176.213 341.333h-9.813c-19.2 0-35.413 12.8-40.96 29.867l-135.253 403.627 40.533 14.507c22.187 6.827 46.507-5.547 53.76-27.733l112.64-334.933h186.88l148.053 213.333h-152.32v85.333h426.667zM405.333 426.667l-88.747-170.667h285.44l-78.933 170.667h-117.76z"
        />
      </SvgIcon>
    );
  })
);

export const ChairSchool = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChairSchool'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 810.667v-85.333h-213.333l-148.053-213.333h105.387v-85.333h-65.707l158.293-341.333h-93.867l-39.68 85.333h-369.493l-43.947-85.333h-96l176.213 341.333h-9.813c-19.2 0-35.413 12.8-40.96 29.867l-135.253 403.627 40.533 14.507c22.187 6.827 46.507-5.547 53.76-27.733l112.64-334.933h186.88l148.053 213.333h-152.32v85.333h426.667zM405.333 426.667l-88.747-170.667h285.44l-78.933 170.667h-117.76z"
        />
      </SvgIcon>
    );
  })
);
