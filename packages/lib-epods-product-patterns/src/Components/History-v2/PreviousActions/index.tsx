import React, { ReactElement } from 'react';
import { styled, StyletronComponent } from 'styletron-react';
import { CustomActionComponents } from '../types';
import StatusItem from './Components/StatusItem';

const PreviousAction = ({
  action,
  taskKey,
  grid,
  dissenting,
  actionStatusDetails,
  customActionComponents,
  actionData,
}: {
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  dissenting?: boolean | null;
  grid?: boolean;
  actionStatusDetails: any;
  actionData: any;
  customActionComponents: CustomActionComponents | undefined;
}) => {
  const actionStatus = action && customActionComponents && customActionComponents[action] ? action : 'DEFAULT';

  let customActions: CustomActionComponents = {};
  if (customActionComponents && actionData) {
    Object.entries(customActionComponents).forEach(([key, value]) => {
      if (!React.isValidElement(value)) {
        return;
      }

      const customAction = React.cloneElement(value as ReactElement, { ...actionData });
      customActions[key] = customAction;
    });
  }

  return action ? (
    <PreviousActionWrapper>
      {
        (
          {
            ...customActions,
            DEFAULT: (
              <StatusItem
                dissenting={dissenting}
                action={action}
                taskKey={taskKey}
                actionStatusDetails={actionStatusDetails}
              />
            ),
          } as any
        )[actionStatus] // TODO: Review typing
      }
    </PreviousActionWrapper>
  ) : null;
};

export const PreviousActionWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
});

export default PreviousAction;
