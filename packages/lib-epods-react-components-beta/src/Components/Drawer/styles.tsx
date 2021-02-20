import { marginSize } from "../../Utilities/utils/Theming";

export const drawerCloseStyle = (props: any, $theme: any) => {
	return {
		cursor: "pointer",
		position: "absolute" as const,
		right: "14px",
		top: "14px",
		marginTop: props.offset || "0px",
		
		[$theme.mediaQuery.medium]: {
			right: "16px",
			top: "16px",
		},
		
		[$theme.mediaQuery.large]: {
			right: "18px",
			top: "18px",
		}
	}
};

export const drawerBodyStyle = (props: any, $theme: any) => {
	return {
		color: $theme.colors.grey950,
		fontFamily: 'var(--epods--font-secondary)',
		paddingTop: '14px',
		...marginSize(props.offset || "0px", '52px', '14px', '28px'),
		
		[$theme.mediaQuery.medium]: {
			paddingTop: '16px',
			marginRight: '56px',
			marginBottom: '16px',
			marginLeft: '32px',
		},
		
		[$theme.mediaQuery.large]: {
			paddingTop: '18px',
			marginRight: '60px',
			marginBottom: '18px',
			marginLeft: '36px',
		}
	}
};
