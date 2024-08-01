import { StyleObject } from '../../Themes';

export const rootStyle = (minWidth: any) => {
  return {
    minWidth: minWidth,
    position: 'relative',
    whiteSpace: 'nowrap',
  } as StyleObject;
};

export const mainStyle = () => {
  return {
    display: 'inline-flex',
    alignItems: 'center',
  } as StyleObject;
};

export const itemStyle = (itemPadding: any) => {
  return {
    padding: itemPadding,
    display: 'inline-block',
  } as StyleObject;
};
