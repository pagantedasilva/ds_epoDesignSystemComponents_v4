import React, { useState } from 'react';
import { WebAppsHeader } from '..';
import { WebAppsHeaderProps } from '../types';
import { SearchButton } from '../subcomponents/SearchButton';

export default {
  title: 'Navigation/WebAppsHeader',
  component: WebAppsHeader,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: WebAppsHeaderProps) => {
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  return (
    <>
      <WebAppsHeader
        {...args}
        isMenuOpened={isMenuOpened}
        onMenuButtonClick={() => setIsMenuOpened((prevState) => !prevState)}
        buttonSection={<SearchButton />}
      ></WebAppsHeader>
      <div>openMenu: {isMenuOpened ? 'true' : 'false'}</div>
    </>
  );
};
