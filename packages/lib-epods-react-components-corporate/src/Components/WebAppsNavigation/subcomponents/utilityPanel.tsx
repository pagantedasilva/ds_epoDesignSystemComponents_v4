import React from 'react';
import { useStyletron } from '../../../Themes';
import { NavigationItem } from '../../NavigationItem/index';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';

export const UtilityPanel = (args) => {
  const { content, handleItemClick, handleBackClick, showBackButton } = args;
  const [css]: any = useStyletron();

  const navigableItems = showBackButton ? ['back', ...content] : content;

  const { handleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({
    xaxisarrows: false,
    onEnter: (index) => {
      const actualIndex = showBackButton ? index - 1 : index;
      if (index === 0 && showBackButton) {
        handleBackClick();
      } else {
        handleItemClick(content[actualIndex]);
      }
    },
  });

  React.useEffect(() => {
    if (navigableItems.length > 0) {
      focusFirst();
    }
  }, [navigableItems]);

  return (
    <div className={`d-flex flex-column ${css({ gap: 'var(--epods--space-inset-xs2)' })}`} ref={parentRef}>
      <NavigationItem
        isCard={false}
        icon="arrow_back"
        isExpanded
        theme="secondary"
        handleClick={handleBackClick}
        onKeyDown={(e) => {
          handleKeyDown(e, 0, navigableItems.length);
        }}
        data-kb-key={0}
      >
        Back
      </NavigationItem>

      {content?.utilityContent?.()}
    </div>
  );
};
