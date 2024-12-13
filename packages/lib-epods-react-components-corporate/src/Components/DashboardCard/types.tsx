export type DashboardCardStandardProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  circular?: boolean;
} & React.ComponentPropsWithRef<any>;
