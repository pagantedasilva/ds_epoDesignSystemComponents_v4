import React from 'react';
import { StyleObject, useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  theme?: 'primary' | 'secondary';
  overlay?: boolean;
  isExpanded?: boolean;
  navigation?: NavigationItemType[];
} & React.ComponentPropsWithRef<'div'>;

const navigationPanelRootStyles = (theme, overlay, isExpanded) => {
  return {
    position: overlay ? 'absolute' : 'relative',
    backgroundColor: theme == 'secondary' ? 'var(--epods--color-corporate-cool-grey-29)' : '#333a44',
    padding: 'var(--epods--space-inset-xs)',
    height: '100%',
    width: isExpanded ? '400px' : '64px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const { className, theme, overlay, isExpanded, navigation = [], ...rest } = props;
  const [css] = useStyletron();
  const [openSubmenu, setOpenSubmenu] = React.useState(navigation);
  const [openLevel, setOpenLevel] = React.useState(0);

  const handleItemClick = (item, level) => {
    
    console.log('Este item...');
    if ('submenu' in item) {
      console.log('lleva a un SUBMENU');
      setOpenSubmenu(item.submenu);
      setOpenLevel(prevLevel => prevLevel + 1);
      console.log('del nivel', openLevel);
      console.log(openSubmenu);
    } else {
      console.log('lleva a una simple sección');
      setOpenLevel(0);
      console.log('seccion clicada', item);
    }
  };

  const handleBackClick = () => {
    console.log('click');
    setOpenLevel(0);
    setOpenSubmenu(navigation);
  };

  return (
    <div className="flex-grow-1 d-flex">
      <aside className="d-flex position-relative">
        <div className={css(navigationPanelRootStyles('primary', overlay, isExpanded))} {...rest}>
          <PrimaryPanel
            isExpanded={isExpanded}
            navigationTree={navigation}
            handleItemClick={handleItemClick}
          ></PrimaryPanel>
        </div>
      </aside>
      {openLevel !== 0 && (
        <main className="flex-grow-1">
          <div className={css(navigationPanelRootStyles('secondary', overlay, true))} {...rest}>
            <SecondaryPanel submenu={openSubmenu} handleItemClick={handleItemClick} handleBackClick={handleBackClick} level={openLevel}></SecondaryPanel>
          </div>
        </main>
      )}
    </div>
  );
};

export const PrimaryPanel = (args) => {
  const { isExpanded, icon, badge, hasChevron, isActive, children, navigationTree, handleItemClick, level } = args;
  const [selectedItem, setSelectedItem] = React.useState('');

  const [css]: any = useStyletron();

  return (
    <>
      {navigationTree.map((item, index) => {
        return (
          <NavigationItem
            isExpanded={isExpanded}
            icon={item.icon}
            badge={item.badge}
            hasChevron={'submenu' in item}
            isActive={false}
            theme="primary"
            handleClick={handleItemClick}
            item={item}
            level={0}
          >
            {item.label}
          </NavigationItem>
        );
      })}
    </>
  );
};

export const SecondaryPanel = (args) => {
  const { submenu, handleItemClick, handleBackClick, level } = args;
  const [css]: any = useStyletron();

  return (
    <>
      <NavigationItem icon="arrow_back" isExpanded theme="secondary" handleClick={handleBackClick}>
        Back
      </NavigationItem>
      {submenu.map((item, index) => {
        return (
          <NavigationItem
            isExpanded={true}
            icon={item.icon}
            badge={item.badge}
            hasChevron={'submenu' in item}
            // isActive={isActive}
            handleClick={handleItemClick}
            level={level}
          >
            {item.label}
          </NavigationItem>
        );
      })}
    </>
  );
};
