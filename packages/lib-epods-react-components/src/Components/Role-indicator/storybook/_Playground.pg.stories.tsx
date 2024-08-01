import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { RoleIndicator, RoleIndicatorProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';

export default {
  title: 'EPO/RoleIndicator',
  component: RoleIndicator,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: RoleIndicatorProps) => {
  const [onlyAvatar, setonlyAvatar] = React.useState(args.name);
  const [css] = useStyletron();
  return (
    <div className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">
      <RoleIndicator
        {...args}
        name={args.name}
        className={css({ minWidth: onlyAvatar ? '38px' : '60px', height: '30px' }) + ' pr-s2 '}
      ></RoleIndicator>
      <RoleIndicator
        {...args}
        name={args.name}
        className={css({ minWidth: onlyAvatar ? '38px' : '60px', height: '30px' }) + ' pr-s2 '}
      ></RoleIndicator>
      <RoleIndicator
        {...args}
        name={args.name}
        className={css({ minWidth: onlyAvatar ? '38px' : '60px', height: '30px' }) + ' pr-s2 '}
      ></RoleIndicator>
    </div>
  );
};
