import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { forwardRef, ForwardedRef } from 'react';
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
	textDefaultStyles,
	selectedBarStyles,
	textSelectedStyles,
	nextSelectedIconStyles,
} from './styles';
import { StyleObject } from 'src/Themes';

const CorporateHeaderNavigationItemView = forwardRef<HTMLButtonElement, CorporateHeaderNavigationItemViewProps>(
	(props, ref) => {
		const { value, hasChildren, isSelected, isPrevious, notification, onClick } = props;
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

		const textStyles: () => StyleObject = () => {
			if (isPrevious) {
				return textPreviousStyles;
			} else if (isSelected) {
				return textSelectedStyles;
			} else {
				return textDefaultStyles;
			}
		};

		return (
			<button
				ref={ref}
				onClick={onClick}
				className={css({
					...rootStyles,
					...rootVariableStyles(),
				})}
			>
				<div className={css(leftStyles)}>
					{isSelected && !isPrevious && <div className={css({ ...selectedBarStyles })}></div>}
					{isPrevious && (
						<div className={css({ ...navigationIconStyles, ...prevIconStyles })}>
							<MIcon
								icon="navigate_before"
								size="20px"
								color="var(--epods--color-corporate-cool-grey-47)"
							/>
						</div>
					)}
					{value && <div className={css({ ...textStyles() })}>{value}</div>}
					{!!notification && <div className={css(notificationStyles)}>{notification}</div>}
				</div>
				{hasChildren && (
					<div
						className={css({
							...navigationIconStyles,
							...nextIconStyles,
							...(isSelected ? nextSelectedIconStyles : nextIconStyles),
						})}
					>
						<MIcon
							icon="navigate_next"
							size="20px"
							color={`var(${
								isSelected
									? '--epods--corporateheader-navigation-item-selected-chevron-color'
									: '--epods--color-corporate-cool-grey-29'
							})`}
						/>
					</div>
				)}
			</button>
		);
	},
);

export default CorporateHeaderNavigationItemView;
