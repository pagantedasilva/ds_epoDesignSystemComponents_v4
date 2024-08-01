import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InvertColorsOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 806l-98-96-60 60 158 158 242-242c104-104 126-258 68-384l-310 308v196zM512 188v206l-204 204c-34-44-52-98-52-154 0-137.583 118.4-256 256-256zM882 134l14-16-54-54-116 116c-62-50-138-76-214-76-88 0-176 34-242 100-124 126-132 322-24 456l-118 118 54 54c232.99-232.99 464.706-467.32 700-698z"
        />
      </SvgIcon>
    );
  })
);

export const InvertColorsOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InvertColorsOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 806l-98-96-60 60 158 158 242-242c104-104 126-258 68-384l-310 308v196zM512 188v206l-204 204c-34-44-52-98-52-154 0-137.583 118.4-256 256-256zM882 134l14-16-54-54-116 116c-62-50-138-76-214-76-88 0-176 34-242 100-124 126-132 322-24 456l-118 118 54 54c232.99-232.99 464.706-467.32 700-698z"
        />
      </SvgIcon>
    );
  })
);
