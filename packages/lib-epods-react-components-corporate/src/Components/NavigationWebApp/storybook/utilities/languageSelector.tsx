import React, { useRef } from 'react';
import { useStyletron } from '../../../../Themes';
import { NavigationItem } from '../../../NavigationItem/index';
import ReactFocusLock from 'react-focus-lock';
import { useSimpleFocusManager } from '../../../../../../lib-epods-react-components/src/Lib/SimpleFocusManager';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';
import { backButtonStyle, navigationSecondaryPanelStyles, navTopUtilitiesStyles, openCloseSecondaryPanel, utilitiesContentWrappingStyles } from '../../styles';

export const LanguageSelector = (args) => {
  const {
    languages,
    handleLanguageSelection,
    selectedLanguage,
    // handleBackClick, 
    // showBackButton, 
    // previousActiveItem
  } = args;

  const navigableItems = ['back', ...languages];

  const { handleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({
    // const { handleKeyDown: baseHandleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({ 
    xaxisarrows: false,
    onEnter: (index) => {
      const actualIndex = index - 1;
      if (index === 0) {
        // handleBackClick();
      } else {
        // handleItemClick(languages[actualIndex]);
      }
    }
  });

  React.useEffect(() => {
    if (navigableItems.length > 0) {
      focusFirst()
    }
  }, [])

  const [css]: any = useStyletron();
  return (


      <div
        ref={parentRef}
        className={css(backButtonStyle())}>
        <NavigationItem
        isCard={false}
          icon="arrow_back"
          isExpanded
          theme="secondary"
          // handleClick={handleBackClick}
          // onKeyDown={(e) => {
          //   handleKeyDown(e, 0, navigableItems.length);
          // }}
          data-kb-key={0}
        >
          Back
        </NavigationItem>
        {languages.map((item, index) => (
          <NavigationItem
          isCard={false}
            key={index}
            isExpanded={true}
            icon={selectedLanguage.label === item.label ? 'check' : ' '}
            handleClick={() => handleLanguageSelection(item)}
            onKeyDown={(e) => {
              handleKeyDown(e, index + 1);
            }}
            data-kb-key={index + 1}
            item={item}
          >
            {item.label}
          </NavigationItem>
        ))}
      </div>


  );
};