import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';


import { Popover } from '../../';
import { Button } from '../../../Button';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'toMigrate/Popover',
	component: Popover,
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
		<Popover
			isOpen={true}
			showArrow
			placement={PLACEMENT.bottom}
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

storiesOf('ToMigrate/Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover with Arrow', () => (
		<>
			<PopoverDemo></PopoverDemo>
		</>
	));
