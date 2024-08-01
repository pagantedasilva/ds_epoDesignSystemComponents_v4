export type DashboardCardStandardProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  infiniteLoop?: boolean;
} & React.ComponentPropsWithRef<any>;
