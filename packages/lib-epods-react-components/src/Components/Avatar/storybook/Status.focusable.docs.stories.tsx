import React from 'react';
import { Avatar } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
export default {
  title: 'Information/Avatar/Status/Focusable',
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

export const Focusable = () => {
  const [css] = useStyletron();
  return (
    <Button
      theme="minimal"
      onClick={() => console.log('Avatar - click event triggered')}
      ellipsis
      className={`d-inline-flex align-items-center p-0 m-s`}
    >
      <Avatar name={'Florinel Maierean'}></Avatar>
      <span className="ml-s">{'Florinel Maierean'}</span>
    </Button>
  );
};
