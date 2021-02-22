import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';

import { SideBar } from '../..';
import { useStyletron } from 'baseui';
import { Button } from '../../../Button';
import { FormControl } from '../../../Form-control';
import { RadioGroup } from '../../../Radio-group';
import { Radio } from '../../../Radio';
import { Card } from '../../../Card';

export default {
	title: 'toMigrate/SideBar',
};

const content = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: 'Dosier search',
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'accessibility',
		label: 'accessibility',
		icon: 'accessibility',
		tooltip: 'accessibility',
		URL: '#',
		action: () => alert('accessibility'),
	},
	{
		name: 'account_balance',
		label: 'account_balance',
		icon: 'account_balance',
		tooltip: 'account_balance',
		URL: '#',
		action: () => alert('account_balance'),
	},
];
const bottomContent = [
	{
		name: 'account',
		label: 'Account',
		icon: 'account_circle',
		tooltip: 'Account',
		URL: '#',
		action: () => alert('Account'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: 'Events',
		URL: '#',
		action: () => alert('Events'),
	},
];

const Demo = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [css, theme] = useStyletron();
	return (
		<>
			<div className={css({ width: '600px', height: '600px', display: 'flex' })}>
				<div
					className={css({
						width: isOpen ? '300px' : undefined,
						flex: '0 1 auto',
						boxShadow: '6px 0px 10px -10px gray',
					})}
				>
					<SideBar
						items={content}
						bottomItems={bottomContent}
						isExpanded={isOpen}
						onExpand={(isExpanded: any) => {
							setIsOpen(isExpanded);
						}}
						collapseButton
						title="Title"
						itemSelected="search"
					>
						{isOpen && (
							<div style={{ display: 'inline-block', width: '100%', padding: '16px' }}>
								<Card title="Quick question" onAction={(e: Event) => console.log(e)} action="Send">
									<RadioGroup name="option" aria-label="quicktest">
										<Radio value="1" description="Description">
											Radio label 001
										</Radio>
										<Radio value="2" description="Description">
											Radio label 002
										</Radio>
										<Radio value="3" description="Description">
											Radio label 003
										</Radio>
									</RadioGroup>
								</Card>
							</div>
						)}
					</SideBar>
				</div>
				<div className={css({ flex: '1 1 auto' })}>
					<p className="m-m">Main content</p>
				</div>
			</div>
		</>
	);
};

storiesOf('ToMigrate/Navigation/SideBar', module).add('SideBar', () => <Demo />);
