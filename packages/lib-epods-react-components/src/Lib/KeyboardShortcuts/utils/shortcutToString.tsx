import React from 'react';
import { normalizeKeyName } from './normalizeKeycode';
import { useStyletron } from '../../../Themes';


const KeyItem = ({...props}: any) => {
	const [css] = useStyletron();
	return (<span className={css({		
		background: 'var(--epods--color-grey-300)',
		paddingLeft: 'var(--epods--space-inset-s)',
		paddingRight: 'var(--epods--space-inset-s)',
		borderRadius: '4px',
		boxShadow: '0px 1px 0 0 var(--epods--color-grey-600)',
		color: 'var(--epods--color-grey-800)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		marginLeft:'var(--epods--space-inset-xs)'
	})}>{props.children}</span>)
}

export function shortcutToString(keysStr: string) {
	// return keysStr;
	const keys = keysStr.split('+');
	type ModifiersAndKeysTuple = [string[], string[]];
	const dividedKeys: ModifiersAndKeysTuple = keys.reduce(
		([modifiers, others]: ModifiersAndKeysTuple, cur: string): ModifiersAndKeysTuple => {
			if (isModified(cur)) {
				return [modifiers.concat([cur]), others];
			} else {
				return [modifiers, others.concat([cur])];
			}
		},
		[[], []],
	);

	const uiValue0 = [...dividedKeys[0], ...dividedKeys[1]];
	return (<> {uiValue0.map((w, i) => <KeyItem key={`kbd-${i}`}>{normalizeKeyName(w)}</KeyItem>)} </>)
	/* const uiValue = [...dividedKeys[0], ...dividedKeys[1]].map(w => normalizeKeyName(w)).join(' ');
	return uiValue; */
}


function isModified(key: string) {
	return ['meta', 'shift', 'control', 'ctrl', 'alt'].includes(key);
}
