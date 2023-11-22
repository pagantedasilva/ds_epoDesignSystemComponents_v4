import React, { useCallback, useState } from 'react';
import { borderRadius, marginSize } from '../../Utilities/utils/Theming';
import { StyleObject, Theme, useStyletron } from '../../Themes';
import { Button } from '../Button';
import { MIcon, NoIcon } from '../Icon';
import { Popover, StatefulPopover } from '../Popover';
//import { ListItemStyle } from '../List/styles';
import { TItem } from '../List/types';
import { focusRingInset, focusRingNoGap } from '../../Themes/base/focusRing';
import * as meta from '../../meta-data.json';
import { UncontrolledPopover } from '../Popover/view';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import { BasicItem } from './ItemView';



/* const Items = ({ items }: any) => {
	const [css] = useStyletron();

	const selectedItems = ["1", "3", "4", "5"]

	const _items = items.map((i) => {

		const handleOptionClick = useCallback((value) => {
			selectedItems.pop()
			console.log("handleOptionClick")
			i.onClick(value);
		}, []);

		const {selected, onClick, ...item} = i

		return (
			<li key={i.id} className={css({ padding: 0, margin: 0 })}>
				<BasicItem {...item} selected={selectedItems.find((f) => f == i.id)} onClick={handleOptionClick} />
			</li>)
	})

	return (<>
		{_items}
	</>)
}

export const ButtonLists = ({ items }: any) => {
	const [css] = useStyletron();
	console.log("parent rerender")

	return (
		<FocusManager direction={ArrowDirection.UpDown} whitelistSelector='button[data-epo="list-option-button"]' >
			<ul className={css({ padding: 0, margin: 0, listStyle: "none" })} >
				<Items items={items} />
			</ul>
		</FocusManager>
	)
} */

const Lista = ({ items, onToggle }) => {
	const [css] = useStyletron();
	let disabledCount = 0;
	let disabledCountIteration = 0;
	items.forEach(element => {
		if (element.disabled) {disabledCount = disabledCount + 1}
	});
	return (
		<ul className={css({ padding: 0, margin: 0, listStyle: "none" })} data-epo={`epo-item-list`}>
			{items.map((item, index) => {
				if (item.disabled) {disabledCountIteration = disabledCountIteration + 1}
				return (
				<BasicItem key={item.id} {...item} onToggle={onToggle} data-key={index - disabledCountIteration} data-disabledcount={disabledCount}/>
			)})}
		</ul>
	);
};


export const ButtonLists = ({ items }: any) => {
	const [myitems, setItems] = useState(items);

	const toggleItem = useCallback((id) => {
		setItems(currentItems =>
			currentItems.map(item =>
				item.id === id ? { ...item, selected: !item.selected } : item
			)
		);
	}, []);

	return <Lista items={myitems} onToggle={toggleItem} />;
};
