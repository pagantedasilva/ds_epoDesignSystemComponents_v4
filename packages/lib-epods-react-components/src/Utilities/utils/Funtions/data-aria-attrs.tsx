export const getHTMLAttributes = (props: any) => {
	const dataProps: any = { ...props };
	const dataAria: any = { ...props };
	const rest: any = { ...props };

	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		} else {
			delete rest[key];
		}
	});

	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		} else {
			delete rest[key];
		}
	});

	return {
		dataProps: dataProps,
		ariaProps: dataAria,
		rest: rest,
	};
};
