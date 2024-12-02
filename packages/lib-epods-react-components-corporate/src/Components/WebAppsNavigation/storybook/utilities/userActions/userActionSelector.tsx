import React from 'react';
import { useStyletron } from '../../../../../Themes';
import { NavigationItem } from '../../../../NavigationItem/index';

export const UserActionSelector = (args) => {
  const { userActions, handleUserActionSelection } = args;
  const [css]: any = useStyletron();

  return (
    <div className={`d-flex flex-column ${css({ gap: 'var(--epods--space-inset-xs2)' })}`}>
      {userActions.map((item, index) => (
        <NavigationItem
          isCard={false}
          key={item.label.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}
          isExpanded={true}
          icon={item.icon}
          handleClick={() => handleUserActionSelection(item)}
          data-kb-key={index + 1}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};
