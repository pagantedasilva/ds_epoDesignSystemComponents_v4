// import React, { useState } from 'react';
// import { Select } from '..';
// import { FormControl } from '../../Form-control';
// import { Select } from '../index';
// import { ISmartProps } from '../types';

// import { useStyletron } from '../../../Themes';
// import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
// import { Button } from '../../Button';
// import { MIcon } from '../../Icon';
// import { Textarea } from '../../Textarea';
// import { Value } from '../types';

// import { Dropdown as BaseDropdown, DropdownProps } from '../base';

// export default {
//   title: 'Forms/Select',
//   component: Dropdown,
//   argTypes: {
//     preset: { table: { category: 'Theming and layout' } },
//     error: { table: { category: 'Theming and layout' } },
//     positive: { table: { category: 'Theming and layout' } },
//     disabled: { table: { category: 'Theming and layout' } },
//     readOnly: { table: { category: 'Theming and layout' } },
//     placeholder: { table: { category: 'Theming and layout' } },
//     textMultiSummary: { table: { category: 'Theming and layout' } },
//     size: { table: { category: 'Theming and layout' } },
//     clearable: { table: { category: 'Theming and layout' } },
//     isLoading: { table: { category: 'Theming and layout' } },
//     maxDropdownHeight: { table: { category: 'Theming and layout' } },
//     itemBefore: { table: { category: 'Theming and layout' } },
//     itemAfter: { table: { category: 'Theming and layout' } },
//     icon: { table: { category: 'Theming and layout' } },
//     autoFocus: { table: { category: 'Interaction' } },
//     backspaceRemoves: { table: { category: 'Interaction' } },
//     closeOnSelect: { table: { category: 'Interaction' } },
//     creatable: { table: { category: 'Interaction' } },
//     deleteRemoves: { table: { category: 'Interaction' } },
//     openOnClick: { table: { category: 'Interaction' } },
//     escapeClearsValue: { table: { category: 'Interaction' } },
//     startOpen: { table: { category: 'Interaction' } },
//     multi: { table: { category: 'Interaction' } },
//     noResultsMsg: { table: { category: 'Interaction' } },
//     searchable: { table: { category: 'Interaction' } },
//     type: { table: { category: 'Interaction' } },
//     badge: { table: { category: 'Interaction' } },
//     getOptionLabel: { table: { category: 'Events' } },
//     getValueLabel: { table: { category: 'Events' } },
//     onBlur: { table: { category: 'Events' } },
//     onBlurResetsInput: { table: { category: 'Events' } },
//     onChange: { table: { category: 'Events' } },
//     onFocus: { table: { category: 'Events' } },
//     onInputChange: { table: { category: 'Events' } },
//     onCloseResetsInput: { table: { category: 'Events' } },
//     onSelectResetsInput: { table: { category: 'Events' } },
//     onOpen: { table: { category: 'Events' } },
//     onClose: { table: { category: 'Events' } },
//     mountNode: { table: { category: 'Control' } },
//     options: { table: { category: 'Control' } },
//     required: { table: { category: 'Control' } },
//     value: { table: { category: 'Control' } },
//     filterOptions: { table: { category: 'Control' } },
//     filterOutSelected: { table: { category: 'Control' } },
//     labelKey: { table: { category: 'Control' } },
//     valueKey: { table: { category: 'Control' } },
//     backspaceClearsInputValue: { table: { category: 'Control' } },
//     ...getStorybookBaseTableConfig,
//     id: { table: { category: 'Input item properties' } },
//     controlRef: { table: { category: 'Input item properties' } },
//     ...getStorybookFormTableConfig,
//     PopoverProps: { table: { category: 'Subcomponents properties' } },
//     PopoverBodyProps: { table: { category: 'Subcomponents properties' } },
//     ControlContainerStyle: { table: { category: 'Subcomponents properties' } },
//     DropdownContainerStyle: { table: { category: 'Subcomponents properties' } },
//   },
//   parameters: {
//     docs: {
//       description: {
//         component: '',
//       },
//     },
//   },
// };

// export const Info = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const [css] = useStyletron();
//   return (
//     <FormControl
//       caption="Optional help text"
//       label={
//         <>
//           Dropdown example <span className="regular">(optional)</span>
//         </>
//       }
//     >
//       <Dropdown
//         className={css({ width: '400px' })}
//         id="epo-dropdown-97586"
//         value={value}
//         onChange={(params) => setValue(params.value)}
//         options={options}
//         {...args}
//       ></Dropdown>
//     </FormControl>
//   );
// };
// export const Filter = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([
//     { label: 'Azure', id: '#F0FFFF' },
//     { label: 'AntiqueWhite', id: '#FAEBD7' },
//   ]);
//   return (
//     <Dropdown
//       options={[
//         { label: 'AliceBlue', id: '#F0F8FF' },
//         { label: 'AntiqueWhite', id: '#FAEBD7' },
//         { label: 'Aqua', id: '#00FFFF' },
//         { label: 'Aquamarine', id: '#7FFFD4' },
//         { label: 'Azure', id: '#F0FFFF' },
//         { label: 'Beige', id: '#F5F5DC' },
//       ]}
//       value={value}
//       multi
//       type={'search'}
//       placeholder="Select color"
//       onChange={(params) => setValue(params.value)}
//     />
//   );
// };
// const options = [
//   { label: 'AntiqueWhite', id: '#FAEBD7' },
//   { label: 'Aqua', id: '#00FFFF' },
//   { label: 'Aquamarine', id: '#7FFFD4' },
//   { label: 'Azure', id: '#F0FFFF' },
//   { label: 'Beige', id: '#F5F5DC' },
// ];

// export const PresetSelect = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl label="Dropdown select">
//         <Dropdown
//           id="epo-dropdown-97586"
//           name="epo-dropdown-97586"
//           preset={'select'}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//           {...args}
//         />
//       </FormControl>
//     </div>
//   );
// };

// export const PresetCombo = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const ref = React.useRef(null);

//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl label="Dropdown combo">
//         <Dropdown
//           id="epo-dropdown-97586"
//           name="epo-dropdown-97586"
//           preset={'combo'}
//           placeholder="Placeholder..."
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           root-ref={ref}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//           {...args}
//         />
//       </FormControl>
//     </div>
//   );
// };

// export const PresetMulti = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl label="Dropdown multi-select">
//         <Dropdown
//           id="epo-dropdown-97586"
//           name="epo-dropdown-97586"
//           preset={'multi'}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//           {...args}
//         />
//       </FormControl>
//     </div>
//   );
// };

// export const PresetMultiTags = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl label="Dropdown multi-select with tags">
//         <Dropdown
//           id="epo-dropdown-97586"
//           name="epo-dropdown-97586"
//           preset={'multi-tags'}
//           placeholder="Placeholder..."
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//           {...args}
//         />
//       </FormControl>
//     </div>
//   );
// };
// export const MultiSearch = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl label="Dropdown multi-select with tags">
//         <Dropdown
//           id="epo-dropdown-97586"
//           name="epo-dropdown-97586"
//           multi
//           placeholder="Placeholder..."
//           creatable
//           type="search"
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//         />
//       </FormControl>
//     </div>
//   );
// };

// export const ItemBeforeDependingOnStatus = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const beforeOptions = {
//     default: (
//       <span style={{ paddingRight: '8px' }}>
//         <MIcon icon="check" color="transparent" />
//       </span>
//     ),
//     selected: (
//       <span style={{ paddingRight: '8px' }}>
//         <MIcon icon="check" color="var(--epods--color-text-primary-action)" />
//       </span>
//     ),
//   };
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl
//         caption="Optional help text"
//         label={
//           <>
//             Dropdown example <span className="regular">(optional)</span>
//           </>
//         }
//       >
//         <Dropdown
//           labelKey="label"
//           valueKey="id"
//           searchable={false}
//           clearable={false}
//           itemBefore={beforeOptions}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//         />
//       </FormControl>
//     </div>
//   );
// };

// export const ItemBeforeDependingOnLabelInfo = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

//   const beforeOptions = (color: string) => {
//     return {
//       marginRight: '8px',
//       height: '16px',
//       width: '16px',
//       borderRadius: '4px',
//       display: 'inline-block',
//       backgroundColor: color,
//       border: '1px solid #999',
//     };
//   };
//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl
//         caption="Optional help text"
//         label={
//           <>
//             Dropdown example <span className="regular">(optional)</span>
//           </>
//         }
//       >
//         <Dropdown
//           options={[
//             {
//               label: 'BAliceBlue',
//               id: '#F0F8FF',
//               before: <span style={beforeOptions('#F0F8FF')}></span>,
//             },
//             {
//               label: 'AntiqueWhite',
//               id: '#FAEBD7',
//               before: <span style={beforeOptions('#FAEBD7')}></span>,
//             },
//             { label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
//             { label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
//             { label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
//             { label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
//           ]}
//           labelKey="label"
//           valueKey="id"
//           searchable={false}
//           clearable={false}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//         />
//       </FormControl>
//     </div>
//   );
// };
// export const ItemAfterDependingOnLabelInfo = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const afterOptions = (color: string) => {
//     return {
//       marginRight: '8px',
//       height: '16px',
//       width: '16px',
//       borderRadius: '4px',
//       display: 'inline-block',
//       backgroundColor: color,
//       border: '1px solid #999',
//     };
//   };

//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl
//         caption="Optional help text"
//         label={
//           <>
//             Dropdown example <span className="regular">(optional)</span>
//           </>
//         }
//       >
//         <Dropdown
//           options={[
//             {
//               label: 'BAliceBlue',
//               id: '#F0F8FF',
//               after: (
//                 <>
//                   <span style={afterOptions('#F0F8FF')}></span> #00FFFF
//                 </>
//               ),
//             },
//             {
//               label: 'AntiqueWhite',
//               id: '#FAEBD7',
//               after: (
//                 <>
//                   <span style={afterOptions('#FAEBD7')}></span> #00FFFF
//                 </>
//               ),
//             },
//             {
//               label: 'Aqua',
//               id: '#00FFFF',
//               after: (
//                 <>
//                   <span style={afterOptions('#00FFFF')}></span> #00FFFF
//                 </>
//               ),
//             },
//             {
//               label: 'Aquamarine',
//               id: '#7FFFD4',
//               after: (
//                 <>
//                   <span style={afterOptions('#7FFFD4')}></span> #7FFFD4
//                 </>
//               ),
//             },
//             {
//               label: 'Azure',
//               id: '#F0FFFF',
//               after: (
//                 <>
//                   <span style={afterOptions('#F0FFFF')}></span> #F0FFFF
//                 </>
//               ),
//             },
//             {
//               label: 'Beige',
//               id: '#F5F5DC',
//               after: (
//                 <>
//                   <span style={afterOptions('#F5F5DC')}></span> #F5F5DC
//                 </>
//               ),
//             },
//           ]}
//           labelKey="label"
//           valueKey="id"
//           searchable={false}
//           clearable={false}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//         />
//       </FormControl>
//     </div>
//   );
// };
// export const CustomValueLabel = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

//   const customValueLabel = ({ option }: any) => {
//     const styles = (color: string) => {
//       return {
//         marginRight: '8px',
//         height: '16px',
//         width: '16px',
//         borderRadius: '4px',
//         display: 'inline-block',
//         backgroundColor: color,
//         border: '1px solid #999',
//       };
//     };
//     return (
//       <React.Fragment>
//         <div style={{ display: 'flex', alignItems: 'center' }}>
//           <span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
//         </div>
//       </React.Fragment>
//     );
//   };

//   return (
//     <div style={{ width: '400px' }}>
//       <FormControl
//         caption="Optional help text"
//         label={
//           <>
//             Dropdown example <span className="regular">(optional)</span>
//           </>
//         }
//       >
//         <Dropdown
//           options={[
//             { label: 'AntiqueWhite', id: '#FAEBD7' },
//             { label: 'Aqua', id: '#00FFFF' },
//             { label: 'Aquamarine', id: '#7FFFD4' },
//             { label: 'Azure', id: '#F0FFFF' },
//             { label: 'Beige', id: '#F5F5DC' },
//           ]}
//           labelKey="label"
//           valueKey="id"
//           searchable={false}
//           clearable={false}
//           getValueLabel={customValueLabel}
//           value={value}
//           onChange={(params) => setValue(params.value)}
//         />
//       </FormControl>
//     </div>
//   );
// };
// export const Variants = (args: ISmartProps) => {
//   return (
//     <div style={{ width: '400px' }}>
//       <Dropdown
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//         positive={true}
//       />
//       <br />
//       <Dropdown
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//         error={true}
//       />
//       <br />
//       <Dropdown options={options} labelKey="id" valueKey="color" searchable={false} clearable={false} disabled />
//       <br />
//       <Dropdown
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//         readOnly={true}
//       />
//     </div>
//   );
// };

// export const CustomWidthItemList = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const [css] = useStyletron();
//   return (
//     <FormControl
//       caption="Optional help text"
//       label={
//         <>
//           Dropdown example <span className="regular">(optional)</span>
//         </>
//       }
//     >
//       <Dropdown
//         ControlContainerStyle={{ width: '200px' }}
//         className={css({ width: '300px' })}
//         id="epo-dropdown-97586"
//         value={value}
//         onChange={(params) => setValue(params.value)}
//         options={options}
//         {...args}
//       ></Dropdown>
//     </FormControl>
//   );
// };

// const Sizes = (args: ISmartProps) => {
//   return (
//     <div style={{ width: '400px' }}>
//       <Dropdown
//         size={'compact'}
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//       />
//       <br />
//       <Dropdown
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//       />
//       <br />
//       <Dropdown
//         className=""
//         size={'large'}
//         options={[
//           { label: 'AntiqueWhite', id: '#FAEBD7' },
//           { label: 'Aqua', id: '#00FFFF' },
//           { label: 'Aquamarine', id: '#7FFFD4' },
//           { label: 'Azure', id: '#F0FFFF' },
//           { label: 'Beige', id: '#F5F5DC' },
//         ]}
//         labelKey="id"
//         valueKey="color"
//         searchable={false}
//         clearable={false}
//       />
//     </div>
//   );
// };

// export const LongOptionLabelText = (args: ISmartProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const [css] = useStyletron();
//   return (
//     <FormControl
//       caption="Optional help text"
//       label={
//         <>
//           Dropdown example <span className="regular">(optional)</span>
//         </>
//       }
//     >
//       <Dropdown
//         className={css({ width: '400px' })}
//         id="epo-dropdown-97586"
//         value={value}
//         onChange={(params) => setValue(params.value)}
//         options={[
//           {
//             label:
//               'AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite',
//             id: '#FAEBD7',
//           },
//           {
//             label:
//               'Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua',
//             id: '#00FFFF',
//           },
//           {
//             label:
//               'Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine',
//             id: '#7FFFD4',
//           },
//           {
//             label: 'Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure',
//             id: '#F0FFFF',
//           },
//           {
//             label:
//               'Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige',
//             id: '#F5F5DC',
//           },
//         ]}
//         {...args}
//       ></Dropdown>
//     </FormControl>
//   );
// };

// export const RefOverrides = () => {
//   const [, setIsOpen] = useState(false);
//   const myRef = React.createRef();
//   const [dvalue, setDValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   const [value, setValue] = useState<any>('');

//   const [css] = useStyletron();

//   const f = function (k: any, v: any) {
//     return k && v && typeof v !== 'number' ? '' + v : v;
//   };

//   return (
//     <div>
//       <div
//         style={{
//           width: '600px',
//           padding: '16px',
//         }}
//       >
//         <DropdownWC
//           ref={myRef}
//           overrides={{
//             ControlContainer: {
//               style: {
//                 backgroundColor: 'transparent',
//                 color: 'white',
//               },
//             },
//           }}
//           className={css({ maxWidth: '400px' })}
//           id="epo-dropdown-97586"
//           value={dvalue}
//           onChange={(params) => setDValue(params.value)}
//           options={options}
//         ></DropdownWC>
//       </div>
//       <div className="m-xl p-l border rounded">
//         <Button
//           className="mb-l"
//           onClick={() => {
//             setIsOpen(true);
//             setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
//             console.log('myRef :: ', myRef);
//           }}
//         >
//           Press to get the REF
//         </Button>
//         <FormControl label="Ref result">
//           <Textarea id="ref" readOnly value={value} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
//         </FormControl>
//         <FormControl label="Override">
//           <Textarea
//             id="override"
//             readOnly
//             className={css({ minHeight: '300px' })}
//             value={JSON.stringify(
//               {
//                 ControlContainer: {
//                   style: {
//                     backgroundColor: 'var(--epods--color-primary)',
//                     color: 'white',
//                   },
//                 },
//               },
//               null,
//               4
//             )}
//           ></Textarea>
//         </FormControl>
//       </div>
//     </div>
//   );
// };

// export const BaseComponent = (args: DropdownProps) => {
//   const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
//   return (
//     <FormControl
//       caption="Optional help text"
//       label={
//         <>
//           <span>Dropdown component only with DS styling (no custom logic)</span>
//         </>
//       }
//     >
//       <BaseDropdown
//         id="epo-dropdown-97586"
//         value={value}
//         onChange={(params) => setValue(params.value)}
//         options={options}
//       />
//     </FormControl>
//   );
// };
