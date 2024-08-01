import React from 'react';
import { MIcon } from '../../../../lib-epods-react-components/src/Components/Icon';
import { useStyletron } from '../../../../lib-epods-react-components/src/Themes';
import { Button } from '../../../../lib-epods-react-components/src/Components/Button';
import { Card } from '.';

export const FormCardHeader = React.forwardRef((props: any, ref) => {
  const { children, headerIcon, headerActions, headerCardNumber, mode = 'grid', className, ...rest } = props;

  const HeaderGrid = () => {
    if (headerCardNumber) {
      return (
        <div className="text-semibold">
          {headerCardNumber}. {children}
        </div>
      );
    }
    return children;
  };

  const HeaderList = () => {
    return (
      <div className="mr-m text-semibold">
        <div className="text-center text-muted">No.</div>
        <div className="text-center">{headerCardNumber || children}</div>
      </div>
    );
  };

  return (
    <div
      {...rest}
      ref={ref}
      className={`d-flex align-items-center justify-content-between 
            ${mode == 'grid' ? 'border-bottom border-light pb-s2 mb-m' : ''} 
            ${className || ''}`}
    >
      <div className="d-flex align-items-center">
        <MIcon icon={headerIcon} size="medium" className="mr-m" />
        {mode == 'grid' ? <HeaderGrid /> : <HeaderList />}
      </div>
      {mode == 'grid' && <Button onlyIcon iconBefore="apps" theme="inverted" size="mini" />}
    </div>
  );
});

export const FormCardList = React.forwardRef((props: any, ref) => {
  const { children, className, ...rest } = props;
  const [css] = useStyletron();

  return (
    <dl
      className={`d-grid grid-template-columns column-gap-l mw-100 ${css({
        '--grid-template-columns': 'fit-content(50%) auto',
      })} ${className || ''}`}
    >
      {children}
    </dl>
  );
});

export const FormCardItemLabel = React.forwardRef((props: any, ref) => {
  const { children, mode = 'grid', className, ...rest } = props;
  const [css] = useStyletron();

  return (
    <dt {...rest} ref={ref} className={`text-left text-ellipsis-2 ${className || ''}`}>
      {children}
    </dt>
  );
});

export const FormCardItemValue = React.forwardRef((props: any, ref) => {
  const { children, mode = 'grid', className, ...rest } = props;
  const [css] = useStyletron();

  return (
    <dd
      {...rest}
      ref={ref}
      className={`text-left text-semibold text-ellipsis-2 ${css({ overflow: 'hidden' })} ${className || ''}`}
    >
      {children}
    </dd>
  );
});

export const FormCard = React.forwardRef((props: any, ref) => {
  const {
    children,
    mode = 'grid',
    headerIcon,
    headerCard,
    headerCardNumber,
    headerActions,
    className,
    ...rest
  } = props;

  return (
    <Card
      {...rest}
      ref={ref}
      mode={mode}
      className={`${mode == 'grid' ? '' : 'd-flex align-items-center'} ${className || ''}`}
    >
      {(headerIcon || headerCard || headerActions) && (
        <FormCardHeader headerIcon={headerIcon} headerCardNumber={headerCardNumber} mode={mode}>
          {headerCard}
        </FormCardHeader>
      )}
      {children}
    </Card>
  );
});
