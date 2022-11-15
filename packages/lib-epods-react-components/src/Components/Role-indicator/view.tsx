import React from 'react';
import { StyleObject } from 'styletron-react';
import { RoleIndicatorProps } from '.';
import { Container } from '../../Lib/Container';
import { useStyletron } from '../../Themes';
import { LayerTooltip } from '../Layer';
import { Tooltip } from '../Tooltip';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { Paragraph } from '../Typography';
import { avatarStyles, nameStyles, rootStyles } from './styles';

const Avatar = ({
	code,
	avatarProps = { className: '' },
	size,
	outlined = true,
}: { code?: string; avatarProps?: any; size?: string; outlined?: boolean } & Omit<
	React.ComponentProps<'div'>,
	'ref'
>) => {
	const { className, ...restAvatarProps } = avatarProps;
	const [css] = useStyletron();

	return (
		<div {...restAvatarProps} className={`${className} ${css(avatarStyles(size, !outlined) as StyleObject)}`}>
			{code?.toUpperCase()}
		</div>
	);
};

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
	minLength?: number;
	getText?: any;
} & Omit<React.ComponentProps<'p'>, 'ref'>;

const Name = ({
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
	minLength = 3,
	getText
}: NameProps) => {
	const { className, ...restNameProps } = nameProps;
	const [css] = useStyletron();

	let myRef = React.createRef<any>();
	let intervalID: any;

	const BASE_OFFSET_HEIGHT = clampHeight; //2 lines of text
	const elementToAdd = '...';
	const [isTruncated, setIsTruncated] = React.useState(false);
	const [showName, setShowName] = React.useState(true);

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
<<<<<<< HEAD
			let _isTextFitsOnGivenLine = isTextFitsOnGivenLine(slicedString, nodeObj, (textAndLength.length == slicedString.length));
			//setShowName(slicedString.length >= minLength)
			getText && getText(slicedString)
=======
			let _isTextFitsOnGivenLine = isTextFitsOnGivenLine(
				slicedString,
				nodeObj,
				textAndLength.length === slicedString.length,
			);
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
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
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	React.useEffect(() => {
		
		//console.log("FINAL TEXT: ", slicedString, slicedString.length, slicedString.length > minLength)
		intervalID && clearInterval(intervalID);
		if (truncateOnIntervals) {
			// eslint-disable-next-line react-hooks/exhaustive-deps
			intervalID = setInterval(() => {
				truncateText();
			}, refreshInterval);
		}
		if (truncateOnSignal) {
			truncateText();
		}

			console.log( myRef?.current?.children[0]?.textContent?.trim().length >= minLength + 3)
			//setShowName(myRef?.current?.children[0]?.textContent?.trim().length >= minLength + 3)
	}, [myRef, truncateOnSignal]);

	return (
<<<<<<< HEAD
		<div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden', display: 'flex', opacity: showName ? '1' : '0', alignItems: 'center' })}>
			{((truncateOnIntervals || truncateOnSignal) && showName && isTruncated) ?
				<Tooltip content={isTruncated ? children : undefined} placement="auto" triggerType='hover' ignoreBoundary onMouseEnterDelay={1500}>
=======
		<div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden', display: 'flex', alignItems: 'center' })}>
			{(truncateOnIntervals || truncateOnSignal) && isTruncated ? (
				<Tooltip
					content={isTruncated ? children : undefined}
					placement={tooltipPlacement}
					triggerType="hover"
					ignoreBoundary
					onMouseEnterDelay={1500}
				>
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
					<p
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

export const View = (
	{
		code,
		name,
		size = 'default',
		outlined = true,
		avatarProps,
		nameProps,
		className,
		truncateOnResize,
		truncateOnSignal,
		truncateOnIntervals,
		clampHeight,
		clampLine,
		tooltipDelay,
		refreshInterval,
		letterBreak,
		asBadge = false,
		onlyAvatar,
<<<<<<< HEAD
		minLength,
		...props
	}: RoleIndicatorProps, ref: any) => {

=======
		nameTooltipPlacement = 'auto',
		truncateTooltipPlacement = 'auto',
		tooltipPlacement = 'auto',
	}: RoleIndicatorProps,
	ref: any,
) => {
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
	const [css] = useStyletron();
	const [resizeSignal, setResizeSignal] = React.useState(false);

	return (
		<div className={`${className} ${css(rootStyles as StyleObject)}`} ref={ref}>
			{truncateOnResize && (
				<Container
					skipOnMount={true}
					refreshRate={refreshInterval}
					className={`${css(rootStyles as StyleObject)}`}
					onChange={(data: any) => {
						setResizeSignal(data);
					}}
				>
					<Tooltip
						content={code + ': ' + name}
						size={size}
						placement={truncateTooltipPlacement}
						triggerType="hover"
						onMouseEnterDelay={500}
					>
						<div>
							<Avatar avatarProps={avatarProps} code={code} size={size} outlined={outlined} />
						</div>
					</Tooltip>
					{!onlyAvatar && (
						<Name
							{...nameProps}
							truncateOnIntervals={truncateOnIntervals}
							clampHeight={+(clampLine || 0) * 25}
							clampLine={clampLine}
							tooltipDelay={tooltipDelay}
							refreshInterval={refreshInterval}
							letterBreak={letterBreak}
							truncateOnSignal={truncateOnSignal || resizeSignal}
							size={size}
							asBadge={asBadge}
<<<<<<< HEAD
							minLength={minLength}
							getText={(t: string) => {
								//console.log(t)
							}}>
=======
							tooltipPlacement={nameTooltipPlacement}
						>
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
							{name}
						</Name>
					)}
				</Container>
			)}
			{!truncateOnResize && (
				<>
<<<<<<< HEAD
					<Tooltip content={code + ": " + name} size={size} placement="auto" triggerType='hover' onMouseEnterDelay={500}>
=======
					<LayerTooltip
						content={
							<Paragraph size={size} className={'my-xs ' + css({ color: 'inherit !important' })}>
								{code}: {name}
							</Paragraph>
						}
						placement={tooltipPlacement}
						triggerType="hover"
					>
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
						<div>
							<Avatar avatarProps={avatarProps} code={code} size={size} outlined={outlined} />
						</div>
<<<<<<< HEAD
					</Tooltip>
					{
						!onlyAvatar &&
=======
					</LayerTooltip>
					{!onlyAvatar && (
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
						<Name
							{...nameProps}
							truncateOnIntervals={truncateOnIntervals}
							clampHeight={+(clampLine || 0) * 25}
							clampLine={clampLine}
							tooltipDelay={tooltipDelay}
							refreshInterval={refreshInterval}
							letterBreak={letterBreak}
							truncateOnSignal={truncateOnSignal}
							size={size}
							asBadge={asBadge}
<<<<<<< HEAD
							minLength={minLength}
							getText={(t: string) => {
								//console.log(t)
							}}>
=======
							tooltipPlacement={nameTooltipPlacement}
						>
>>>>>>> 542fd8d56e391f0ad147c9bb0f9d772f2bc4141c
							{name}
						</Name>
					)}
				</>
			)}
		</div>
	);
};
