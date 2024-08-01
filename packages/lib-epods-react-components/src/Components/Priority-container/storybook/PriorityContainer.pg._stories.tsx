import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Link } from '../../Link';
import { ToggleDropdownButton } from '../Components/ToggleDropdownButton';

export default {
  title: 'Drupal/Navigation/Pattern/PriorityContainer',
  component: PriorityContainer,
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = () => {
  return (
    <div className="resizable border p-l rounded border-dashed" style={{ minHeight: '200px', maxWidth: '600px' }}>
      <PriorityContainer
        minWidth="0"
        dropdown={({ dropdownItems }) => <ToggleDropdownButton children={dropdownItems} />}
      >
        <Link className="mx-s" href="www.epo.com" target="_blank">
          Short Link
        </Link>
        <Badge className="mx-s">Short Badge</Badge>
        <div className="mx-s">This is a verrrrryyyyy lllloonnnngggg div</div>
      </PriorityContainer>
    </div>
  );
};
