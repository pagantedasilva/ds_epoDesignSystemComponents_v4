import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React from 'react';
import { CorporateHeaderNavigationItemViewProps } from '../../types';
import {
	leftStyles,
	navigationIconStyles,
	nextIconStyles,
	notificationStyles,
	prevIconStyles,
	rootDefaultStyles,
	rootSelectedStyles,
	rootStyles,
	rootPreviousStyles,
	textPreviousStyles,
	textPreviousFalseStyles,
} from './styles';
import { StyleObject } from 'src/Themes';

const CorporateHeaderNavigationItemView: React.FC<CorporateHeaderNavigationItemViewProps> = ({
	value,
	hasChildren,
	isSelected,
	isPrevious,
	notification,
	onClick,
}) => {
	const [css] = useStyletron();

	const rootVariableStyles: () => StyleObject = () => {
		if (isSelected) {
			return rootSelectedStyles;
		} else if (isPrevious) {
			return rootPreviousStyles;
		} else {
			return rootDefaultStyles;
		}
	};

	return (
		<button
			onClick={onClick}
			className={css({
				...rootStyles,
				...rootVariableStyles(),
			})}
		>
			<div className={css(leftStyles)}>
				{isPrevious && (
					<div className={css({ ...navigationIconStyles, ...prevIconStyles })}>
						<MIcon icon="navigate_before" size="20px" color="var(--epods--color-corporate-cool-grey-47)" />
					</div>
				)}
				{value && (
					<div className={css({ ...(isPrevious ? textPreviousStyles : textPreviousFalseStyles) })}>
						{value}
					</div>
				)}
				{notification && <div className={css(notificationStyles)}>{notification}</div>}
			</div>
			{hasChildren && (
				<div className={css({ ...navigationIconStyles, ...nextIconStyles })}>
					<MIcon icon="navigate_next" size="20px" color="var(--epods--color-corporate-cool-grey-29)" />
				</div>
			)}
		</button>
	);
};

export default CorporateHeaderNavigationItemView;
