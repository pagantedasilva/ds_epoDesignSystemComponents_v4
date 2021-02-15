import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';


import { Link } from '../../../Link';
import { StatefulPopover } from '../../';
import { Button } from '../../../Button';

export default {
	title: 'toMigrate/Popover',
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
			<Link href="javascript:void(0);" tabIndex={0}>
				Open
			</Link>
		</StatefulPopover>
	);
};

storiesOf('ToMigrate/Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [StatefulPopover], inline: false },
	})
	.add('Popover Link', () => (
		<>
			<PopoverDemo></PopoverDemo>
		</>
	));
