import { overrides as CorporateButtonOverrides } from '../Button/overrides';


export const buttonOverrides = (props) => {
    return {
        ...CorporateButtonOverrides(props),
        ...(props.onlyIcon ? {
            StartEnhancer: { style: { margin: 0 } },
            EndEnhancer: { style: { margin: 0 } }
        } : {})
    }
}