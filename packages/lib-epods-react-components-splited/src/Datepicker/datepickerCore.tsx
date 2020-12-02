import JsonProp from './JsonProp';

const matching = (props: any) => {
	const newProps: any = {};
	/* Se utilizará de la siguiente manera en caso de que la propiedad admita diferentes valores
        ejemplo: Componente <button> con atributo "kind", posibles valores "primary, tertiary, secondary, minimal"
        newProps[JsonProp.type.name] = JsonProp.type.value[props.type];
    */

	//DATEPICKER UTILIZAREMOS BASEWEB
	Object.keys(props).map((prop: any) => {
		switch (prop) {
			case 'maxDate':
				newProps[JsonProp.maxDate.name] = new Date(props[prop]);
				break;
			case 'minDate':
				newProps[JsonProp.minDate.name] = new Date(props[prop]);
				break;
			case 'disabled':
				newProps[JsonProp.disabled.name] = props[prop];
				break;
			case 'value':
				newProps[JsonProp.value.name] = props[prop];
				break;
			case 'required':
				newProps[JsonProp.required.name] = props[prop];
				break;
			case 'placeholder':
				newProps[JsonProp.placeholder.name] = props[prop];
				break;
			case 'onMonthChange':
				newProps[JsonProp.onMonthChange.name] = props[prop];
				break;
			case 'onYearChange':
				newProps[JsonProp.onYearChange.name] = props[prop];
				break;
			case 'value':
				newProps[JsonProp.value.name] = props[prop];
				break;
			case 'onChange':
				newProps[JsonProp.onChange.name] = props[prop];
				break;
			case 'range':
				newProps[JsonProp.range.name] = props[prop];
				break;
			case 'clearable':
				newProps[JsonProp.clearable.name] = props[prop];
				break;
			case 'positive':
				newProps[JsonProp.positive.name] = props[prop];
				break;
			case 'error':
				newProps[JsonProp.error.name] = props[prop];
				break;
			case 'name':
				newProps[JsonProp.name.name] = props[prop];
				break;
			default:
				break;
		}
	});
	return newProps;
};

export default matching;
