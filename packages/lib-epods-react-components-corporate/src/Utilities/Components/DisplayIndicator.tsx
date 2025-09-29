import React from 'react';
import { Container } from '@epo/epods-react-components/lib/Lib/Container';
import { Feedback } from '@epo/epods-react-components/lib/Components/Feedback';

export const DisplayIndicator = ({ onChange, children, ...props }: any) => {
  const smartphoneXS = 1;
  const smartphoneplusSM = 576;
  const tabletportraitMD = 768;
  const tabletlandscapeLG = 992;
  const epolaptopsmallXL = 1200;

  const [w, setW] = React.useState<any>(0);

  const getVP = (clientWidth: any) => {
    let _CVP = 'Smartphone XS';
    if (clientWidth >= smartphoneplusSM) {
      _CVP = 'Smartphone plus SM < 576px';
    }
    if (clientWidth >= tabletportraitMD) {
      _CVP = 'Tablet portrait MD < 768px';
    }
    if (clientWidth >= tabletlandscapeLG) {
      _CVP = 'Tablet landscape LG < 992px';
    }
    if (clientWidth >= epolaptopsmallXL) {
      _CVP = 'Laptop small XL > 1200px';
    }

    return _CVP;
  };

  return (
    <Container
      onChange={(_vars: any, width: any) => {
        setW(getVP(width));
        onChange && onChange(width);
      }}
      {...props}
    >
      <div
        className="position-absolute"
        style={{ bottom: '24px', left: '50%', transform: 'translate(-50%, 0%)', zIndex: 9 }}
      >
        <Feedback text={w} displayTitleOnTooltip />
      </div>
      {children}
    </Container>
  );
};
