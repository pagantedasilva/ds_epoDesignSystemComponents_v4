import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { VARIANT } from 'baseui/tag';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';
import DocTag from '../doc';

export default {
	title: 'Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('Information/Tag', module)
	.addParameters({
		info: {
			propTables: [DocTag],
			text: `
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={() => ("click")} variant={variant} kind="neutral">
			neutral
			</Tag>
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={() => ("click")} variant={variant} kind="primary">
			primary
			</Tag>
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={() => ("action key down click")} variant={variant} kind="accent">
			information
			</Tag>
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={()=>(action key down )} variant={variant} kind="positive">
			success
			</Tag>
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={() => ("action key down click")} variant={variant} kind="warning">
			warning
			</Tag>
			<Tag onClick={action('clicked')} 
				 onActionClick={() => ("action click")}
				 onKeyDown={() => ("key down click")}
				 onActionKeyDown={() => ("action key down click")} variant={variant} kind="negative">
			error
			</Tag>
`,
		},
	})
	.add('Tag closeable/clickable', () => (
		<StyletronProvider value={engine}>
			{variants.map((variant, index) => (
				<React.Fragment key={index}>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="neutral"
					>
						neutral
					</Tag>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="primary"
					>
						primary
					</Tag>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="accent"
					>
						information
					</Tag>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="positive"
					>
						success
					</Tag>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="warning"
					>
						warning
					</Tag>
					<Tag
						onClick={action('clicked')}
						onActionClick={action('close action clicked')}
						onKeyDown={action('key down clicked')}
						onActionKeyDown={action('key down action clicked')}
						variant={variant}
						kind="negative"
					>
						error
					</Tag>
					<br />
					<br />
				</React.Fragment>
			))}
		</StyletronProvider>
	));
