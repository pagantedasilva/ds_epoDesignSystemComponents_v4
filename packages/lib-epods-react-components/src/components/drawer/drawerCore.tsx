import JsonProp from './JsonProp';

const matching = (props: any) => {
	const newProps: any = {};

	Object.keys(props).map((prop: any) => {
		switch (prop) {
			case 'position':
				newProps[JsonProp.position.name] = props[prop];
				break;
			case 'isOpen':
				newProps[JsonProp.isOpen.name] = props[prop];
				break;
			case 'onClose':
				newProps[JsonProp.onClose.name] = props[prop];
				break;
			case 'children':
				newProps[JsonProp.children.name] = props[prop];
				break;
			case 'size':
				newProps[JsonProp.size.name] = props[prop];
				break;
			default:
				break;
		}
	});
	return newProps;
};

export default matching;
