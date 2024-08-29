import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlanningToolLogo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298.667 541.824h64v-64h-64zM298.667 375.509h64v-64h-64zM477.867 541.824h64v-64h-64zM477.867 375.509h64v-64h-64zM661.333 541.824h64v-64h-64zM661.333 375.509h64v-64h-64zM384 938.667v-85.333h256v85.333h85.333v-85.333h128c23.564 0 42.667-19.103 42.667-42.667v-640c0-23.564-19.103-42.667-42.667-42.667h-682.667c-23.564 0-42.667 19.103-42.667 42.667v640c0 23.564 19.103 42.667 42.667 42.667h128v85.333h85.333zM213.333 640v-426.667h597.333v426.667h-597.333z"
        />
      </SvgIcon>
    );
  })
);

export const PlanningToolLogo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlanningToolLogo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298.667 541.824h64v-64h-64zM298.667 375.509h64v-64h-64zM477.867 541.824h64v-64h-64zM477.867 375.509h64v-64h-64zM661.333 541.824h64v-64h-64zM661.333 375.509h64v-64h-64zM384 938.667v-85.333h256v85.333h85.333v-85.333h128c23.564 0 42.667-19.103 42.667-42.667v-640c0-23.564-19.103-42.667-42.667-42.667h-682.667c-23.564 0-42.667 19.103-42.667 42.667v640c0 23.564 19.103 42.667 42.667 42.667h128v85.333h85.333zM213.333 640v-426.667h597.333v426.667h-597.333z"
        />
      </SvgIcon>
    );
  })
);
