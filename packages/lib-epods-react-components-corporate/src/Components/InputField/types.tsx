import { InputProps as BaseInputProps } from '@epo/epods-react-components-neutral/src/Components/Input';

export type InputProps = Omit<Omit<BaseInputProps, 'asTitle'>, 'phantom'>;
