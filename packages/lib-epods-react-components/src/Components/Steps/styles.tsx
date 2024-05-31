
import { styled } from 'styletron-react';

interface StepBulletProps {
	$shape: 'circle-number' | 'square-number' | 'square-icon',
	$position: 'previous' | 'active' | 'next'
}

interface StepTextProps {
	$position: 'previous' | 'active' | 'next'
}

interface FinalStepProps {
	$position: 'previous' | 'active' | 'next'
	$isFinal: boolean,
	$itemIndex: string,
	$shape: 'circle-number' | 'square-number' | 'square-icon',
}

export const StepBullet = styled('div', (props: StepBulletProps) => ({
	backgroundColor: props.$position === 'next' ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-bg-primary)',
	paddingTop: props.$shape.includes('icon') ? '9px' : '2px',
	borderRadius: props.$shape.includes('circle') ? 'var(--epods--border-radius-tag)' : 'var(--epods--border-radius)',
	textAlign: 'center',
	width: props.$shape.includes('icon') ? '42px' : '26px',
	height: props.$shape.includes('icon') ? '42px' : '26px',
	color: props.$position === 'next' ? 'var(--epods--color-bluegrey-900)' : 'var(--epods--color-white)',
	position: 'relative',
	top: '14px',
}));

export const StepText = styled('p', (props: StepTextProps) => ({
	color: props.$position === 'previous' ? 'var(--epods--color-grey-950)' : props.$position === 'active' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bluegrey-800)',
	fontWeight: props.$position === 'active' ? '600' : '400',
}));

export const LinkingLine = styled('p', (props: FinalStepProps) => ({
	border: props.$isFinal ? 'none' : props.$position === 'previous'  ? 'solid 2px var(--epods--color-bg-primary)' : 'solid 2px var(--epods--color-bluegrey-100)',
	position: 'absolute',
	top: props.$shape.includes('icon') ? '20px' : '10px',
	width: '100%',
}));