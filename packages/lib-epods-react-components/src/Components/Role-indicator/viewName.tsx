import React from 'react';
import { StyleObject } from 'styletron-react';
import { useStyletron } from '../../Themes';
import { LayerTooltip } from '../Layer';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { nameStyles } from './styles';
import { Tooltip } from '../Tooltip';



type NameProps = {
	nameProps?: any;
	truncateOnIntervals?: boolean;
	refreshInterval?: number;
	truncateOnSignal?: any;
	clampHeight?: number;
	clampLine?: number;
	tooltipDelay?: number;
	tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
	letterBreak?: boolean;
	size?: string;
	asBadge?: boolean;
	getText?: any;
} & Omit<React.ComponentProps<'p'>, 'ref'>;

export const Name = ({
	children,
	nameProps = { className: '' },
	truncateOnIntervals = false,
	truncateOnSignal,
	clampHeight = 40,
	clampLine = 2,
	tooltipDelay = 1000,
	tooltipPlacement,
	refreshInterval = 2000,
	letterBreak = false,
	size,
	asBadge = false,
	getText
}: NameProps) => {
	const { className, ...restNameProps } = nameProps;
	const [css] = useStyletron();

	let myRef = React.createRef<any>();
	let intervalID: any;

	const BASE_OFFSET_HEIGHT = clampHeight; //2 lines of text
	const elementToAdd = '...';
	const [isTruncated, setIsTruncated] = React.useState(false);

	const getTextAndLength = (nodeObj: any, text: any = null) => {
		if (nodeObj === null) {
			return {};
		}
		return {
			text: text ? text?.trim() : nodeObj.textContent?.trim(),
			length: text ? text?.trim().length : nodeObj.textContent?.trim()?.length,
		};
	};

	const truncateTextToFit = (nodeObj: any, textAndLength: any) => {
		if (isEmptyObject(textAndLength)) {
			return false;
		}
		for (let index = textAndLength.length; index > 1; index--) {
			let slicedString = textAndLength.text.slice(0, index);
			let _isTextFitsOnGivenLine = isTextFitsOnGivenLine(
				slicedString,
				nodeObj,
				textAndLength.length === slicedString.length,
			);

			getText && getText(slicedString)
			if (_isTextFitsOnGivenLine.break) {
				return _isTextFitsOnGivenLine.isTruncated;
			}
		}
		return false;
	};

	const isTextClamped = (nodeObj: any) => nodeObj?.scrollHeight > BASE_OFFSET_HEIGHT;
	const isTextTruncate = (nodeObj: any) => nodeObj?.scrollWidth > nodeObj?.clientWidth;

	const isTextFitsOnGivenLine = (slicedString: string, nodeObj: any, isFullText: boolean) => {
		nodeObj.textContent = isFullText ? slicedString : slicedString + elementToAdd;
		return {
			break: !isTextClamped(nodeObj) && !isTextTruncate(nodeObj),
			isTruncated: !isFullText,
		};
	};

	const isEmptyObject = (obj: any) => {
		for (let key in obj) {
			if (obj.hasOwnProperty(key)) {
				return false;
			}
		}
		return true;
	};

	const truncateText = () => {
		if (myRef.current) {
			const headlineTextObj = myRef.current.children[0];
			if (headlineTextObj !== null) {
				const headlineTextAndLength = getTextAndLength(headlineTextObj, children);
				setIsTruncated(truncateTextToFit(headlineTextObj, headlineTextAndLength));
			}
		}
	};

	React.useEffect(() => {
		if (truncateOnIntervals || truncateOnSignal) {
			truncateText();
		}
	}, []);

	React.useEffect(() => {
		intervalID && clearInterval(intervalID);
		if (truncateOnIntervals) {
			intervalID = setInterval(() => {
				truncateText();
			}, refreshInterval);
		}
		if (truncateOnSignal) {
			truncateText();
		}
	}, [myRef, truncateOnSignal]);

	const tooltipContent = isTruncated ? children : undefined;

	return (
		<div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden', display: 'flex', alignItems: 'center' })}>
			{(truncateOnIntervals || truncateOnSignal) && isTruncated ? (
				<Tooltip
					content={tooltipContent}
					placement={tooltipPlacement}
					triggerType="hover"
					ignoreBoundary
				>
					<p
						data-testid='epo-role-name'
						{...restNameProps}
						className={`${className} ${css(
							nameStyles(
								truncateOnIntervals || truncateOnSignal,
								letterBreak,
								clampLine,
								size,
								asBadge,
							) as StyleObject,
						)}`}
						tabIndex={0}
					>
						{children}
					</p>
				</Tooltip>
			) : (
				<p
					data-testid='epo-role-name'
					{...restNameProps}
					className={`${className} ${css(
						nameStyles(
							truncateOnIntervals || truncateOnSignal,
							letterBreak,
							clampLine,
							size,
							asBadge,
						) as StyleObject,
					)}`}
				>
					{children}
				</p>
			)}
		</div>
	);
};
