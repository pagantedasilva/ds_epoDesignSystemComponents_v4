import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { StatefulPopover } from '../../';
import { Button } from '../../../Button';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: StatefulPopover,
};

const PopoverDemo = () => {
	return (
		<>
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.right}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Right</Button>
			</StatefulPopover>
			<hr />
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.bottom}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Bottom</Button>
			</StatefulPopover>
			<hr />
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.top}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Top</Button>
			</StatefulPopover>
			<hr />
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.bottomLeft}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">BottomLeft</Button>
			</StatefulPopover>
			<hr />
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.topRight}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">TopRight</Button>
			</StatefulPopover>
			<hr />
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.auto}
				content={() => (
					<div style={{ padding: '8px', width: '200px' }}>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Auto</Button>
			</StatefulPopover>
			<hr />
		</>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [StatefulPopover], inline: false },
	})
	.add('Popover Different placements', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
