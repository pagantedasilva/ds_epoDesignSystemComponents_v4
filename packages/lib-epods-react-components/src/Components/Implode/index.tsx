import React from 'react';
import { Children, cloneElement } from 'react';
import { useStyletron } from '../../Themes';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const Implode = React.forwardRef(
  (
    props: {
      children: any;
      separator: React.ReactNode;
      start?: string;
      end?: string;
      className?: string;
      listClassName?: string;
    },
    ref: any
  ) => {
    const [css] = useStyletron();
    const arrayChildren = Children.toArray(props.children);
    return (
      <div
        data-epo="epo-implode"
        className={`${css({
          display: 'flex',
          alignItems: 'center',
        })} ${props.className || ''}`}
      >
        {props.start && <div className={css({ marginRight: 'var(--epods--space-inset-xs)' })}>{props.start}</div>}
        <ul
          className={`${css({
            listStyle: 'none',
            display: 'flex',
            alignItems: 'center',
            ...paddingSize('0', '0', '0', '0'),
            ...marginSize('0', '0', '0', '0'),
          })} ${props.listClassName || ''}`}
          ref={ref}
        >
          {Children.map(arrayChildren, (child: any, index: number) => {
            const isLast = index === arrayChildren.length - 1;

            return (
              <li
                className={css({
                  display: 'flex',
                  alignItems: 'center',
                })}
              >
                <div>
                  {cloneElement(child, {
                    isLast,
                  })}
                </div>
                {!isLast && (
                  <div
                    className={css({
                      marginRight: 'var(--epods--space-inset-xs)',
                      marginLeft: 'var(--epods--space-inset-xs)',
                    })}
                  >
                    {props.separator}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {props.end && <div className={css({ marginLeft: 'var(--epods--space-inset-xs)' })}>{props.end}</div>}
      </div>
    );
  }
);
