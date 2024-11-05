import React from 'react';
import { NavigationWebApp } from '../index';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { useStyletron } from '../../../Themes';

import { navigation } from './data';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
};

export const Layout = () => {
  /* 
  BY DEFAULT... THE PRIMARY MENU WILL COLLAPSE 'AUTOMATICALLY' WHEN USER SELECTS AN ITEM...
  UNLESS THE USER CLICKS ON THE BURGUER MENU. BECAUSE AFTER THAT, IT WON'T BE AUTOMATIC ANY MORE
  */
  const [isExpanded, setIsExpanded] = React.useState(true);
  const [isAutomatic, setIsAutomatic] = React.useState(true);
  const [css] = useStyletron();

  const handleExpander = () => {
    setIsExpanded(!isExpanded);
    setIsAutomatic(false);
  };

  const contract = () => {
    if (isAutomatic) {
      setIsExpanded(false);
    }
  };

  return (
    <div className="vw-100 vh-100 d-flex flex-column m-n-s">
      <header className="border-bottom p-xxs">
        <Button
          aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={isExpanded}
          theme="tertiary-phantom"
          onClick={() => handleExpander()}
          className={css({
            marginTop: '12px',
            marginBottom: '12px',
            marginLeft: '8px',
            paddingTop: '8px',
            paddingRight: '8px',
            paddingBottom: '8px',
            paddingLeft: '8px',
          })}
        >
          <MIcon
            icon={isExpanded ? 'menu_close' : 'menu_open'}
            size="var(--epods--icon-small)"
            color="--epods--color-corporate-neutral-white"
          />
        </Button>
      </header>

      <NavigationWebApp isExpanded={isExpanded} navigation={navigation} contract={contract} />
    </div>
  );
};
