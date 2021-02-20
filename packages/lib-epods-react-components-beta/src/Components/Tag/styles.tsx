import { borderRadius, borderWidth, marginSize, paddingSize } from "../../Utilities/utils/Theming";

export const tagDefaultStyles = {
	...borderRadius('var(--epods--border-radius-tag)'),
	...marginSize('0', '4px', '0', '4px'),
};

export const tagOutlinedStyles = {
	...borderWidth('1px'),
	...marginSize('0', '4px', '0', '0'),
};

export const tagActionStyles = {
	...paddingSize('0', '4px', '0', '0'),
};
