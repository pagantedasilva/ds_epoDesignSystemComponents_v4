import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-popover-info.stories';
import { Popover } from '../';
import { Button } from '../../Button';
import { Client as Styletron } from 'styletron-engine-atomic';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: Popover,
};

export const engine2 = new Styletron({ prefix: 'epo-popover-' });

const PopoverDemo = () => {
	const [copySuccess, setCopySuccess] = useState('');
	const textAreaRef = useRef<HTMLTextAreaElement>(null);

	function copyToClipboard() {
		if (textAreaRef && textAreaRef.current) {
			textAreaRef.current.select();
		}
		document.execCommand('copy');
		setCopySuccess('Copied!');
	}

	return (
		<Popover
			showArrow
			placement={PLACEMENT.bottom}
			rightClick
			content={() => (
				<div style={{ padding: '20px' }}>
					<div>
						<Button
							style={{ float: 'right !important' }}
							onClick={copyToClipboard}
							theme="minimal"
							iconBefore="content_copy"
						></Button>
						{copySuccess}
						<form>
							<textarea
								ref={textAreaRef}
								readOnly
								style={{
									border: 'none',
									resize: 'none',
									backgroundColor: 'transparent',
								}}
								rows={4}
								cols={60}
								value="Name: Search
Font code: Account_circle
Code: <i class='material-icons iconinlist'>account_circle</i>
Status: Published"
							/>
						</form>
					</div>
				</div>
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
	.add('Popover Right Click', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
