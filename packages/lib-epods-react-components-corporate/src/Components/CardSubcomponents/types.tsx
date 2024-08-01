import { StyleObject } from 'styletron-react';

export type CardSubcomponentProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: StyleObject;
  };
} & React.ComponentPropsWithRef<any>;
