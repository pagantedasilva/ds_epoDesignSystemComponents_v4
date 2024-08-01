import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../../packages/lib-epods-react-components/src/Components/Button';

const meta = {
  title: 'Basics/Button',
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/react/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/react/writing-docs/autodocs
  // tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  // argTypes: {
  // 	backgroundColor: { control: 'color' },
  // },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// export const Primary: Story = {
// 	args: {
// 		primary: true,
// 		label: 'Button',
// 	},
// };

export const PlaygroundLite = () => {
  return (
    <div className="d-flex justify-content-between" style={{ maxWidth: '600px' }}>
      <div>
        <Button className="mr-s mb-s" theme="tertiary">
          Download
        </Button>
        <Button className="mr-s mb-s" theme="toggle" isSelected>
          Full screen
        </Button>
      </div>
      <div>
        <Button className="mr-s mb-s" theme="secondary">
          Cancel
        </Button>
        <Button className="mr-s mb-s">Send</Button>
      </div>
    </div>
  );
};
