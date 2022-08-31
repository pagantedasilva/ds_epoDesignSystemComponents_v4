import React from 'react';
import { PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button, ButtonProps } from '../../Button';
import { overrides as customOverrides, popoverOverrides } from './overrides';
import { List } from '../../List';
import { useStyletron } from 'baseui';
import { Popover } from '../../Popover';

import * as meta from '../../../meta-data.json';
import { DropdownButton, DropdownButtonProps } from '../../Dropdown-button';
import { List as StatefulMenu } from '../../List';
import { TItem } from '../../Dropdown-button/types';
import { MIcon } from '../../Icon';

import { MoreHoriz } from '../../../Icons/MoreHoriz';
import { ModeEdit } from '../../../Icons/ModeEdit';
import { Search } from '../../../Icons/Search';
import { Chat } from '../../../Icons/Chat';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { ContextMenuItem } from '../../Contextmenu-next';
import { BasicItem } from '../../List';
import { ButtonGroup } from '../../Button-group';

import { focusRingInset } from '../../../Themes/base/focusRing'
import { Badge } from '../../Badge';


const ToolbarMoreOption = (props: ButtonProps & { label: string, icon: any }) => {
	const [css]: any = useStyletron();
	const { className, startEnhancer, icon, label, ...rest } = props

	return (
		<Button
			className={"justify-content-start border-light h-auto p-s2 " +
				css({ ':focus': { ...focusRingInset } }) + " " + className + " "
			}
			startEnhancer={() => icon}
			{...rest}
		>
			{label}
		</Button>
	)
}

export const ToolbarMoreButton = (props: DropdownButtonProps) => {
	const [css]: any = useStyletron();

	const [selected, setSelected] = React.useState<any>(null);
	// <span className="text-primary ml-s"></span>
	return (
		<>
			<DropdownButton
				iconChevron={false}
				theme="tertiary"
				callToClose={selected}
				ignoreBoundary
				{...props}
				buttonClassName="px-s"
				nestedComponent={<div className="bg-heading rounded px-s py-xs" style={{ width: '200px' }}>
					<ButtonGroup
						theme="toggle"
						orientation='vertical'
						className={` bg my-xs d-flex `}>
						<ToolbarMoreOption label="Search" icon={<Search size="28px" className="mr-s" />} />
						<ToolbarMoreOption label="Chat" icon={<Chat size="28px" className="mr-s" />} />
					</ButtonGroup>
					<ToolbarMoreOption label="Edit" theme="tertiary" className="my-xs w-100" icon={<ModeEdit size="28px" className="mr-s " />} />
				</div>}>
				<MoreHoriz size="small" />
				<Badge theme="grey" className="ml-xs">1</Badge>
			</DropdownButton>
		</>
	);
};
