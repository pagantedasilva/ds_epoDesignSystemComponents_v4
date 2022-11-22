import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps, TPinMode } from './types';
import { borderColor, borderWidth, CloseIconComponent } from '../../Utilities/utils/Theming';
import { EpoIcon } from '../Icon';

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
  onChange,
  containerSizes,
  pinMode,
  closeable = false,
  headerStyle,
  bodyStyle,
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const { className, ...restWithoutClassName } = rest;
  const [isOpen, setIsOpen] = React.useState(defaultIsOpen);
  const [isOverlay, setIsOverlay] = React.useState(true); // isOverlay
  const [isPinned, setIsPinned] = React.useState(initialPinState(pinMode));
  const [width, setWidth] = React.useState(0);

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

  const parentClassName = isPinned
    ? css(asideContainerHeight)
    : css({ position: 'relative', width: '0', ...asideContainerHeight });

  const contentShadow =
    isOverlay && !isOpen ? '16px 0px 32px rgba(69, 90, 100, 0.3)' : 'none';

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
                      theme="toggle"
                      shape="first"
                      isSelected={width == 0}
                      onClick={() => setWidth(0)}
                    >
                      S
                    </Button>
                    <Button
                      theme="toggle"
                      className={css({ marginLeft: '-1px' })}
                      shape="square"
                      isSelected={width == 1}
                      onClick={() => setWidth(1)}
                    >
                      M
                    </Button>
                    <Button
                      theme="toggle"
                      className={css({ marginLeft: '-1px' })}
                      shape="last"
                      isSelected={width == 2}
                      onClick={() => setWidth(2)}
                    >
                      L
                    </Button>
                  </>
                )}
              </div>
              <div className={css({ display: 'flex', alignItems: 'center' })}>
                {pinMode && (
                  <Button
                    theme="toggle-phantom"
                    isSelected={isPinned}
                    onClick={() => {
                      setIsPinned(!isPinned);
                    }}
                    startEnhancer={<EpoIcon icon='pin'/>} 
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
                      onChange && onChange({ isOpen: true, ...event });
                    }}
                    theme="toggle-phantom"
                    iconBefore="close"
                  />

                  // <CloseIconComponent
									// 		style={{ marginTop: '4px', marginBottom: '4px', marginRight: '4px', marginLeft: 'auto' }}
									// 		onClick={(event: any) => {
									// 			setIsOpen(true);
									// 		  onChange && onChange({ isOpen: true, ...event });
									// 		}} />
                )}
              </div>
            </div>
            <div className={css({ height: '100%', ...bodyStyle })}>
              {renderChildrenWithProps(children, {})}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
