import React, { useState } from 'react';
import { Select } from 'baseui/select';
import { IDummyProps } from './types';
import { localeDropdown } from './i18n';
import { presets } from './presets';
import { overrides } from './overrides';
import { LocaleProvider, useStyletron } from '../../Themes';

export const View = (props: IDummyProps) => {
	const {
    error,
    backspaceRemoves = false,
    icon = 'search',
    labelKey = 'label',
    valueKey = 'id',
    positive = false,
    getOptionLabel,
  } = props;
	const [css, theme] = useStyletron();
	const [isExpanded, setIsExpanded] = useState<boolean>(!!props.startOpen);

	const elementBefore = (props: any, option: any, item: any, css: any) => {
		if (props.itemBefore) {
			if (props.preset == 'multi') {
				return item == 'selected'
					? presets(css, option).multi.itemBefore.selected
					: presets(css, option).multi.itemBefore.default;
			}
			return item == 'selected' ? props.itemBefore.selected : props.itemBefore.default;
		}
	};

	const getLabel = ({ option }: any) => {
		const itemBefore =
			props.value && props.value.find((element: any) => element.id == option.id) ? (
				<span>{elementBefore(props, option, 'selected', css)}</span>
			) : (
				<span>{elementBefore(props, option, 'default', css)}</span>
			);

		return (
			<React.Fragment>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					{itemBefore}
					<span>{option.before}</span>
					<span style={{ flex: '1 1 auto' }}>{option.label}</span>
					<span>{option.after}</span>
				</div>
			</React.Fragment>
		);
	};

	return (
		<LocaleProvider locale={localeDropdown(props)}>
      <div style={{ display: 'flex' }} className={props.className}>
        <Select
          {...props}
          error={error}
          onBlurResetsInput={false}
          backspaceRemoves={backspaceRemoves}
          getOptionLabel={getOptionLabel || getLabel}
          labelKey={labelKey}
          valueKey={valueKey}
          disabled={props.disabled || props.readonly}
          onOpen={() => {
            setIsExpanded(true);
            props.onOpen && props.onOpen();
          }}
          onClose={() => {
            setIsExpanded(false);
            props.onClose && props.onClose();
          }}
          overrides={overrides(props, isExpanded, positive, icon, css) as any}
        />
      </div>
		</LocaleProvider>
	);
};
