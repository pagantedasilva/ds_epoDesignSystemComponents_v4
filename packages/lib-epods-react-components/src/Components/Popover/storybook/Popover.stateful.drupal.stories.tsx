import React from 'react';
import { Popover, StatefulPopover, StatefulPopoverProps } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Primary } from '@storybook/addon-docs/blocks';
import { PopoverProps } from '../';
import { Button } from '../../Button';
export default {
  title: 'Drupal/Overlays/StatefulPopover/Statefull',
  component: Popover,
  argTypes: {
    placement: { table: { category: 'Theming and layout' } },
    children: { table: { category: 'Content' } },
    content: { table: { category: 'Content' } },
    accessibilityType: { table: { category: 'Control' } },
    mountNode: { table: { category: 'Control' } },
    focusLock: { table: { category: 'Control' } },
    autoFocus: { table: { category: 'Control' } },
    returnFocus: { table: { category: 'Control' } },
    dismissOnClickOutside: { table: { category: 'Control' } },
    dismissOnEsc: { table: { category: 'Control' } },
    ignoreBoundary: { table: { category: 'Control' } },
    popperOptions: { table: { category: 'Control' } },
    renderAll: { table: { category: 'Control' } },
    isOpen: { table: { category: 'Control' } },
    triggerType: {
      table: { category: 'Content' },
      control: { type: 'select', options: ['hover', 'click'] },
      defaultValue: 'hover',
    },
    initialState: { table: { category: 'Control' } },
    stateReducer: { table: { disable: true } },
    onMouseEnterDelay: { table: { disable: true } },
    onMouseLeaveDelay: { table: { disable: true } },
    animateOutTime: { table: { disable: true } },
    onBlur: { table: { category: 'Events' } },
    onFocus: { table: { category: 'Events' } },
    onClose: { table: { category: 'Events' } },
    onOpen: { table: { category: 'Events' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = ({
	placement = 'right',
	initialState = { isOpen: false },
	dismissOnEsc = true,
	dismissOnClickOutside = true,
	ignoreBoundary = true,
	...args }: StatefulPopoverProps) => {
	return (
		<div style={{ height: "70px" }} className="mt-m">
			<StatefulPopover
				initialState={initialState}
				dismissOnEsc={dismissOnEsc}
				dismissOnClickOutside={dismissOnClickOutside}
				triggerType={triggerType}
				ignoreBoundary={ignoreBoundary}
				content={
					<PlaceholderComponent />
				}>
				<span className={"text-bold"}>
					Always open
				</span>
			</StatefulPopover>
		</div>
	);
}`,
      },
    },
  },
};

export const Example = ({
  placement = 'right',
  initialState = { isOpen: false },
  dismissOnEsc = true,
  dismissOnClickOutside = true,
  ignoreBoundary = true,
  triggerType = 'hover',
  ...args
}: StatefulPopoverProps) => {
  return (
    <div style={{ height: '70px' }} className="mt-l p-m">
      <StatefulPopover
        placement={placement}
        initialState={initialState}
        dismissOnEsc={dismissOnEsc}
        dismissOnClickOutside={dismissOnClickOutside}
        triggerType={triggerType}
        ignoreBoundary={ignoreBoundary}
        content={({ close }: any) => (
          <>
            <PlaceholderComponent />
            <div className="text-right">
              <Button theme="tertiary" onClick={close} iconBefore="close">
                Close
              </Button>
            </div>
          </>
        )}
      >
        <Button>Stateful popover</Button>
      </StatefulPopover>
    </div>
  );
};
