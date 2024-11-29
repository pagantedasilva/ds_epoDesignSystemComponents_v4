import React from 'react';
import { useStyletron } from '../../../../../Themes';
import { NavigationItem } from '../../../../NavigationItem/index';

export const AppSelector = (args) => {
  const { apps, handleAppSelection } = args;
  const [css]: any = useStyletron();

  return (
    <div className={css({ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' })}>
      {apps.map((item, index) => (
        <NavigationItem
          isCard={true}
          key={item.label.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}
          isExpanded={true}
          icon={item.icon}
          handleClick={() => handleAppSelection(item)}
          data-kb-key={index + 1}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};
