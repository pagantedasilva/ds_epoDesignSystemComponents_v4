export const drawerCloseStyle = (props: any) => {
	return {
		cursor: "pointer",
		position: "absolute" as const,
		right: "14px",
		top: "14px",
		marginTop: props.offset || "0px",
		
		["@media screen and (min-width: 1600px)"]: {
			right: "16px",
			top: "16px",
		},
		
		["@media screen and (min-width: 1921px)"]: {
			right: "18px",
			top: "18px",
		}
	}
};

export const drawerBodyStyle = (props: any, $theme: any) => {
	console.log('THEME :: ', $theme);
	return {
		color: $theme.colors.grey950,
		fontFamily: 'var(--epods--font-secondary)',
		paddingTop: props.offset || "0px",
		marginTop: '14px',
		marginRight: '52px',
		marginBottom: '14px',
		marginLeft: '28px',
		
		["@media screen and (min-width: 1600px)"]: { // $theme.mediaQuery.large
			marginTop: '16px',
			marginRight: '56px',
			marginBottom: '16px',
			marginLeft: '32px',
		},
		
		["@media screen and (min-width: 1921px)"]: {
			marginTop: '18px',
			marginRight: '60px',
			marginBottom: '18px',
			marginLeft: '36px',
		}
	}
};
