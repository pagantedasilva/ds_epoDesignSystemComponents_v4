import React, { useCallback, useMemo, useState, useRef, useEffect } from 'react';
import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Badge } from '../../Badge';
import { Button, TButton } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { Feedback } from '../../Feedback';
import { Input } from '../../Input';
import { Select } from '../../Select';
import { Tag } from '../../Tag';
import { InsertClausePanel } from './InsertClausePanel/index';
import { InsertCard } from './InsertCard';
import { cardData } from './insertCardMocData';
import { badgeStyleProps } from './config/badgeStyleProps';

export default {
  title: 'Product Patterns/Drafter',

  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <ArgsTable story={PRIMARY_STORY} />
          <Primary />
        </div>
      ),
    },
  },

  argTypes: {
    size: {
      control: { type: 'radio' },
      options: ['compact', 'mini'],
      description: 'Controls the size variant of the panel',
      defaultValue: 'compact',
    },
  },
};

const getButtonOverrides = (size = 'compact') => {
  return {
    BaseButton: {
      style: {
        minWidth: undefined,
        width: `var(--epods--button-${size}-height)`,
      },
    },
  };
};

export const InsertClausePattern = ({ ...args }) => {
  const [searchValue, setSearchValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const [feedBackProps, setFeedBackProps] = useState({ text: 'Content inserted succesfully' });
  const [showFeedBack, setShowFeedBack] = useState(false);
  const searchInput = useRef<HTMLInputElement | null>(null);

  const handleFeedBack = (type: 'error' | 'info') => {
    const next = {
      multiline: true,
      displayTitleOnTooltip: true,
      text:
        type === 'error'
          ? 'Use error feedback to explain problems and guide users towards a solution.'
          : 'Use information feedback to indicate action status and results clearly.',
      theme: type === 'error' ? 'negative' : 'info',
    };
    setFeedBackProps(next);
    setShowFeedBack(true);
  };

  const highlightText = (text: string, search: string) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <strong key={i} style={{ fontWeight: 'var(--epods--text-strong-font-weight)' }}>
          {part}
        </strong>
      ) : (
        part
      )
    );
  };

  // build dropdown options
  const categoryOptions = useMemo(() => {
    const categories = Array.from(new Set(cardData.map((card) => card.secondaryContent.text)));
    return categories.map((text) => ({ label: text, id: text }));
  }, []);

  // filter cards
  const filteredCards = useMemo(() => {
    const search = searchValue.toLowerCase();
    return cardData.filter((card) => {
      const matchesSearch = card.title.toLowerCase().includes(search) || card.content.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory.length === 0 || selectedCategory.some((sel) => sel.id === card.secondaryContent.text);

      return matchesSearch && matchesCategory;
    });
  }, [cardData, searchValue, selectedCategory]);

  const totalCards = filteredCards.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [filteredCards.length]);

  // handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, cardIndex: number) => {
      let nextIndex: number | null = null;

      switch (e.key) {
        case 'ArrowDown':
          if (cardIndex < totalCards - 1) nextIndex = cardIndex + 1;
          break;

        case 'ArrowUp':
          if (cardIndex > 0) nextIndex = cardIndex - 1;
          break;

        case 'Home':
          nextIndex = 0;
          break;

        case 'End':
          nextIndex = totalCards - 1;
          break;

        default:
          return;
      }

      if (nextIndex === null) return;

      e.preventDefault();

      setActiveIndex(nextIndex);

      requestAnimationFrame(() => {
        const nextCard = document.querySelector(`[data-card-index="${nextIndex}"]`) as HTMLElement | null;

        nextCard?.focus();
      });
    },
    [totalCards]
  );

  return (
    <div className="d-flex gap-xl">
      <div id="controll_buttons" className="d-flex flex-column gap-s">
        <Button onClick={() => handleFeedBack('info')}>Show info feedback</Button>
        <Button onClick={() => handleFeedBack('error')}>Show error feedback</Button>
      </div>
      <div style={{ height: '85vh' }}>
        <InsertClausePanel
          size={args.size}
          title="Panel title"
          filtersContainer={
            <>
              <div style={{ width: '250px' }}>
                <Input
                  ref={searchInput}
                  aria-label="search content"
                  size={args.size}
                  iconBefore="search"
                  placeholder="Search (/)"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
              <div style={{ width: '222px' }}>
                <Select
                  aria-label="search category"
                  size={args.size}
                  options={categoryOptions}
                  value={selectedCategory}
                  placeholder="Select category"
                  onChange={(params) => setSelectedCategory([...params.value])}
                  clearable
                />
              </div>
            </>
          }
          filterResultsContainer={
            <div className="d-flex align-items-center" aria-live="polite" aria-atomic="true">
              <div className="pr-s">
                {`${filteredCards.length} ${filteredCards.length > 1 ? 'results' : 'result'}${
                  selectedCategory.length > 0 ? ' in' : ''
                }`}
              </div>
              <div>
                {selectedCategory.length > 0 && (
                  <Tag
                    onActionKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setSelectedCategory([]);
                        e.preventDefault();
                        searchInput.current?.focus();
                      }
                    }}
                    onActionClick={() => setSelectedCategory([])}
                  >
                    {selectedCategory[0]?.label}
                  </Tag>
                )}
              </div>
            </div>
          }
          feedBack={showFeedBack ? <Feedback {...feedBackProps} /> : null}
          showFeedBack={showFeedBack}
          actionItemsContainer={
            <>
              <div id="left_action_buttons">
                <ButtonGroup size={args.size} theme="tertiary">
                  <TButton
                    overrides={getButtonOverrides(args.size)}
                    iconAfter="arrow_split"
                    aria-label="expand panel"
                    tooltip={{ content: 'Expand panel' }}
                  />
                  <TButton
                    overrides={getButtonOverrides(args.size)}
                    iconAfter="arrow_join"
                    aria-label="collapse panel"
                    tooltip={{ content: 'Collapse panel' }}
                  />
                </ButtonGroup>
              </div>
              <div id="right_action_buttons" className="d-flex gap-s">
                <Button size={args.size} theme="tertiary">
                  Button 1
                </Button>
                <Button size={args.size} theme="tertiary">
                  Button 2
                </Button>
              </div>
            </>
          }
        >
          {filteredCards.map((card, index) => (
            <div key={card.id}>
              <InsertCard
                data-card-index={index}
                focusable={index === activeIndex}
                size={args.size}
                onKeyDown={(e) => handleKeyDown(e, index)}
                footer={
                  <div>
                    <Badge {...badgeStyleProps} size={args.size}>
                      METADATA A
                    </Badge>
                    <span className="pl-s">
                      <Badge {...badgeStyleProps} size={args.size}>
                        METADATA B
                      </Badge>
                    </span>
                  </div>
                }
                headerTitleContent={card.title}
                headerActionButtons={
                  <ButtonGroup size={args.size} theme="secondary">
                    <TButton
                      size={args.size}
                      overrides={getButtonOverrides(args.size)}
                      iconAfter="playlist_add"
                      aria-label="insert card"
                      tooltip={{ content: 'Insert card' }}
                    />
                    <TButton
                      size={args.size}
                      overrides={getButtonOverrides(args.size)}
                      iconAfter="mode_edit"
                      aria-label="edit card"
                      tooltip={{ content: 'Edit card' }}
                    />
                  </ButtonGroup>
                }
                headerSecondaryContent={
                  <div className="d-flex align-items-center">
                    {card.secondaryContent.text}
                    <span className="ml-s">•</span>
                    <span className="ml-s">
                      <Badge {...badgeStyleProps} size={args.size}>
                        {card.secondaryContent.category}
                      </Badge>
                    </span>
                  </div>
                }
              >
                {highlightText(card.content, searchValue)}
              </InsertCard>
            </div>
          ))}
        </InsertClausePanel>
      </div>
    </div>
  );
};
