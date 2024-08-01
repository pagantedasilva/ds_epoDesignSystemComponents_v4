import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EmailNewsletterA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 996.693l-160.853-100.693h-137.813v-85.333l-86.613-55.040c-24.747-14.933-41.387-41.813-41.387-72.96v-426.667c0-47.36 38.4-85.333 85.333-85.333h682.667c47.36 0 85.333 37.973 85.333 85.333v426.667c0 31.147-16.64 58.027-41.387 72.96l-86.613 55.040v85.333h-137.813zM298.667 810.667h426.667v-208.213l-213.333-133.12-213.333 133.12zM341.333 768v-64h341.333v64zM213.333 709.12v-53.333l-42.667 26.88zM810.667 709.12l42.667-26.453-42.667-26.88zM341.333 661.333v-64h341.333v64z"
        />
      </SvgIcon>
    );
  })
);

export const EmailNewsletterA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EmailNewsletterA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 996.693l-160.853-100.693h-137.813v-85.333l-86.613-55.040c-24.747-14.933-41.387-41.813-41.387-72.96v-426.667c0-47.36 38.4-85.333 85.333-85.333h682.667c47.36 0 85.333 37.973 85.333 85.333v426.667c0 31.147-16.64 58.027-41.387 72.96l-86.613 55.040v85.333h-137.813zM298.667 810.667h426.667v-208.213l-213.333-133.12-213.333 133.12zM341.333 768v-64h341.333v64zM213.333 709.12v-53.333l-42.667 26.88zM810.667 709.12l42.667-26.453-42.667-26.88zM341.333 661.333v-64h341.333v64z"
        />
      </SvgIcon>
    );
  })
);
