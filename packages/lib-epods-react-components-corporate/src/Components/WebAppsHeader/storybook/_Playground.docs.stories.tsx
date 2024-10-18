import React, { useState } from 'react';
import { WebAppsHeader } from '..';
import { WebAppsHeaderProps } from '../types';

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
      ></WebAppsHeader>
      <div>openMenu: {isMenuOpened ? 'true' : 'false'}</div>
    </>
  );
};
