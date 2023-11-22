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

const Lista = ({ items, selectType }) => {	
	const [selectedOption, setSelectedOption] = useState<string[]>([]);
	const [css] = useStyletron();
	let disabledCount = 0;
	let disabledCountIteration = 0;
	items.forEach(element => {
		if (element.disabled) {disabledCount = disabledCount + 1}
	});

	
	const toggleItem = useCallback((id) => {
		if (selectType == "checkbox") {
			setSelectedOption((current) => {
				if (current.find((s) => s == id)) {
					for (var i = current.length - 1; i >= 0; i--) {
						if (current[i] == id) {
							current.splice(i, 1);
						}
					}
				} else{
				current.push(id)
				}
				return current
			});
		} else if (selectType == "radio") {
			setSelectedOption([id]);
		} else {

		}
	}, []);

	return (
		<ul className={css({ padding: 0, margin: 0, listStyle: "none" })} data-epo={`epo-item-list`}>
			{items.map((item, index) => {
				if (item.disabled) {disabledCountIteration = disabledCountIteration + 1}
				return (
				<BasicItem key={item.id} {...item} onToggle={toggleItem}
				selected={selectedOption.find((s) => s == item.id)}
				/* selected={item.id == selectedOption} */ data-key={index - disabledCountIteration} data-disabledcount={disabledCount}/>
			)})}
		</ul>
	);
};


export const ButtonLists = ({ items, selectType }: any) => {
	const [myitems, setItems] = useState(items);

	return <Lista items={myitems} selectType={selectType} />;
};
