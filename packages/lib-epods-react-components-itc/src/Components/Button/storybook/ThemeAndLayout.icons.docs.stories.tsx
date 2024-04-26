import React from 'react';
import { FileDownload } from '../../../../../lib-epods-react-components/src/Icons/FileDownload';
import { Fullscreen } from '../../../../../lib-epods-react-components/src/Icons/Fullscreen';
import { Send } from '../../../../../lib-epods-react-components/src/Icons/Send';
import { TButton } from '../../../../../lib-epods-react-components/src/Components/Button';
import { Tooltip } from '../../../../../lib-epods-react-components/src/Components/Tooltip';
import { Button }  from '..';

export default {
	title: 'Basics/Button/ThemeAndLayout/Icons',
	component: Button,
	args: {
		story: "dev" // STORYBOOK :: SEARCH AND REPLACE
	},
};

export const Icons = () => {
	return (
		<div style={{ height: '80px' }}>
			<Button className="mr-s" iconAfter="file_download" theme="secondary" >
				Download
			</Button>
			<Button className="mr-s" iconBefore="fullscreen" theme="secondary" isSelected >
				Full screen
			</Button>
			<Tooltip {...{
				content: 'Close',
				placement: 'bottomLeft',
			}}>
			<Button className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" onlyIcon />
			</Tooltip>
			<Tooltip {...{
				content: 'Close',
				placement: 'bottomLeft',
			}}>
			<Button iconAfter="send" theme="secondary" aria-label="action_name" onlyIcon />
			</Tooltip>
		</div>
	);
};
