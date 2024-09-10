//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { Link, LinkProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Caption } from '../../Typography';

export default {
  title: 'Navigation/Link/Theme and layout/Inherit Sizes',
  component: Link,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const InheritSizes = (args: LinkProps) => (
  <>
    <h1>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a H1 header.
    </h1>
    <h2>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a H2 header.
    </h2>
    <p>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a P paragraph.
    </p>
    <Caption>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a Caption paragraph.
    </Caption>
  </>
);
