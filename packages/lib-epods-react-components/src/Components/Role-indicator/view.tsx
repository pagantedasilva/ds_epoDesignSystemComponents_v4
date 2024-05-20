import React from 'react';
import { StyleObject } from 'styletron-react';
import { RoleIndicatorProps } from '.';
import { Container } from '../../Lib/Container';
import { useStyletron } from '../../Themes';
import { Tooltip } from '../Tooltip';
import { Paragraph } from '../Typography';
import { rootStyles } from './styles';
import { Avatar } from './viewAvatar';
import { Name } from './viewName';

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
		clampLine,
		tooltipDelay,
		refreshInterval,
		letterBreak,
		asBadge = false,
		onlyAvatar,
		nameTooltipPlacement = 'auto',
		truncateTooltipPlacement = 'auto',
		tooltipPlacement = 'auto',
		tooltipText,
	}: RoleIndicatorProps,
	ref: any,
) => {
	const [css] = useStyletron();
	const [resizeSignal, setResizeSignal] = React.useState(false);
	const tooltipContent = tooltipText ? tooltipText : `${code}: ${name}`;

	return (
		<div className={`${className} ${css(rootStyles as StyleObject)}`} ref={ref} data-testid='epo-roleindicator'>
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
						content={tooltipContent}
						size={size}
						placement={truncateTooltipPlacement}
						triggerType="hover"
						ignoreBoundary
					>
						<div>
							<Avatar avatarProps={avatarProps} code={code} size={size} outlined={outlined} />
						</div>
					</Tooltip>
					{!onlyAvatar && (
						<Name
							nameProps={nameProps}
							truncateOnIntervals={truncateOnIntervals}
							clampHeight={+(clampLine || 0) * 25}
							clampLine={clampLine}
							tooltipDelay={tooltipDelay}
							refreshInterval={refreshInterval}
							letterBreak={letterBreak}
							truncateOnSignal={truncateOnSignal || resizeSignal}
							size={size}
							asBadge={asBadge}
							tooltipPlacement={nameTooltipPlacement}
						>
							{name}
						</Name>
					)}
				</Container>
			)}
			{!truncateOnResize && (
				<>
					<Tooltip
						content={
							<Paragraph size={size} className={'my-xs ' + css({ color: 'inherit !important' })}>
								{tooltipContent}
							</Paragraph>
						}
						placement={tooltipPlacement}
						triggerType="hover"
						ignoreBoundary
					>
						<div>
							<Avatar avatarProps={avatarProps} code={code} size={size} outlined={outlined} />
						</div>
					</Tooltip>
					{!onlyAvatar && (
						<Name
							nameProps={nameProps}
							truncateOnIntervals={truncateOnIntervals}
							clampHeight={+(clampLine || 0) * 25}
							clampLine={clampLine}
							tooltipDelay={tooltipDelay}
							refreshInterval={refreshInterval}
							letterBreak={letterBreak}
							truncateOnSignal={truncateOnSignal}
							size={size}
							asBadge={asBadge}
							tooltipPlacement={nameTooltipPlacement}
						>
							{name}
						</Name>
					)}
				</>
			)}
		</div>
	);
};