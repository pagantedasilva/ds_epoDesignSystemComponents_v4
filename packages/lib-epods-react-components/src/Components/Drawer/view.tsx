import { mergeOverrides, styled } from 'baseui';
import { Drawer as DrawerBW } from 'baseui/drawer';
import React from 'react';
import { overrides as customOverrides } from './overrides';
import { drawerTitlesText } from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps;
export const View = React.forwardRef((props: EpoType, ref: React.LegacyRef<DrawerBW> | undefined) => {
  const { maintitle: mainTitle, subtitle, overrides, ...rest } = props;
  const [isDetached, setDetached] = React.useState(false);
  const myRef = React.useRef<any>();

  const onDetach = () => {
    setDetached((_d: boolean) => !_d);
  };

  const DrawerComponent = () => {
    const children = typeof props.children === 'function' ? props.children() : props.children;

    return (
      <DrawerBW
        {...rest}
        ref={ref}
        overrides={
          overrides
            ? mergeOverrides(customOverrides(props, onDetach, isDetached), overrides)
            : customOverrides(props, onDetach, isDetached)
        }
        mountNode={myRef.current}
      >
        {mainTitle && <DrawerTitleView>{mainTitle}</DrawerTitleView>}
        {subtitle && <DrawerSubtitleView>{subtitle}</DrawerSubtitleView>}
        {children}
      </DrawerBW>
    );
  };

  return (
    <>
      <DrawerComponent />
      <span ref={myRef}></span>
    </>
  );
});

export const DrawerTitleView = styled('h1', () => {
  return drawerTitlesText('h1');
});

export const DrawerSubtitleView = styled('h2', () => {
  return drawerTitlesText('h2');
});
