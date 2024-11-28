import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/ListItem/Lists/Basic',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const Vertical = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Report on e-GCC meeting',
    },
    {
      title: 'Report on e-GCC meeting',
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={`border-top border-bottom`} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                disableResponsiveness
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  ':hover': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  cursor: 'pointer',
                })}`}
              />
              {index < items.length - 1 && <hr className="m-0" />}
            </>
          );
        })}
      </div>
    </div>
  );
};

export const Horizontal = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Report on e-GCC meeting',
    },
    {
      title: 'Report on e-GCC meeting',
    },
    {
      title: 'Report on e-GCC meeting',
    },
    {
      title: 'Report on e-GCC meeting',
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={`border-left border-right d-flex`} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                disableResponsiveness
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                rootClassName="col w-auto p-0"
                className={`border-0 m-0 px-m ${css({
                  ':hover': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  cursor: 'pointer',
                })}`}
              />
              {index < items.length - 1 && <hr className={`${css({ maxWidth: '1px' })} col m-0 p-0`} />}
            </>
          );
        })}
      </div>
    </div>
  );
};
