import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Link } from '../../Link';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';

export default {
  title: 'Navigation/PriorityContainer/Theme/Show More Button Props',
  component: PriorityContainer,
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        // type: 'code', // It shows all code of story not only the Drawer definition
      },
      description: {
        // component: ''
      },
    },
  },
};

export const ShowMoreButtonProps = () => {
  return (
    <div className="resizable border p-l rounded border-dashed" style={{ minHeight: '200px', maxWidth: '600px' }}>
      <PriorityContainer
        minWidth="0"
        dropdown={({ dropdownItems }) => (
          <ToggleDropdownButton children={dropdownItems} size="large" theme="primary" shape="square" />
        )}
      >
        <Link className="mx-s" href="www.epo.com" target="_blank">
          Short Link
        </Link>
        <Badge className="mx-s">Short Badge</Badge>
        <p className="mx-s">This is a large paragraph</p>
      </PriorityContainer>
    </div>
  );
};
