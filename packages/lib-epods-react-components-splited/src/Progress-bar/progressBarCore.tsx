import JsonProp from './JsonProp';

const matching = (props: any) => {
	const newProps: any = {};
	Object.keys(props).map((prop: any) => {
		switch (prop) {
			case 'max':
				newProps[JsonProp.successValue.name] = props[prop];
				break;
			case 'value':
				newProps[JsonProp.value.name] = props[prop];
				break;
			case 'barType':
				newProps[JsonProp.barType.name] = props[prop];
				break;
			case 'showLabel':
				newProps[JsonProp.showLabel.name] = props[prop];
				break;
			case 'getProgressLabel':
				newProps[JsonProp.getProgressLabel.name] = props[prop];
				break;
			default:
				break;
		}
	});
	return newProps;
};

export default matching;
