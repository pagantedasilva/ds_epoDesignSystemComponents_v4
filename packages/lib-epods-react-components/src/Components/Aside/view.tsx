import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps, TPinMode } from './types';

const hasContainerSizes = (sizes: string[] | undefined) =>
  Array.isArray(sizes) && sizes.length === 3;

const initialPinState = (pinMode: TPinMode) => {
  return pinMode ? pinMode.default : false;
};

const cloneWithProp = (
  child: React.ReactElement<any, string | React.JSXElementConstructor<any>>,
  prop: any
) => React.cloneElement(child, { ...prop });

export const Aside: React.FC<IDummyProps> = ({
  defaultIsOpen = true,
  onClose,
  containerSizes,
  pinMode,
  closeable = false,
  headerStyle,
  bodyStyle,
  onPinModeChanged,
  onSizeChanged,
  defaultSizeIndex = 0,
  pinable = true,
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const { className, ...restWithoutClassName } = rest;
  const [isOpen, setIsOpen] = React.useState(defaultIsOpen);
  const [isPinned, setIsPinned] = React.useState(!pinable || initialPinState(pinMode));

  const defaultSizeValue = Array.isArray(containerSizes) ? defaultSizeIndex > 0 && defaultSizeIndex <= containerSizes.length ? defaultSizeIndex : 0 : 0;

  const [width, setWidth] = React.useState(defaultSizeValue);

  const defaultWidths = ['400px', '800px', '1200px'];
  const isContainerSizeMode = hasContainerSizes(containerSizes);

  if (!children) {
    throw new Error(
      'Aside component needs to have either one of `children` or `bottomGroup` passed as prop.'
    );
  }

  useEffect(() => {
    defaultIsOpen !== isOpen && setIsOpen(defaultIsOpen);
  }, [defaultIsOpen]);

  /**
   * To create space for Pin button
   */
  const asideContainerHeight = {
    height: '100%',
  };

  const sizesButtonSpace = {
    paddingLeft: '7px',
    paddingRight: '7px',
  }

  const parentClassName = isPinned
    ? css(asideContainerHeight)
    : css({ position: 'relative', width: '0', ...asideContainerHeight });

  const contentShadow = !isOpen ? '16px 0px 32px rgba(69, 90, 100, 0.3)' : 'none';

  const overShadow = () => {
    return isPinned ? 'none' : contentShadow;
  };

  const cssVersion = 'epo-aside';

  const renderChildrenWithProps = (children: any, props: any) =>
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneWithProp(child, { ...props });
      }
      return child;
    });

  return (
    <div data-epo={cssVersion} className={parentClassName}>
      <div
        className={
          css({
            ...STYLES.CONTAINER,
            width: isOpen
              ? 'auto'
              : containerSizes && Array.isArray(containerSizes)
                ? containerSizes[width]
                : defaultWidths[width],
            position: 'relative',
            overflow: 'visible',
            borderTopColor: 'var(--epods--color-bluegrey-100)',
            borderBottomColor: 'var(--epods--color-bluegrey-100)',
            borderRightColor: 'var(--epods--color-bluegrey-100)',
            borderLeftColor: 'var(--epods--color-bluegrey-100)',
            borderStyle: 'solid',
            borderWidth: '1px',
            boxShadow: overShadow(),
            height: '100%',
          }) + ` ${className || ''}	`
        }
        {...restWithoutClassName}
      >
        {!isOpen && (
          <>
            <div
              className={css({
                display: 'flex',
                padding: 'var(--epods--space-inset-s)',
                justifyContent: 'space-between',
                alignItems: 'center',
                ...headerStyle,
              })}
            >
              <div>
                {isContainerSizeMode && (
                  <>
                    <Button
                      className={css(sizesButtonSpace)}
                      theme="toggle"
                      shape="first"
                      isSelected={width == 0}
                      onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                        setWidth(0);
                        onSizeChanged && onSizeChanged(event, 0);
                      }}
                    >
                      S
                    </Button>
                    <Button
                      theme="toggle"
                      className={css(sizesButtonSpace)}
                      shape="square"
                      isSelected={width == 1}
                      onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                        setWidth(1);
                        onSizeChanged && onSizeChanged(event, 1);
                      }}
                    >
                      M
                    </Button>
                    <Button
                      theme="toggle"
                      className={css(sizesButtonSpace)}
                      shape="last"
                      isSelected={width == 2}
                      onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                        setWidth(2);
                        onSizeChanged && onSizeChanged(event, 2);
                      }}
                    >
                      L
                    </Button>
                  </>
                )}
              </div>
              <div className={css({ display: 'flex', alignItems: 'center' })}>
                {pinable && (
                  <Button
                    theme="toggle-phantom"
                    isSelected={isPinned}
                    onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                      setIsPinned(!isPinned);
                      onPinModeChanged && onPinModeChanged(event, !isPinned)
                    }}
                    iconBefore="pin"
                  />
                )}
                {closeable && (
                  <Button
                    style={{
                      marginTop: '4px',
                      marginBottom: '4px',
                      marginRight: '4px',
                      marginLeft: 'auto',
                    }}
                    onClick={(event: any) => {
                      setIsOpen(true);
                      onClose && onClose({ isOpen: true, ...event });
                    }}
                    theme="toggle-phantom"
                    iconBefore="close"
                  />
                )}
              </div>
            </div>
            <div className={css({ height: '100%', ...bodyStyle })}>
              {renderChildrenWithProps(children, {})}
            </div>
          </>
        )}
      </div>
    </div >
  );
};
