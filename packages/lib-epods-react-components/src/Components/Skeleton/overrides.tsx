export const overrides = (backgroundColor: any, borderRadius: any, rowHeight: any) => {
	return {
		Root: {
			style: () => {
				return backgroundColor
					? {
							backgroundColor: backgroundColor ? backgroundColor : '#EEEEEE',
							borderRadius: borderRadius ? borderRadius : '0.2rem',
					  }
					: {
							borderRadius: borderRadius ? borderRadius : '0.2rem',
					  };
			},
		},
		Row: {
			style: {
				height: rowHeight ? rowHeight : '3.2rem',
				marginBottom: '1.6rem',
				borderRadius: borderRadius ? borderRadius : '0.2rem',
			},
		},
	};
};
