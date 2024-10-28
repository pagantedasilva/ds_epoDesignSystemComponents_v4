import React, { useState } from 'react';
import { StatefulPopover, StatefulPopoverProps, PopoverProps, Popover } from '../..';
import { Link } from '../../../Link';
import { Input } from '../../../Input';
import { ISmartProps } from '../../typesStateless';
import { Dropdown } from '../../../Dropdown';
import { Value } from '../../../Dropdown/types';
import { Textarea } from '../../../Textarea';
import { Button } from '../../../Button';
import { useStyletron } from '../../../../Themes';
import { FormControl } from '../../../Form-control';
import { StatefulPopover as BaseStatefulPopover, Popover as BaseStatelessPopover } from '../../base';

export default {
  title: 'Overlays/Popover',
  component: StatefulPopover,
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
    initialState: { table: { category: 'Control' } },
    stateReducer: { table: { disable: true } },
    onMouseEnterDelay: { table: { disable: true } },
    onMouseLeaveDelay: { table: { disable: true } },
    animateOutTime: { table: { disable: true } },
    onBlur: { table: { category: 'Events' } },
    onFocus: { table: { category: 'Events' } },
    onClose: { table: { category: 'Events' } },
    onOpen: { table: { category: 'Events' } },
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

// export const TooltipDropdown = (args: PopoverProps) => {
// 	const [isOpen, setIsOpenT] = React.useState<boolean>(false);
// 	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

// 	const setIsOpen = (val: boolean, log: string) => {
// 		console.log('setIsOpen :: ', log, JSON.stringify(val));
// 		setIsOpenT(val);
// 	};

// 	const options = [
// 		{ label: 'AntiqueWhite', id: '#FAEBD7' },
// 		{ label: 'Aqua', id: '#00FFFF' },
// 		{ label: 'Aquamarine', id: '#7FFFD4' },
// 		{ label: 'Azure', id: '#F0FFFF' },
// 		{ label: 'Beige', id: '#F5F5DC' },
// 	];
// 	return (
// 		<div style={{ width: '400px' }}>
// 			<Popover
// 				isOpen={isOpen}
// 				accessibilityType="tooltip"
// 				ignoreBoundary
// 				triggerType="hover"
// 				placement="right"
// 				content={() => (
// 					<div className="m-s">
// 						<p>Bla bla bla</p>
// 					</div>
// 				)}
// 			>
// 				<div onMouseOver={() => setIsOpen(true, 'onFocus')} onMouseLeave={() => setIsOpen(false, 'onFocus')}>
// 					<Dropdown
// 						id="epo-dropdown-97586"
// 						value={value}
// 						onChange={params => setValue(params.value)}
// 						options={options}
// 						onOpen={() => setIsOpen(false, 'onOpen')}
// 						onFocus={() => setIsOpen(true, 'onFocus')}
// 						onClose={() => setIsOpen(true, 'onClose')}
// 						onBlur={() => setIsOpen(false, 'onBlur')}
// 					></Dropdown>
// 				</div>
// 			</Popover>
// 			<br />
// 			<Button theme="tertiary">Close</Button>
// 		</div>
// 	);
// };

export const StatelessBaseComponent = (args: StatefulPopoverProps) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const myRef = React.useRef(null);

  return (
    <p style={{ textAlign: 'center' }}>
      <BaseStatelessPopover
        ref={myRef}
        showArrow
        isOpen={isOpen}
        onClick={() => setIsOpen(true)}
        onEsc={() => setIsOpen(false)}
        content="Popovers display short messages."
      >
        <Button theme="tertiary">Click here to open</Button>
      </BaseStatelessPopover>
    </p>
  );
};

export const StatefulBaseComponent = (args: StatefulPopoverProps) => {
  return (
    <p style={{ textAlign: 'center' }}>
      <BaseStatefulPopover content="Popovers display short messages." showArrow>
        <Button theme="tertiary">Popover stateful example</Button>
      </BaseStatefulPopover>
    </p>
  );
};
