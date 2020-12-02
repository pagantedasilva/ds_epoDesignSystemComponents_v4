import React, { ReactNode } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-popover-info.stories';
import { Popover } from '../';
import { EpoList } from '../../List';
import { Icon } from '../../Icon';
import { Button } from '../../Button';
import { PLACEMENT } from 'baseui/popover';
import { nestedItem } from '../styles';
import { NestedList } from '../../List-nested';

export default {
	title: 'Popover',
	component: Popover,
};

const SSR = (
	<span style={nestedItem}>
		Rendered <Icon icon="navigate_next" />
	</span>
);
const SERVER = (
	<span style={nestedItem}>
		Server <Icon icon="navigate_next" />
	</span>
);
const FILE = [{ label: SERVER }, { label: 'Side' }, { label: 'Up' }, { label: SSR }];
const SERVER_SUB_MENU = [
	{ label: 'DKR130' },
	{ label: 'GKE135' },
	{ label: 'FPF009' },
	{ label: 'GKP399' },
	{ label: 'GPO123' },
	{ label: 'KKC453' },
	{ label: 'ZPS118' },
];
const SSR_SUB_MENU = [
	{ label: 'Rendered' },
	{ label: 'SSR' },
	{ label: '(check source!)' },
	{ label: 'And' },
	{ label: 'When' },
	{ label: 'Closed' },
];

const PopoverDemo = () => {
	return (
		<Popover
			placement={PLACEMENT.left}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
			content={() => (
				<NestedList>
					<EpoList
						items={FILE}
						renderAll
						overrides={{
							List: { style: { width: '350px', overflow: 'auto' } },
							Option: {
								props: {
									getChildMenu: (item: { label: ReactNode }) => {
										if (item.label === SSR) {
											return (
												<EpoList
													items={SSR_SUB_MENU}
													overrides={{
														List: { style: { width: '200px' } },
													}}
												/>
											);
										}
										if (item.label === SERVER) {
											return (
												<EpoList
													items={SERVER_SUB_MENU}
													overrides={{
														List: { style: { width: '200px' } },
													}}
												/>
											);
										}
										return undefined;
									},
								},
							},
						}}
					/>
				</NestedList>
			)}
		>
			<Button theme="primary">Click me</Button>
		</Popover>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover base', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
