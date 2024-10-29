import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';
import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';
import { DropdownButton } from '../../../Components/Dropdown-button';

export default {
	title: 'Navigation/ItemList/Combined Menu',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

export const CombinedMenu = () => {
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });

	const [value, setValue] = useState('');

	const {
		selectedOption: selectedOptionA,
		setSelectedOption: setSelectedOptionA,
		onClickHandler: onClickHandlerA,
	} = useSelectHandler({ isMulti: true });

	const {
		selectedOption: selectedOptionB,
		setSelectedOption: setSelectedOptionB,
		onClickHandler: onClickHandlerB,
	} = useSelectHandler();

	const ITEMS_LENGTH = 6;

	return (
		<>
			<DropdownButton
				icon="mode_edit"
				nestedComponent={
					<div className="pt-xs w-100" {...setupParent()} style={{ minWidth: '200px' }}>
						<Item
							key={'01'}
							id={'01'}
							label={'Item 001'}
							mainButtonProps={{
								onClick: () => {
									setValue('01');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 0, ITEMS_LENGTH);
								},
								'data-kb-key': 0,
							}}
						/>
						<Item
							key={'02'}
							id={'02'}
							label={'Item 002'}
							mainButtonProps={{
								onClick: () => {
									setValue('02');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 1, ITEMS_LENGTH);
								},
								'data-kb-key': 1,
							}}
						/>
						<Item
							key={'03'}
							id={'03'}
							label={'Item 003'}
							iconSize="16px"
							icon={selectedOptionA.find((s) => s == '03') ? 'check_box' : 'check_box_outline_blank'}
							addSeparator
							mainButtonProps={{
								onClick: () => {
									onClickHandlerA('03');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 2, ITEMS_LENGTH);
								},
								'data-kb-key': 2,
							}}
						/>
						<Item
							key={'04'}
							id={'04'}
							label={'Item 004'}
							iconSize="16px"
							icon={selectedOptionA.find((s) => s == '04') ? 'check_box' : 'check_box_outline_blank'}
							mainButtonProps={{
								onClick: () => {
									onClickHandlerA('04');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 3, ITEMS_LENGTH);
								},
								'data-kb-key': 3,
							}}
						/>
						<Item
							key={'05'}
							id={'05'}
							label={'Item 005'}
							iconSize="16px"
							icon={
								selectedOptionB.find((s) => s == '05')
									? 'radio_button_checked'
									: 'radio_button_unchecked'
							}
							addSeparator
							mainButtonProps={{
								onClick: () => {
									onClickHandlerB('05');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 4, ITEMS_LENGTH);
								},
								'data-kb-key': 4,
							}}
						/>
						<Item
							key={'06'}
							id={'06'}
							label={'Item 006'}
							iconSize="16px"
							icon={
								selectedOptionB.find((s) => s == '06')
									? 'radio_button_checked'
									: 'radio_button_unchecked'
							}
							mainButtonProps={{
								onClick: () => {
									onClickHandlerB('06');
								},
								onKeyDown: (e) => {
									handleKeyDown(e, 5, ITEMS_LENGTH);
								},
								'data-kb-key': 5,
							}}
						/>
					</div>
				}
			/>
			<hr />
			<p>
				<small>
					<span className="text-semibold">Selected value: </span>
					<span>{value}</span>
				</small>
				<br />
				<small>
					<span className="text-semibold">Selected value: </span>
					<span>{JSON.stringify(selectedOptionA)}</span>
				</small>
				<br />
				<small>
					<span className="text-semibold">Selected value: </span>
					<span>{JSON.stringify(selectedOptionB)}</span>
				</small>
			</p>
		</>
	);
};
