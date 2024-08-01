import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ComponentsPatterns'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M331.823 272.96l178.752 178.752 178.756-178.752-178.756-178.756-178.752 178.756zM570.146 511.3l178.752 178.757 178.756-178.757-178.756-178.752-178.752 178.752zM93.479 511.3l178.754 178.757 178.753-178.757-178.753-178.752-178.754 178.752zM331.823 749.641l178.752 178.755 178.756-178.755-178.756-178.753-178.752 178.753z"
        />
      </SvgIcon>
    );
  })
);

export const ComponentsPatterns = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ComponentsPatterns'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M331.823 272.96l178.752 178.752 178.756-178.752-178.756-178.756-178.752 178.756zM570.146 511.3l178.752 178.757 178.756-178.757-178.756-178.752-178.752 178.752zM93.479 511.3l178.754 178.757 178.753-178.757-178.753-178.752-178.754 178.752zM331.823 749.641l178.752 178.755 178.756-178.755-178.756-178.753-178.752 178.753z"
        />
      </SvgIcon>
    );
  })
);
