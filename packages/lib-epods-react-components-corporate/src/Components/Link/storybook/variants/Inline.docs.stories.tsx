import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Inline',
  component: Link,
  argTypes: argTypes,
};

export const Inline = ({ ...args }: LinkProps) => {
  return (
    <>
      <span style={{ lineHeight: '24px', fontSize: '16px' }}>
        This is an example text to show that the <Link {...args}>link component</Link> inherits the line-height and the
        font-size of it's parent.
      </span>
      <h3>
        The size is determined by the parent, <Link {...args}>whatever</Link> it is.
      </h3>
    </>
  );
};
