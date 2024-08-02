import React from 'react';

import { ButtonGroup } from '..';
import { Button, TButton } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { withTooltip } from '../../../Utilities/hoc/withTooltip';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Basics/ButtonGroup/Patterns/Tooltips',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [selected, setSelected] = React.useState<any>([1]);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			setSelected(index);
		}
	};

	const WithPopover = ({ ...args }: any) => {
		return (
			<StatefulPopover
				content={<PlaceholderComponent />}
				placement='right'
				inverted>
				<Button {...args}></Button>
			</StatefulPopover>
		);
	};

	const TooltipButton = withTooltip(Button);

	return (
		<div className="p-m pb-xl d-flex">
			<ButtonGroup id="id-group" aria-label="ButtonGroup"
				onClick={onClickHandle} selected={selected} theme="tertiary">
				<TButton
					tooltip={{
						content: 'Go to applications',
						placement: 'bottomLeft',
					}}
				>TButton component</TButton>
				<TooltipButton tooltip={{
					content: 'Manager page',
					placement: 'bottomLeft',
				}}>
					Tooltip HOC
				</TooltipButton>
				<WithPopover data-title="Press to open the popover"
					style={{ "--epods--title-tooltip-right": '0px' }}>Popover</WithPopover>
			</ButtonGroup>
		</div>
	);
};`,
      },
    },
  },
};

export const Tooltips = () => {
  const [selected, setSelected] = React.useState<any>([1]);

  const onClickHandle = (_event: any, index: any) => {
    if (index >= 0) {
      setSelected(index);
    }
  };

  const WithPopover = ({ ...args }: any) => {
    return (
      <StatefulPopover content={<PlaceholderComponent />} placement="right" inverted>
        <Button ellipsis {...args}></Button>
      </StatefulPopover>
    );
  };

  const TooltipButton = withTooltip(Button);

  return (
    <div className="p-m pb-xl d-flex">
      <ButtonGroup id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected} theme="tertiary">
        <TButton
          ellipsis
          tooltip={{
            content: 'Go to applications',
            placement: 'bottomLeft',
          }}
        >
          TButton component
        </TButton>
        <TooltipButton
          tooltip={{
            content: 'Manager page',
            placement: 'bottomLeft',
          }}
          ellipsis
        >
          Tooltip HOC
        </TooltipButton>
        <WithPopover data-title="Press to open the popover" style={{ '--epods--title-tooltip-right': '0px' }}>
          Popover
        </WithPopover>
      </ButtonGroup>
    </div>
  );
};
