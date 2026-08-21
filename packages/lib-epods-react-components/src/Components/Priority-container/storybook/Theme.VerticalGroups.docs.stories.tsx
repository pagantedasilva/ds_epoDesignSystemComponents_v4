import React from 'react';

import { PriorityContainer } from '..';

import { Button, TButton } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';

const INSET_SPACE = 'var(--epods--space-inset-s)';

export default {
  title: 'Navigation/PriorityContainer/Theme/Customise Item Properties When Collapsed',
  component: PriorityContainer,
  argTypes: {
    ignoreBoundary: {
      control: { type: 'boolean' },
      description:
        'When true, the dropdown popover ignores the scroll boundary and remains visible outside its container.',
      defaultValue: true,
      table: {
        category: 'Dropdown',
        defaultValue: { summary: 'true' },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        // component: ''
      },
    },
  },
};

export const CustomiseItemPropertiesWhenCollapsed = ({ ignoreBoundary = true }) => {
  return (
    <div className="resizable border p-l rounded border-dashed" style={{ minHeight: '300px', width: '600px' }}>
      <div
        style={{
          backgroundColor: 'var(--epods--color-bg-heading)',
          borderBottom: '1px solid var(--epods--color-border-light)',
          height: '45px',
          display: 'flex',
          paddingRight: INSET_SPACE,
          paddingLeft: INSET_SPACE,
          alignItems: 'center',
        }}
      >
        <PriorityContainer
          minWidth="0"
          containerClassName="flex-grow-1"
          dropdown={({ dropdownItems }) => (
            <ToggleDropdownButton
              ignoreBoundary={ignoreBoundary}
              children={dropdownItems}
              size="default"
              popoverPlacement="bottomLeft"
              itemProps={[
                {
                  orientation: 'vertical',
                  hideLabel: false,
                  className: 'w-100 mb-s',
                },
                {
                  orientation: 'vertical',
                  hideLabel: false,
                  className: 'w-100 mb-s',
                },
                {
                  orientation: 'horizontal',
                  hideLabel: true,
                  className: 'w-100 pt-s2 border-top border-light d-flex justify-content-center',
                },
              ]}
            />
          )}
          parentStyle={{ columnGap: INSET_SPACE }}
        >
          <ButtonGroup mode="checkbox" theme="toggle" hideLabel>
            <Button iconBefore="mode_edit" className="justify-content-start text-regular">
              Edit
            </Button>
            <Button iconBefore="search" className="justify-content-start text-regular">
              Search
            </Button>
            <Button iconBefore="chat" className="justify-content-start text-regular">
              Open chat window
            </Button>
          </ButtonGroup>

          <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel>
            <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start text-regular">
              Edit
            </Button>
            <Button iconBefore="search" aria-label="icon button" className="justify-content-start text-regular">
              Search
            </Button>
            <Button iconBefore="chat" aria-label="icon button" className="justify-content-start text-regular">
              Open chat window
            </Button>
          </ButtonGroup>

          <ButtonGroup mode="radio" theme="tertiary" hideLabel>
            <TButton
              iconBefore="hdr_on"
              tooltip={{ content: 'HDR on', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              HDR on
            </TButton>
            <TButton
              iconBefore="hdr_off"
              tooltip={{ content: 'HDR off', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              HDR off
            </TButton>
            <TButton
              iconBefore="mode_edit"
              tooltip={{ content: 'Edit', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              Edit configuration
            </TButton>
          </ButtonGroup>
        </PriorityContainer>

        <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel className="ml-auto">
          <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start">
            Edit
          </Button>
          <Button iconBefore="search" aria-label="icon button" className="justify-content-start">
            Search
          </Button>
          <Button iconBefore="chat" aria-label="icon button" className="justify-content-start">
            Open chat window
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
};
