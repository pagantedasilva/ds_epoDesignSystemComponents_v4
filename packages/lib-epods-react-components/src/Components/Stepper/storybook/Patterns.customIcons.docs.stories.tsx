import React from 'react';
import { Stepper } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
  title: 'Navigation/Stepper/Patterns/Custom Icons',
  component: Stepper,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {},
      description: {
        component: '',
      },
    },
  },
};

export const CustomIcons = () => {
  const [activeIndex, setActiveIndex] = React.useState(2);
  const interactiveItems = [
    {
      label: 'Personal',
      command: (event) => {
        alert(`The current step is ${event.item.label}`);
      },
    },
    {
      label: 'Seat',
      command: (event) => {
        alert(`The current step is ${event.item.label}`);
      },
    },
    {
      label: 'Payment',
      command: (event) => {
        alert(`The current step is ${event.item.label}`);
      },
    },
    {
      label: 'Confirmation',
      command: (event) => {
        alert(`The current step is ${event.item.label}`);
      },
    },
  ];

  return (
    <div className="custom-icons-example">
      <style>
        {`
				.custom-icons-example ul li:nth-child(1) span.p-steps-number:before {
					content: 'warning' !important;
				}
				.custom-icons-example ul li:nth-child(2) span.p-steps-number:before {
					content: 'apps' !important;
				}
				.custom-icons-example ul li:nth-child(3) span.p-steps-number:before {
					content: 'more_vert' !important;
				}
			`}
      </style>
      <Stepper
        model={interactiveItems}
        activeIndex={activeIndex}
        onSelect={(e) => setActiveIndex(e.index)}
        readOnly={false}
        variant="square-icon-center"
      />
    </div>
  );
};
