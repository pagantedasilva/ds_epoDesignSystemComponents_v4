import { ThemeColors } from '../theme-colors';

export const Link = {
	linkText: ThemeColors.primary,
	linkVisited: 'var(--epods--color-deeppurple-400)',
	linkHover: 'var(--epods--color-blue-800)',
	linkActive: 'var(--epods--color-blue-900)',
};

/* TODO: review this custom variables when theme definition ready
 * Define here only the custom variables which change between themes
 */
export const CustomLink = {
	linkTextSize: 'var(--epods--link-text-size)',
	linkTextHeight: 'var(--epods--link-text-height)',
	linkDisabled: 'var(--epods--color-link-text-disabled)',
};
