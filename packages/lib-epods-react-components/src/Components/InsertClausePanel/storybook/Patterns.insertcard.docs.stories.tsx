import React, { ReactNode, useState } from 'react';
import { Card } from '../../Card';
import { Badge } from '../../Badge';
import { TButton, Button } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { Tag } from '../../Tag';
import { InsertCardProps } from './InsertCard/types';
import { InsertCard as BaseInsertCard } from './InsertCard';
import { argTypes } from './config/argTypes';
import { badgeStyleProps } from './config/badgeStyleProps';

export default {
  title: 'Information/Card/Patterns/InsertCard',
  component: Card,
  argTypes: argTypes,
};

const titleWithTag = (cardTitle: string): ReactNode => (
  <span className="d-flex align-items-center">
    {cardTitle}
    <div className="ml-s">{<Tag>Tag</Tag>}</div>
  </span>
);

const shortTitle = 'Card title';
const longTitle = 'This is a long card title that shows how overflow text is truncated in this component';
const cardContent =
  'This is example text. This clause outlines the key terms and conditions that apply in this context, defining the responsibilities, rights and expectations of all involved parties. It explains how the provision should be interpreted and followed in practice, helping to ensure consistency in its application. By clarifying the intent and scope, it reduces the risk of misunderstandings and supports more predictable outcomes.';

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
              <Badge {...badgeStyleProps} size={size}>
                METADATA A
              </Badge>
              <span className="pl-s">
                <Badge {...badgeStyleProps} size={size}>
                  METADATA B
                </Badge>
              </span>
            </div>
          }
          headerTitleContent={showTag ? titleWithTag(cardTitle) : cardTitle}
          headerActionButtons={customHeaderActionButtons(size)}
          headerSecondaryContent={'Card subtitle or category'}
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
            {showTag ? 'Show title tag' : 'Hide title tag'}
          </Button>
        </div>
      </div>
    </div>
  );
};
