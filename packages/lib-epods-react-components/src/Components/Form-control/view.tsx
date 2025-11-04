import { mergeOverrides } from 'baseui';
import { FormControl } from 'baseui/form-control';
import React, { ReactNode } from 'react';
import { useStyletron } from '../../Themes';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { overrides } from './overrides';
import { LabelRequiredDotError, LabelWrapper, getCaptionStyleBySize } from './styles';
import { IDummyProps } from './types';
import { MIcon } from '../Icon';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { children, label, caption, overrides: passedOverrides, ...rest } = props;
  const HTMLAttrs = getHTMLAttributes(props);
  let finalCaption = caption;

  const [css]: any = useStyletron();

  const renderLabel = () => (
    <>
      {label as ReactNode}
      {props.required && <LabelRequiredDotError>*</LabelRequiredDotError>}
    </>
  );

  // Add icon to caption if form status is positive, error or warning
  if (caption && (props.positive || props.error || props.warning)) {
    const icon: ReactNode = props.positive ? (
      <MIcon icon="check_circle" className="mr-xs" size={'18px'} />
    ) : props.error ? (
      <MIcon icon="feedback_error" className="mr-xs" size={'18px'} />
    ) : (
      <MIcon icon="warning" className="mr-xs" size={'18px'} />
    );
    // Check if caption is a function or ReactNode to prevent regression issues
    if (typeof caption === 'function') {
      finalCaption = (
        <div className="d-flex align-items-center">
          {icon}
          <p
            className={
              `m-0 ` +
              css({
                ...getCaptionStyleBySize(),
              })
            }
          >
            {caption({})}
          </p>
        </div>
      );
    } else {
      finalCaption = (
        <div className="d-flex align-items-center">
          {icon}
          <p
            className={
              `m-0 m-25 ` +
              css({
                ...getCaptionStyleBySize(),
              })
            }
          >
            {caption}
          </p>
        </div>
      );
    }
  }

  return (
    <div
      {...{
        id: props.id,
        'data-epo': 'epo-form-control',
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        className: props.className,
      }}
    >
      <FormControl
        ref={ref}
        {...rest}
        label={label ? <LabelWrapper>{renderLabel() as ReactNode}</LabelWrapper> : undefined}
        caption={finalCaption}
        overrides={mergeOverrides(overrides(props), passedOverrides)}
      >
        {children}
      </FormControl>
    </div>
  );
});
