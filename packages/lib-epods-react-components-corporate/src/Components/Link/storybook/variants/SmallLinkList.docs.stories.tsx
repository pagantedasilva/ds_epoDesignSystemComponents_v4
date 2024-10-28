import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Small',
  component: Link,
  argTypes: argTypes,
};

export const SmallLinkList = ({ ...args }: LinkProps) => {
  const { variant, label, icon, href, size } = args;

  return (
    <>
      <Link variant="List" icon={icon} href={href} size="small">
        Link 1
      </Link>
      <Link variant="List" icon={icon} href={href} size="small">
        Link2
      </Link>
      <Link variant="List" icon={icon} href={href} size="small">
        Link3
      </Link>
    </>
  );
};
