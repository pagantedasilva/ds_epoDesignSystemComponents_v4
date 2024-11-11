import React from 'react';
import { Button } from '../../../Components/Button/index';
import { Dialog } from '../../../Components/Dialog/index';
import { Input } from '../../../Components/Input/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import itemList from './testData2.json';
import { Card } from '../../../Components/Card/index';
import { Checkbox } from '../../../Components/Checkbox/index';
import { useSimpleFocusManager } from '..';

export default {
	title: 'Utils/SimpleFocusManager (experimental)/Grid Vertical',
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

const CardBasicExample = ({ title = '', children, ...props }: any) => {
	return (
		<Card header={title} {...props}>
			{children}
		</Card>
	);
};

const CardItem = ({ item, onKeyDown, ...rest }) => {
	const { handleKeyDown, focusNext, parentRef } = useSimpleFocusManager();
	return (
		<div className={'p-gutter flex-grow-1 pb-m '}>
			<CardBasicExample
				className="h-100"
				title={item[0]}
				{...rest}
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.keyCode === 40) {
						focusNext();
					}
					onKeyDown(e);
				}}
			>
				<div ref={parentRef}>
					{item[1].map((citem, cindex) => {
						return (
							<Checkbox
								key={cindex}
								aria-label="Checkbox label"
								data-attr="custom attr"
								isListItem
								overrides={{
									Input: {
										props: {
											onKeyDown: (e) => {
												if (e.keyCode != 37 && e.keyCode != 39) {
													e.stopPropagation();
												}
												handleKeyDown(e, cindex, item[1].length);
											},
											'data-kb-key': cindex,
										},
									},
								}}
							>
								{citem.name}
							</Checkbox>
						);
					})}
				</div>
			</CardBasicExample>
		</div>
	);
};

export const GridVertical = () => {
	const [isOpen, setIsOpen] = React.useState<any>(false);
	const [items, setItems] = React.useState<any>(itemList);
	const [cards, setCards] = React.useState<any>([]);
	const { handleKeyDown, parentRef } = useSimpleFocusManager({
		nextAndPrevious: true,
		listManagement: false,
		itemFlag: 'data-kb-key-card',
	});

	React.useEffect(
		function () {
			let _cardItems = items.reduce((acc, item) => {
				acc[item.country] = acc[item.country] || [];
				acc[item.country].push(item);
				return acc;
			}, {});
			setCards(_cardItems);
		},
		[items],
	);

	return (
		<div>
			<main
				role="main"
				data-themeswitcher="theme-switcher-control"
				className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary p-0 mr-0"
			>
				<div className="p-m" style={{ height: '250px' }}>
					<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
					<Dialog
						header={'Filters	'}
						icon={'apps'}
						isOpen={isOpen}
						closeable={true}
						layout={'auto'}
						autofocus={false}
						focusLock={false}
						onClose={() => setIsOpen(false)}
						disableClearTooltip={true}
					>
						<div className={'resizable container-fluid position-relative d-flex flex-column '}>
							<div className="flex-basis-0 py-s">
								<Input />
							</div>
							<div
								className={
									'w-100 row position-relative align-items-stretch mb-l flex-column flex-grow-1 '
								}
								style={{ height: '400px' }}
								ref={parentRef}
							>
								{Object.entries(cards).map((item, index) => {
									const cardsLength = Object.keys(cards).length;
									return (
										<CardItem
											key={index}
											item={item}
											data-kb-key-card={index}
											onKeyDown={(e) => {
												e.stopPropagation();
												handleKeyDown(e, index, cardsLength);
											}}
										/>
									);
								})}
							</div>
						</div>
					</Dialog>
				</div>
			</main>
		</div>
	);
};
