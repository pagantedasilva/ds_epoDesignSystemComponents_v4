import React from 'react';
import { Link } from '../../../../Link';
import { useStyletron } from '../../../../../Themes';

const linkTestId = 'add-new-session';

export const NewTab = (props: any) => {
	const [css] = useStyletron();

	const handleCreateSession = (template = null) => {
		const { createTab, allowCreate } = props;
		if (allowCreate) {
			createTab(template);
		}
	};

	return (
		<div
			className={css({
				position: 'relative',
				userSelect: 'none',
				height: '100%',
				display: 'flex',
				alignItems: 'center',
				paddingTop: '3px',
			})}
			data-testid={`${linkTestId}-link-container`}
		>
			<Link
				title="Add new session"
				data-testid={`${linkTestId}-link`}
				// @ts-ignore
				tabindex="0"
				role="button"
				onKeyPress={e => {
					if (e.key === 'Enter') {
						handleCreateSession();
					}
				}}
				className={css({
					fontFamily: 'var(--epods--font-base-semibold)',
					fontSize: 'var(--epods--font-size-c6)',
					lineHeight: 'var(--epods--line-height-c6)',
				})}
			>
				<span
					onClick={() => {
						handleCreateSession();
					}}
				>
					+ New session
				</span>
			</Link>
		</div>
	);
};
