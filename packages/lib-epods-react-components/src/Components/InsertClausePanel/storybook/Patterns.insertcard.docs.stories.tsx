import React, { ReactNode, useState } from 'react';
import { Card } from '../../Card';
import { Badge } from '../../Badge';
import { TButton, Button } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { Tag } from '../../Tag';
import { InsertCardProps } from './InsertCard/types';
import { InsertCard as BaseInsertCard } from './InsertCard';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Card/Patterns/InsertCard',
  component: Card,
  argTypes: argTypes,
};

const titleWithTag = (cardTitle: string): ReactNode => (
  <span className="d-flex align-items-center">
    {cardTitle}
    <div className="ml-s">{<Tag>Some Tag</Tag>}</div>
  </span>
);

const shortTitle = 'Card title';
const longTitle = 'Very long card title '.repeat(4);
const cardContent =
  '1. Cook the spaghetti in a large pot of salted boiling water until al dente. Reserve 1 cup of pasta water, then drain the rest. Cook the pancetta over medium heat until crispy. Add the minced garlic and sauté for a minute. 3. In a bowl, whisk together the eggs and Parmesan cheese. Add a pinch of salt and pepper. 4. Combine the hot spaghetti with the pancetta and garlic, then quickly mix in the egg mixture, adding reserved pasta water as needed to create a creamy sauce. 5. Serve immediately, garnished with fresh parsley and extra Parmesan.';

const getBtnOverrides = (size) => ({
  BaseButton: {
    style: {
      minWidth: undefined,
      width: `var(--epods--button-${size}-height)`,
    },
  },
});
const customHeaderActionButtons = (size) => (
  <ButtonGroup size={size} theme="secondary">
    <TButton
      iconAfter={'playlist_add'}
      overrides={getBtnOverrides(size)}
      aria-label="insert card"
      tooltip={{ content: 'Insert card' }}
    />
    <TButton
      iconAfter={'mode_edit'}
      overrides={getBtnOverrides(size)}
      aria-label="edit card"
      tooltip={{ content: 'Edit card' }}
    />
  </ButtonGroup>
);

export const InsertCard = ({ ...args }: InsertCardProps) => {
  const {
    size = 'compact',
    headerSecondaryContent,
    headerTitleContent,
    headerActionButtons,
    children = cardContent,
    footer,
    ...rest
  } = args;
  const [isLongTitle, setIsLongTitle] = useState(false);
  const [showTag, setShowTag] = useState(false);

  const cardTitle = isLongTitle ? longTitle : shortTitle;

  const toggleTitle = () => {
    if (showTag) setShowTag(false);
    setIsLongTitle((prev) => !prev);
  };

  const toggleTag = () => {
    if (isLongTitle) setIsLongTitle(false);
    setShowTag((prev) => !prev);
  };

  return (
    <div className="d-flex flex-column gap-xl">
      <div style={{ width: '500px' }}>
        <BaseInsertCard
          {...rest}
          size={size}
          footer={
            <div>
              <Badge theme="blue">55</Badge>
              <span className="pl-s">
                <Badge theme="blue">22</Badge>
              </span>
            </div>
          }
          headerTitleContent={showTag ? titleWithTag(cardTitle) : cardTitle}
          headerActionButtons={customHeaderActionButtons(size)}
          headerSecondaryContent={'Secondary Text or Content'}
        >
          {cardContent}
        </BaseInsertCard>
      </div>

      <div className="d-flex flex-column gap-m">
        <div className="d-flex gap-s">
          <Button theme="secondary" onClick={toggleTitle} iconAfter={isLongTitle ? 'visibility_off' : 'visibility'}>
            {isLongTitle ? 'Hide long title' : 'Show long title'}
          </Button>
        </div>
        <div className="d-flex gap-s">
          <Button theme="secondary" onClick={toggleTag} iconAfter={showTag ? 'visibility_off' : 'visibility'}>
            {showTag ? 'Hide Tag from title' : 'Show Tag in title'}
          </Button>
        </div>
      </div>
    </div>
  );
};
