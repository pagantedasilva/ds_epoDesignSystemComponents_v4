import React from 'react';
import { Avatar, AvatarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Avatar/ThemeAndLayout/Multiple',
  component: Avatar,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	return (
		<div className="m-s">
			<Avatar {...args} name={multipleNames}></Avatar>
			<span className="ml-s">{multipleNames}</span>
		</div>
	);
};`,
      },
    },
  },
};

const multipleNames = 'Ivan Plemeniti Zajc';
export const Multiple = ({ name = multipleNames, ...args }: AvatarProps) => {
  return (
    <div className="m-s">
      <Avatar {...args} name={multipleNames}></Avatar>
      <span className="ml-s">{multipleNames}</span>
    </div>
  );
};
