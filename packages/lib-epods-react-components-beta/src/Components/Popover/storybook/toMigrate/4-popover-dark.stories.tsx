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
		<StatefulPopover
			placement={PLACEMENT.left}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
			theme="tooltip"
			triggerType={'hover'}
			content={() => (
				<div style={{ padding: '20px' }}>
					<div>
						<Button
							style={{ float: 'right !important' }}
							onClick={copyToClipboard}
							theme="secondary"
							iconBefore="content_copy"
						></Button>
						<span style={{ color: 'white', paddingLeft: '6px' }}>{copySuccess}</span>
						<form>
							<textarea
								ref={textAreaRef}
								readOnly
								style={{
									border: 'none',
									resize: 'none',
									color: 'white',
									backgroundColor: 'var(--epods--color-tag-default)',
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
		</StatefulPopover>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [StatefulPopover], inline: false },
	})
	.add('Popover Tooltip Theme', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
