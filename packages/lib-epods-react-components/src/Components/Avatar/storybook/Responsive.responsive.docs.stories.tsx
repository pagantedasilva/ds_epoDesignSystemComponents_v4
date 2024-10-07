import React from 'react';
import { Avatar } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { C5s } from '../../Typography';

export default {
  title: 'Information/Avatar/Responsive/Truncate',
  component: Avatar,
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

export const Truncate = () => {
  return (
    <div className="m-s p-m d-inline-flex align-items-center resizable-x border border-info border-dashed rounded">
      <Avatar name={'Really long username'}></Avatar>
      <C5s className="ml-s my-0 text-ellipsis-2">Really long username</C5s>
    </div>
  );
};
