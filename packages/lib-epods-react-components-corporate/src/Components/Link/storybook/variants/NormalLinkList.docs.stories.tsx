import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Normal',
  component: Link,
  argTypes: argTypes,
};

export const NormalLinkList = ({ ...args }: LinkProps) => {
  const { variant, label, icon, href, size } = args;

  return (
    <>
      <Link variant="List" icon="warning" href={href} size="normal">
        Link 1
      </Link>
      <Link variant="List" icon="warning" href={href} size="normal">
        Link2
      </Link>
      <Link variant="List" icon="warning" href={href} size="normal">
        Link3
      </Link>
    </>
  );
};
