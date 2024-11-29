import React from 'react';
import { useStyletron } from '../../../../../Themes';
import { NavigationItem } from '../../../../NavigationItem/index';

export const LanguageSelector = (args) => {
  const { languages, handleLanguageSelection, selectedLanguage } = args;
  const [css]: any = useStyletron();

  return (
    <div className={`d-flex flex-column ${css({ gap: 'var(--epods--space-inset-xs2)' })}`}>
      {languages.map((item, index) => (
        <NavigationItem
          isCard={false}
          key={item.label.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}
          isExpanded={true}
          icon={selectedLanguage.label === item.label ? 'check' : ' '}
          handleClick={() => handleLanguageSelection(item)}
          data-kb-key={index + 1}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};
