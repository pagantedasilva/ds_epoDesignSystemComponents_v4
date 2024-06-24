
import { styled } from 'styletron-react';

interface StepBulletProps {
	$shape: 'circle-number' | 'square-number' | 'square-icon',
	$position: 'previous' | 'active' | 'next'
	$readOnly: boolean;
}

interface StepTextProps {
	$position: 'previous' | 'active' | 'next'
	$readOnly: boolean;
}

interface FinalStepProps {
	$position: 'previous' | 'active' | 'next'
	$isFinal: boolean,
	$itemIndex: number,
	$shape: 'circle-number' | 'square-number' | 'square-icon',
}

interface HoverProps {
	$position: 'previous' | 'active' | 'next'
	$readOnly: boolean;
}

export const StepBullet = styled('div', (props: StepBulletProps) => ({
	backgroundColor: props.$position === 'next'
		? 'var(--epods--color-bluegrey-100)'
		: props.$position === 'active'
			? 'var(--epods--color-bg-primary)'
			: props.$readOnly
				? 'var(--epods--color-bg-primary)'
				: 'white',
	border: props.$position === 'previous' && !props.$readOnly
		? '2px var(--epods--color-bg-primary) solid'
		: 'none',
	borderRadius: props.$shape.includes('circle') ? 'var(--epods--border-radius-tag)' : 'var(--epods--border-radius)',
	textAlign: 'center',
	width: props.$shape.includes('icon') ? '42px' : '26px',
	height: props.$shape.includes('icon') ? '42px' : '26px',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	color: props.$position === 'next' || (props.$position === 'previous' && !props.$readOnly)
		? 'var(--epods--color-bluegrey-900)'
		: 'var(--epods--color-white)',
	position: 'relative',
	top: '14px',
	':hover': {
    backgroundColor: props.$position !== 'active' && !props.$readOnly ? 'var(--epods--color-bg-hover)' : undefined,
}
}));

export const StepText = styled('p', (props: StepTextProps) => ({
	color: props.$position === 'previous' ? 'var(--epods--color-grey-950)' : props.$position === 'active' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bluegrey-800)',
	fontWeight: props.$position === 'active' ? '600' : '400',
}));

export const LinkingLine = styled('p', (props: FinalStepProps) => ({
	border: props.$isFinal ? 'none' : props.$position === 'previous' ? 'solid 2px var(--epods--color-bg-primary)' : 'solid 2px var(--epods--color-bluegrey-100)',
	position: 'absolute',
	top: props.$shape.includes('icon') ? '20px' : '10px',
	width: '100%',
}));

export const Hovering = styled('span', (props: HoverProps) => ({
	cursor: props.$readOnly
		? 'default'
		: props.$position === 'active' ? 'default' : 'pointer',
}));