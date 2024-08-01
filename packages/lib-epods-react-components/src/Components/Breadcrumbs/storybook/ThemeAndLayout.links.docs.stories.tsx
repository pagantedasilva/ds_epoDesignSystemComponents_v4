/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { Link } from '../../Link';

export default {
  title: 'Navigation/Breadcrumbs/ThemeAndLayout/Links',
  argTypes: {},
};

export const Links = () => {
  return (
    <div className="p-s">
      <Breadcrumbs>
        <Link href="javascript:void(0)">Home</Link>
        <Link href="javascript:void(0)">Services</Link>
        <Link href="javascript:void(0)">Platforms</Link>
        <Link href="javascript:void(0)">Technologies</Link>
      </Breadcrumbs>
    </div>
  );
};
