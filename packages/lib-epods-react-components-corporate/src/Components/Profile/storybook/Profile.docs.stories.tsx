import React from 'react';
import { DropdownButton } from '../../DropdownButton';
import { DropdownButtonProps } from '../../DropdownButton/types';
import { Avatar } from '../../Avatar';
import { Button } from '../../Button';
import { StyleObject, useStyletron } from 'styletron-react';
import { Tooltip } from '../../Tooltip';
import { Badge } from '../../Badge';

export default {
  title: 'Basics/DropdownButton/Patterns',
  component: DropdownButton,
};

const renderProfiles = (
  items: string[],
  css: (style: StyleObject) => string,
  size: DropdownButtonProps['size'],
  labelItems?: DropdownButtonProps['items']
) => {
  return items.map((header) => {
    const name = 'Max Mustermaan Doe';
    const items = labelItems || [
      {
        label: 'Menu item 1',
      },
      {
        label: 'Menu item 2',
      },
      {
        label: 'Menu item 3',
      },
    ];

    return (
      <div className="d-flex flex-column align-items-center">
        <h5 className="display-h5">{header}</h5>
        <DropdownButton
          floatingOverrides={{
            useFloatingOverrides: {
              placement: 'bottom-end',
            },
          }}
          stylesOverrides={{
            menuItemContentStyles: {
              width: '100%',
            },
            menuItemLabelStyles: {
              width: '100%',
            },
          }}
          buttonComponent={(isOpen) => (
            <Button iconAfter="keyboard_arrow_down" theme="minimal" className="pr-xxs pl-xs" isSelected={isOpen}>
              <div className="d-flex gap-xs align-items-center">
                <Avatar name={name} size="small" />
                {header !== 'Dropdown' && (
                  <Tooltip content={name}>
                    <span
                      className={css({
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        maxWidth: '128px',
                        textOverflow: 'ellipsis',
                      })}
                    >
                      {name}
                    </span>
                  </Tooltip>
                )}
              </div>
            </Button>
          )}
          items={items}
          onClick={({ item }) => {
            console.log('Item selected: ', item);
          }}
          size={size}
        />
      </div>
    );
  });
};

export const Profile = ({ size = 'regular' }: DropdownButtonProps) => {
  const [css] = useStyletron();

  return (
    <div className="d-flex gap-xl justify-content-center">
      {renderProfiles(['Name and dropdown', 'Dropdown'], css, size)}
    </div>
  );
};

export const ProfileCustomLabels = ({ size = 'regular' }: DropdownButtonProps) => {
  const [css] = useStyletron();

  const items: DropdownButtonProps['items'] = [
    {
      label: () => (
        <div className="d-flex align-items-center justify-content-between w-100">
          <div>My notifications</div>
          <Badge theme="red">11</Badge>
        </div>
      ),
    },
    ...['My watch list', 'My small ads', 'Manage my quick access', 'Settings', 'Log out'].map((label) => ({ label })),
  ];

  return (
    <div className="d-flex gap-xl justify-content-center flex-column align-items-center">
      <div>
        <h5 className="display-h4">Custom labels</h5>
      </div>
      <div className="d-flex flex-row gap-xl">
        {renderProfiles(['Name and dropdown', 'Dropdown'], css, size, items)}
      </div>
    </div>
  );
};
