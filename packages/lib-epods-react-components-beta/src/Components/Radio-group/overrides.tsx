import { RadioGroupRoot } from "./styles"
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { IDummyProps } from "./types";

export const radiogroupOverrides = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props)
    return {
        RadioGroupRoot: {
            style: RadioGroupRoot(props),
            props: {
                className: props.className,
                'data-epo': 'epo-radio-group',
                key: props.HtmlKey,
                ref: props.HtmlRef,
                title: props.HtmlTitle,
                ...HTMLAttrs.dataProps,
                ...HTMLAttrs.ariaProps,
                id: props.id,
                name: props.name,
                tabindex: props.tabIndex
            },
        },
    }
}