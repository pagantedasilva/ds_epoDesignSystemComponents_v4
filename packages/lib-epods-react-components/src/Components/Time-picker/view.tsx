import React, { useState } from 'react';
import { IDummyProps } from './types';
import { localeDropdown } from './i18n';
import { presets } from './presets';
import { overrides as customOverrides } from './overrides';
import { LocaleProvider, useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';

const SelectComponent = require('baseui/select/select-component').default;
const MultiValue = require('baseui/select/multi-value').default;
const SingleValue = require('baseui/select/value').default;
import { TimePicker } from "baseui/timepicker";
/**
 * Used to use the expected ref - to be removed when we update bseui library
 * @param refs
 */
function useCombinedRefs(...refs: any) {
	const targetRef = React.useRef(null);

	React.useEffect(() => {
		refs.forEach((ref: any) => {
			if (!ref) return;

			if (typeof ref === 'function') {
				ref(targetRef.current);
			} else {
				ref.current = targetRef.current;
			}
		});
	}, [refs]);

	return targetRef;
}

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const {
		error,
		icon = 'search',
		positive = false,
		overrides,
		getOptionLabel,
	} = props;
	const [css] = useStyletron();
	const [isExpanded, setIsExpanded] = useState<boolean>(false);

	const localOverrides = customOverrides(props, isExpanded, positive, icon, css) as any;

	return (
		<TimePicker
			step={3600}
			minTime={new Date("2022-05-04T22:00:00.000Z")}
			overrides={{
				Select: {
					props: {
						overrides: localOverrides
					}
				}
			}
			}
		/>
	);
});
