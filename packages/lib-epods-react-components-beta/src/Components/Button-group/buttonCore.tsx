import JsonProp from './JsonProp';

const matching = (props: any) => {
	let newProps: any = {};
	Object.keys(props).map((prop: any) => {
		switch (prop) {
			case 'theme':
				const splitTheme = props[prop].split(' ');
				splitTheme.forEach((element: any) => {
					newProps = { ...newProps, ...JsonProp.theme[element] };
				});
				break;
			case 'onClick':
				newProps = { ...newProps, ...{ onClick: props[prop] } };
				break;
			case 'endEnhancer':
				newProps = { ...newProps, ...{ endEnhancer: props[prop] } };
				break;
			case 'isLoading':
				newProps = { ...newProps, ...{ isLoading: props[prop] } };
				break;
			case 'isSelected':
				newProps = { ...newProps, ...{ isSelected: props[prop] } };
				break;
			case 'disabled':
				newProps = { ...newProps, ...{ disabled: props[prop] } };
				break;
			case 'aria-label':
				newProps = { ...newProps, ...{ 'aria-label': props[prop] } };
				break;
			default:
				break;
		}
	});
	return newProps;
};

export default matching;
