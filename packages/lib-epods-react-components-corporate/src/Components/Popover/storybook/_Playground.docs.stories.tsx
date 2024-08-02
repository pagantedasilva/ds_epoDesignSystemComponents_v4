import React from 'react';
import { Paragraph } from '../../../../../lib-epods-react-components/lib/Components/Typography/index';
import { MIcon } from '../../../../../lib-epods-react-components/src/Components/Icon/index';
import { Button } from '../../Button/index';
import { Popover } from '../index';
import { PopoverProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Popover',
  component: Popover,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ returnFocus, autoFocus, focusLock, ignoreBoundary = true, ...args }: PopoverProps) => {
  const [isOpenPPG, setIsOpenPPG] = React.useState<boolean>(false);
  const spanRefPPG = React.useRef(null);

  return (
    <div className="d-flex" style={{ height: '260px', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <Popover
        {...args}
        isOpen={isOpenPPG}
        returnFocus={returnFocus}
        autoFocus={autoFocus}
        focusLock={focusLock}
        onClickOutside={() => setIsOpenPPG(false)}
        onClick={() => setIsOpenPPG(!isOpenPPG)}
        onEsc={() => setIsOpenPPG(false)}
        mountNode={spanRefPPG.current}
        ignoreBoundary={ignoreBoundary}
        content={
          <div style={{ maxWidth: '250px' }}>
            <div
              style={{
                position: 'absolute',
                right: '8px',
                top: '8px',
                width: '32px',
                height: '32px',
                display: 'flex',
                justifyContent: 'center',
                alignContet: 'center',
                flexDirection: 'row',
              }}
            >
              <MIcon icon="close" style={{ alignSelf: 'center' }} size="medium" onClick={() => setIsOpenPPG(false)} />
            </div>
            <Paragraph size={args.size as any}>Check the following link for more information:</Paragraph>
            <Button
              size={args.size as any}
              theme="tertiary"
              onClick={() => setIsOpenPPG(false)}
              iconBefore="open_in_new"
            >
              Open all notifications
            </Button>
          </div>
        }
      >
        <Button iconBefore="info" theme="tertiary-phantom" aria-label="Popover info button"></Button>
      </Popover>
      <br />
      <small ref={spanRefPPG} className=""></small>
    </div>
  );
};
