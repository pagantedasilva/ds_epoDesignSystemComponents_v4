import * as React from 'react';
import { Icon } from '..';
import { useStyletron } from 'styletron-react';
import DragIndicator from '../../Icons/DragIndicator';
import { ProjectData } from '../Header-next/types';

export const AppCard = (props: { project: ProjectData }) => {
	const { project } = props;
	const { id, label, icon, url } = project;
	const [css]: any = useStyletron();

	const openApp = () => {
		if (url) window.open(url, '_blank');
	};

	return (
		<section
			key={id}
			data-epods-projectid={id}
			className="w-100 h-100 d-flex flex-column align-items-center"
			style={{ padding: '16px 8px 12px 8px' }}
			onClick={() => openApp()}
		>
			<DragIndicator
				className={
					css({
						position: 'absolute',
						top: '4px',
						left: '0',
					}) + ' epods-switcher-handle'
				}
			/>
			{icon ? (
				<img
					src={icon}
					alt={label}
					className={css({
						height: '52px',
						paddingBottom: '16px',
						width: '36px',
					})}
				/>
			) : (
				<Icon
					icon="mode_edit"
					size="large"
					className={css({
						paddingBottom: '16px',
					})}
				/>
			)}
			<p
				className={
					css({
						fontSize: 'var(--epods--font-size-h6)',
						maxHeight: '36px',
						maxWidth: '76px',
						overflow: 'hidden',
						color: 'var(--text-primary-text, #0b0c0c)',
						textAlign: 'center',
						textOverflow: 'ellipsis',
						fontWeight: '600',
						lineHeight: '18px',
						textWrap: 'wrap',
						display: '-webkit-box',
						WebkitLineClamp: '2',
						WebkitBoxOrient: 'vertical',
					}) + ' m-0 h-100'
				}
			>
				{label}
			</p>
		</section>
	);
};
