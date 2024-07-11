import { CheckboxProps as BaseCheckboxProps } from '@epo/epods-react-components/src/Components/Checkbox';

export type CheckboxProps = Omit<Omit<BaseCheckboxProps, 'size'>, 'checkboxSize'>;
