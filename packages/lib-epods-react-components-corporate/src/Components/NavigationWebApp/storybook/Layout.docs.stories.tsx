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
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [css] = useStyletron();

  return (
    <div className="vw-100 vh-100 d-flex flex-column m-n-s">
      <header className="border-bottom p-xxs">
        <Button
          theme="tertiary-phantom"
          onClick={() => setIsExpanded(!isExpanded)}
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

      <NavigationWebApp isExpanded={isExpanded} navigation={navigation} />
    </div>
  );
};
