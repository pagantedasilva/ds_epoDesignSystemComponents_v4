
import React from 'react';
import { NavigationItem } from '../index';
import { NavigationItemProps } from '../types';
import { argTypes } from './config/argTypes';
import { useStyletron } from '../../../Themes';
import { NavigationPanel }from '../../NavigationPanel'
import { Button } from '@epo/epods-react-components/lib/Components/Button';

export default {
  title: 'Navigation/NavigationItem',
  component: NavigationItem,
  argTypes: argTypes,
};

export const Layout = ({ ...args }: NavigationItemProps) => {
  const { isExpanded, icon, badge, hasChevron, isActive, children } = args;
  const [expanded, setExpanded] = React.useState(false)
  const [secondary, setSecondary] = React.useState(false)

  const [css]: any = useStyletron();

  return (
    <div className="vw-100 vh-100 d-flex flex-column m-n-s">
        <header className="border-bottom p-xxs">
            <Button theme="toggle" size="compact" onClick={() => setExpanded(!expanded)}>Hambuger</Button>
            <Button theme="toggle" size="compact" onClick={() => setSecondary(!secondary)}>Show Secondary</Button>

        </header>
        <div className="flex-grow-1 d-flex">
        <aside className="d-flex position-relative">
            
        <Primary isExpanded={expanded}/>
        <div className="position-relative">
        {secondary && <Secondary overlay/>}
        </div>
        </aside>
        <main className="glex-grow-1">Main content</main>
        </div>
    </div>

  );
};


export const Primary = (args) => {
    const { isExpanded, icon, badge, hasChevron, isActive, children } = args;
  
    const [css]: any = useStyletron();
  
    return (
      // <div className={css({ backgroundColor: 'var(--epods--color-corporate-cool-grey-15)' })}>
      <NavigationPanel expanded={isExpanded}>
      <NavigationItem
        isExpanded={isExpanded}
        icon={icon}
        badge={badge}
        hasChevron={hasChevron}
        isActive={isActive}
      >
        {children}
      </NavigationItem>
        <NavigationItem
          isExpanded={isExpanded}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={isActive}
        >
          {children}
        </NavigationItem>
        <NavigationItem
          isExpanded={isExpanded}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={isActive}
        >
          {children}
        </NavigationItem>
      </NavigationPanel>
    );
  };

  
export const Secondary = (args) => {
    const { isExpanded, icon ="edit_mode", badge = "5", hasChevron, isActive, overlay, children = "label" } = args;
  
    const [css]: any = useStyletron();
  
    return (
      <NavigationPanel expanded={true} theme="secondary" overlay={overlay}>
      <NavigationItem isExpanded={true} icon="arrow_back" isActive={isActive} theme="secondary">
        Back
      </NavigationItem>
      <NavigationItem
        isExpanded={true}
        icon={icon}
        badge={badge}
        hasChevron={hasChevron}
        isActive={isActive}
      >
        {children}
      </NavigationItem>
        <NavigationItem
          isExpanded={true}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={isActive}
        >
          {children}
        </NavigationItem>
        <NavigationItem
          isExpanded={true}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={isActive}
        >
          {children}
        </NavigationItem>
      </NavigationPanel>
    );
  };
  