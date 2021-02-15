import React from 'react';


import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { VARIANT } from 'baseui/tag';
import { Tag } from '../../';


export default {
	title: 'toMigrate/Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('ToMigrate/Information/Tag', module)
	.addParameters({
		info: {
			propTables: [],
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
		<>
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
		</>
	));
