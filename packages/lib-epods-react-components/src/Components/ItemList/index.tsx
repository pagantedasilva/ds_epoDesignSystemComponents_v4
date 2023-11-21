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


const Items = ({ items }: any) => {
	const [css] = useStyletron();

	const _items = items.map((i) => {

		const handleOptionClick = useCallback((value) => {
			i.onClick(value);
		}, []);

		return (
			<li key={i.id} className={css({ padding: 0, margin: 0 })}>
				<BasicItem {...i} onClick={handleOptionClick} />
			</li>)
	})

	return (<>
		{_items}
	</>)
}


export const ButtonLists = ({ items, onSelect }: any) => {
	const [css] = useStyletron();
	console.log("parent rerender")

	return (
		<FocusManager direction={ArrowDirection.UpDown} whitelistSelector='button[data-epo="list-option-button"]' >
			<ul className={css({ padding: 0, margin: 0, listStyle: "none" })} >
				<Items items={items} />
			</ul>
		</FocusManager>
	)
}