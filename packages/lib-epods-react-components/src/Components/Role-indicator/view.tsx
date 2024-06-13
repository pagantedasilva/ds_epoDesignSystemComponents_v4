import React from 'react';
import { StyleObject } from 'styletron-react';
import { RoleIndicatorProps } from '.';
import { Container } from '../../Lib/Container';
import { useStyletron } from '../../Themes';
import { LayerTooltip } from '../Layer';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { Paragraph } from '../Typography';
import { avatarStyles, nameStyles, rootStyles } from './styles';
import { Truncated } from '../Typography';
import { Tooltip } from '../Tooltip';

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
		<div {...restAvatarProps} className={`${className} ${css(avatarStyles(size, !outlined) as StyleObject)}`} data-testid='epo-role-code'>
			{code?.toUpperCase()}
		</div>
	);
};

type NameProps = {
	nameProps?: any;
	clampLine?: number;
	tooltipDelay?: number;
	tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
	letterBreak?: boolean;
	size?: string;
	asBadge?: boolean;
} & Omit<React.ComponentProps<'p'>, 'ref'>;

const Name = ({
	children,
	nameProps = { className: '' },
	clampLine = 1,
	letterBreak = true,
	size,
	asBadge = false,
}: NameProps) => {
	const { className, ...restNameProps } = nameProps;
	const [css] = useStyletron();

	let myRef = React.createRef<any>();

	return (
		<div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden', display: 'flex', alignItems: 'center' })}>
			<p
					data-testid='epo-role-name'
					{...restNameProps}
					className={`${className} ${css({
						...nameStyles(
							size,
							asBadge,
						) as StyleObject,
					})}`}
				>
				<Truncated
					{...nameProps}
					truncate={clampLine}
					letterBreak={letterBreak}
					styles={'SPAN'}
				>
					{children} 
					</Truncated>
				</p>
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
		clampLine,
		letterBreak,
		asBadge = false,
		onlyAvatar,
		nameTooltipPlacement = 'auto',
		tooltipPlacement = 'auto',
		tooltipText,
	}: RoleIndicatorProps,
	ref: any,
) => {
	const [css] = useStyletron();
	const tooltipContent = tooltipText ? tooltipText : `${code}: ${name}`;

	return (
		<div className={`${className} ${css(rootStyles as StyleObject)}`} ref={ref} data-testid='epo-roleindicator' data-epo='epo-roleindicator'>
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
					{...nameProps}
					clampLine={clampLine}
					letterBreak={letterBreak}
					size={size}
					asBadge={asBadge}
					tooltipPlacement={nameTooltipPlacement}
					tooltipText={tooltipContent}
				>
					{name}
				</Name>
			)}
		</div>
	);
};