import React from 'react';
import { DropdownButton } from '..';
import { DropdownButtonProps } from '../types';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { IMenuItem } from '@epo/epods-react-components/lib/Components/Floating-ui/types';

export default {
  title: 'Basics/DropdownButton/Patterns',
  component: DropdownButton,
};

export const PageActions = (props: DropdownButtonProps & { exampleItems: string }) => {
  const items: IMenuItem[] = [
    { label: 'Search', icon: 'search' },
    { label: 'Print', icon: 'print' },
    { label: 'RSS Feed', icon: 'rss_feed' },
    { label: 'Contact the editor team', icon: 'flag' },
  ];

  const [css] = useStyletron();

  return (
    <div className={`position-absolute mr-xs mt-xs d-flex gap-xs ${css({ right: '0', top: '0' })}`}>
      <Button theme="minimal" iconAfter="link_variant_plus" aria-label="action_name" onlyIcon shape="circular" />
      <Button theme="minimal" iconAfter="content_copy" aria-label="action_name" onlyIcon shape="circular" />
      <Button theme="minimal" iconBefore="visibility" aria-label="action_name" onlyIcon shape="circular" />

      <span>
        <DropdownButton
          buttonComponent={
            <Tooltip triggerType="hover" placement="bottomRight" content="Select an option">
              <Button iconBefore="more_horiz" size="medium" theme="minimal" shape="circular" onlyIcon></Button>
            </Tooltip>
          }
          items={items}
          onClick={({ item }) => console.log('Item clicked', item)}
        />
      </span>
    </div>
  );
};
