import React from 'react';
import ReactFocusLock from 'react-focus-lock';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { Button } from '../Button';
import { drawerBodyStyle, drawerCloseStyles, drawerContainerStyle } from './styles';
import { ISmartProps } from './types';
import { DrawerOverrides } from 'baseui/drawer/types';

export const overrides = (props: ISmartProps, onDetach: () => void, detached: boolean): DrawerOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);
  const { focusLock = true, dettachable: detachable } = props;
  const closeOffset = props.offset
    ? 'calc(var(--epods--drawer-close-spacing-top) + ' + props.offset + ' + 10px)'
    : 'calc(var(--epods--drawer-close-spacing-top) + 10px)';

  return {
    Close: {
      component: ({ onClick }: any) => (
        <div style={{ width: '35px' }}>
          <div style={{ position: 'relative', zIndex: '2' }}>
            <CloseIconComponent
              disableClearTooltip={props.disableClearTooltip}
              onClick={onClick}
              style={{
                position: 'absolute',
                marginLeft: detachable ? '5px' : '-5px',
                ...drawerCloseStyles(props),
                right: '5px',
              }}
            />
          </div>
          <div style={{ position: 'relative', zIndex: '1' }}>
            {detachable && (
              <Button
                style={{
                  position: 'absolute',
                  ...(drawerCloseStyles(props) as any),
                  top: closeOffset,
                  right: '3px',
                }}
                theme="toggle-phantom"
                isSelected={detached}
                onClick={onDetach}
                iconBefore="pin"
                aria-label="Dettach Button"
              />
            )}
          </div>
        </div>
      ),
    },
    DrawerBody: {
      style: () => {
        return {
          ...drawerBodyStyle(props),
        };
      },
      props: {
        'data-epo': `epo-drawer-${meta.version}`,
        part: `epo-drawer-${meta.version}`,
      },
    },
    Backdrop: {
      style: () => {
        const _show = props.showBackdrop === false ? { display: 'none' } : {};
        return {
          ..._show,
          zIndex: 'var(--epods--zindex-modal-backdrop)',
        };
      },
    },
    DrawerContainer: {
      style: () => {
        let _shadowMap: { [key in 'left' | 'right' | 'top' | 'bottom']: string } = {
          left: 'var(--epods--box-shadow-forth-right)',
          right: 'var(--epods--box-shadow-forth-left)',
          top: 'var(--epods--box-shadow-forth-bottom)',
          bottom: 'var(--epods--box-shadow-forth-top)',
        };
        const _shadow: string = _shadowMap[props.anchor ?? ''] ?? 'var(--epods--box-shadow-forth-left)';

        let _detached = detached
          ? {
              height: '80vh',
              width: '80vw',
              left: '10vw',
              top: '10vh',
            }
          : {};
        return {
          ...drawerContainerStyle(_shadow),
          ..._detached,
        };
      },
    },
    Root: {
      component: ({ children, ...propsRoot }) => {
        const allProps = {
          ...propsRoot,
          'data-epo': `epo-drawer-${meta.version}`,
          part: `epo-drawer-${meta.version}`,
          id: props.id,
          className: props.className,
          ...HTMLAttrs.ariaProps,
          ...HTMLAttrs.dataProps,
          ...getBaseCustomProps(props),
          style: {
            zIndex: props.zIndex || 'var(--epods--zindex-modal-backdrop)',
            width: props.showBackdrop ? 'auto' : 'fit-content',
          },
        };
        /**
         * Baseweb bug: component has a bug with the focus lock
         */
        return (
          <>
            {focusLock ? (
              <ReactFocusLock>
                <div {...allProps}>{children}</div>
              </ReactFocusLock>
            ) : (
              <div {...allProps}>{children}</div>
            )}
          </>
        );
      },
    },
  };
};
