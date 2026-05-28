import React from 'react';
import { LinkProps } from '../../types';
import { Link } from '../../index';
import { baseArgTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Inline',
  component: Link,
  argTypes: baseArgTypes,
};

export const Inline = ({ ...args }: LinkProps) => {
  return (
    <>
      <h1>
        This is a{' '}
        <Link {...args} title="Open External Resource in a new tab" aria-label="External link open in a new tab">
          Internal Link
        </Link>{' '}
        in a H1 header.
      </h1>
      <h3>
        This is a{' '}
        <Link
          {...args}
          hasIcon="before"
          title="Open External Resource in a new tab"
          aria-label="External Resource open in a new tab"
        >
          External Resource
        </Link>{' '}
        in a H3 header.
      </h3>
      <p>
        The size is determined by the parent,{' '}
        <Link {...args} hasIcon="before">
          Link with external icon
        </Link>{' '}
        it is.
      </p>
      <span>
        This is an example text to show that the{' '}
        <Link {...args} title="link" aria-label="link in the text">
          link component
        </Link>{' '}
        inherits the line-height and the font-size of it's parent.
      </span>
    </>
  );
};
