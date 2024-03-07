import type { IDummyProps, TSize } from './types';
import type { StyleObject } from 'styletron-standard';

const _getAvatarSize = (size?: TSize) => {
	const presets = {
		XL: '72px',
		L: '48px',
		M: '30px',
	};

	if (!size) {
		return presets.M;
	}

	return presets[size] ?? size;
};

export const AvatarRootStyle = (props: IDummyProps): StyleObject => {
	const _size = _getAvatarSize(props.size);
	return {
		backgroundColor: 'var(--epods--color-bg-avatar)',
		width: _size,
		minWidth: _size,
		maxWidth: _size,
		height: _size,
		minHeight: _size,
		maxHeight: _size,
	};
};

export const AvatarStyle = ($didImageFailToLoad: boolean, props: IDummyProps): StyleObject => {
	const _size = _getAvatarSize(props.size);
	const bg = $didImageFailToLoad ? { backgroundColor: 'var(--epods--color-bg-avatar)' } : {};
	return {
		...bg,
		width: _size,
		minWidth: _size,
		maxWidth: _size,
		height: _size,
		minHeight: _size,
		maxHeight: _size,
	};
};

export const InitialsAvatarStyle = ($theme): StyleObject => {
	return {
		fontFamily: $theme.avatar.fontFamily,
		color: 'var(--epods--color-text-inverted)',
	};
};
