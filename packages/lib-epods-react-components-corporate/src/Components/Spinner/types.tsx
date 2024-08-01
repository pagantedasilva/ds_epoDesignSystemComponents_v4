import { SpinnerProps as BaseSpinnerProps } from '@epo/epods-react-components/src/Components/Spinner';

export type SpinnerProps = Omit<BaseSpinnerProps, 'theme'> & {
  theme?: 'primary' | 'dark' | 'inverted';
};
