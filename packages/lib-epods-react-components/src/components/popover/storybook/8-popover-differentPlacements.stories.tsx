import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-popover-info.stories';
import { Popover } from '../../..';
import { Button } from 'index';
import { Client as Styletron } from 'styletron-engine-atomic';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: Popover,
};

export const engine2 = new Styletron({ prefix: 'epo-popover-' });

const PopoverDemo = () => {
	return (
		<>
			<Popover
				placement={PLACEMENT.right}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Right</Button>
			</Popover>
			<hr />
			<Popover
				placement={PLACEMENT.bottom}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Bottom</Button>
			</Popover>
			<hr />
			<Popover
				placement={PLACEMENT.top}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Top</Button>
			</Popover>
			<hr />
			<Popover
				placement={PLACEMENT.bottomLeft}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">BottomLeft</Button>
			</Popover>
			<hr />
			<Popover
				placement={PLACEMENT.topRight}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">TopRight</Button>
			</Popover>
			<hr />
			<Popover
				placement={PLACEMENT.auto}
				content={() => (
					<div>
						<span>PopOver</span>
					</div>
				)}
			>
				<Button theme="primary">Auto</Button>
			</Popover>
			<hr />
		</>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover Different placements', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
