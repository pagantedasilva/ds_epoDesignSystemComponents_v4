import React from 'react';
import { NavigationWebApp } from '../index';
import { Button } from '@epo/epods-react-components/lib/Components/Button';

import { navigation } from './data';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
};

export const Layout = () => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className="vw-100 vh-100 d-flex flex-column m-n-s">
      <header className="border-bottom p-xxs">
        <Button theme="toggle" size="compact" onClick={() => setIsExpanded(!isExpanded)}>
          Hambuger
        </Button>
      </header>

      <NavigationWebApp isExpanded={isExpanded} navigation={navigation} />
    </div>
  );
};
