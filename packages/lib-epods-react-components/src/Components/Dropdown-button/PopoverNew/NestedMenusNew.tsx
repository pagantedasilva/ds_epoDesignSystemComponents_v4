import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../../Themes';
import { StatefulPopover } from '../../Popover';
import { PLACEMENT, TRIGGER_TYPE } from 'baseui/popover';

import { Popover, PopoverTrigger, PopoverContent, PopoverDescription, PopoverHeading, PopoverClose } from './Popover';

export const NestedMenusNew = React.memo((props: any) => {
	const [css] = useStyletron();
	const { items } = props;

	return (
		<ul
			className={css({
				paddingLeft: '8px',
				maxHeight: '50vh',
				overflowY: 'scroll',
			})}
		>
			{items.map((item, index) => {
				return (
					<li key={index} className={css({ backgroundColor: undefined })}>
						{item.subList ? (
							<PopoverWIP items={item.subList} label={item.label} />
						) : (
							<div>{item.label}</div>
						)}
					</li>
				);
			})}
		</ul>
	);
});

export const PopoverWIP = (props: any) => {
	const [css] = useStyletron();
	const { items, label } = props;
	return (
		<Popover placement={'right-start'}>
			<PopoverTrigger>{label}</PopoverTrigger>
			<PopoverContent
				className={css({
					backgroundColor: 'lightblue',
					boxShadow: '0 2px 4px rgba(0, 10, 20, 0.1)',
					padding: '8px',
					boxSizing: 'border-box',
					width: 'max-content',
					maxWidth: 'calc(100vw - 10px)',
					overflowY: 'scroll',
				})}
			>
				<NestedMenusNew items={items} />
			</PopoverContent>
		</Popover>
	);
};

export const PopoverOLD = (props: any) => {
	const { items, label } = props;
	return (
		<StatefulPopover
			focusLock
			autoFocus
			inverted
			placement={PLACEMENT.rightTop}
			triggerType={TRIGGER_TYPE.hover}
			content={<NestedMenusNew items={items} />}
			ignoreBoundary
		>
			<div>
				{label} {'->'}
			</div>
		</StatefulPopover>
	);
};
