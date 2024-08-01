import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Toggle, IPropTypes } from './ToggleDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs';
export default {
  title: 'Drupal/Forms/Toggle',
  component: Toggle,
  argTypes: {
    checked: { table: { disable: true } },
    disabled: { table: { category: 'Status' } },
    error: { table: { category: 'Status' } },
    children: { table: { disable: true } },
    labelPlacement: { table: { category: 'Content' }, options: ['right', 'left'] },
    innerLabels: { table: { category: 'Content' }, type: 'boolean' },
    justifyContentBetween: { table: { category: 'Non-properties' }, type: 'boolean' },
    autoFocus: { table: { disable: true } },
    required: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onMouseDown: { table: { disable: true } },
    onMouseUp: { table: { disable: true } },
    onMouseEnter: { table: { disable: true } },
    onMouseLeave: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: `export const Example = (args: IExampleProps) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<div className="p-m" style={{ width: '300px' }}>
			<Toggle {...args} 
				className={args.justifyContentBetween 
					? "justify-content-between w100 d-flex" 
					: "d-flex"} 
				checked={isChecked} 
				innerLabels={args.innerLabels && ['On', 'Off']} 
				onChange={(e: any) => setChecked(e.target.checked)}
			>
				Toggle with large label
			</Toggle>
			<Toggle {...args} 
				className={args.justifyContentBetween 
					? "justify-content-between w100 d-flex" 
					: "d-flex"} 
				checked={!isChecked} 
				innerLabels={args.innerLabels && ['On', 'Off']} 
				onChange={(e: any) => setChecked(!e.target.checked)}
			>
				Toggle label
			</Toggle>
		</div>
	);
};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (args) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(false);
  const [isChecked, setChecked] = React.useState(false);

  return (
    <div className="p-m" style={{ width: '300px' }}>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={isCheckedLargeLabel}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCheckedLargeLabel(e.target.checked)}
      >
        Toggle with large label
      </Toggle>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={!isChecked}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChecked(!e.target.checked)}
      >
        Toggle label
      </Toggle>
    </div>
  );
};
