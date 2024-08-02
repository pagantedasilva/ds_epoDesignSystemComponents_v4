import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BeachAccess'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M744 648c-133.701 133.701-319.17 177.803-486.874 122.374 127.568 14.55 291.962-51.462 424.874-184.374l-244-244c-132.912 132.912-198.924 297.306-184.374 424.874-55.43-167.705-11.327-353.174 122.374-486.874l-122-122c-167.908 167.908-168 441.7-0.275 609.724 0.259 2.212 0.333 2.291 2.551 2.551 168.024 167.725 441.816 167.633 609.724-0.275zM560 402l62 62 274-276-62-60z"
        />
      </SvgIcon>
    );
  })
);

export const BeachAccess = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BeachAccess'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M744 648c-133.701 133.701-319.17 177.803-486.874 122.374 127.568 14.55 291.962-51.462 424.874-184.374l-244-244c-132.912 132.912-198.924 297.306-184.374 424.874-55.43-167.705-11.327-353.174 122.374-486.874l-122-122c-167.908 167.908-168 441.7-0.275 609.724 0.259 2.212 0.333 2.291 2.551 2.551 168.024 167.725 441.816 167.633 609.724-0.275zM560 402l62 62 274-276-62-60z"
        />
      </SvgIcon>
    );
  })
);
