import React from 'react';

import { useStyletron } from 'styletron-react';
import { TButton } from '../../../Button';
import { MIcon } from '../../../Icon';
import { filtersWrapperStyles, feedBackBgWrapper, panelHeaderH2Styles } from './styles';

import { Truncated } from '../../../Typography';

type InsertClauseProps = {
  //defines size of panel
  size?: 'compact' | 'mini';
  //title of the header
  title?: React.ReactNode;
  //callback fucn to close panel
  onClose?: () => void;
  //container for the filters
  filtersContainer?: React.ReactNode;
  //container for displying information and tags under filters;
  filterResultsContainer?: React.ReactNode;
  //container for action elements above cards list;
  actionItemsContainer?: React.ReactNode;
  //container for feedBack message will be rendered at the end of the card list;
  feedBack: React.ReactNode;
  //determine to show FeedBack message or not
  showFeedBack: boolean;
  children: React.ReactNode;
};

type noResultsViewProps = {
  icon?: React.ReactNode;
  title?: React.ReactNode;
  content: React.ReactNode;
};
export const InsertClausePanel = (props: InsertClauseProps) => {
  const {
    title,
    size = 'compact',
    filtersContainer,
    filterResultsContainer,
    actionItemsContainer,
    children,
    showFeedBack,
    feedBack,
    onClose,
  } = props;

  const [css] = useStyletron();
  const noResultsView = ({ icon, title, content }: noResultsViewProps) => (
    <div className="my-m2 px-0 text-center">
      <div className="mb-s3">{icon || <MIcon icon="not_interested" size="small" />}</div>
      <div className="c5">{title}</div>
      <div className="c6 mt-m1">{content}</div>
    </div>
  );

  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);

  return (
    <div id="panel_body" className="h-100 d-flex flex-column" style={{ width: '506px' }}>
      <div id="panel_header" className="d-flex justify-content-between gap-s py-s px-m1 border-bottom border-light">
        <Truncated id="panel_title" className="my-0">
          <h2 className={`my-0 ${css(panelHeaderH2Styles)}`}>{title}</h2>
        </Truncated>
        <TButton
          tooltip={{ content: 'Close panel' }}
          iconAfter="close"
          theme="tertiary-phantom"
          onClick={onClose}
          hideLabel
          aria-label="close panel"
        />
      </div>
      <div
        id="panel_filters"
        className={`${css(filtersWrapperStyles(size))} d-flex align-items-center flex-wrap gap-s px-s`}
      >
        {filtersContainer}
      </div>
      <div id="filters_results" className="d-flex justify-content-start align-items-center px-s pb-s">
        {filterResultsContainer}
      </div>
      <div
        id="inner_content"
        className="py-s3 px-s flex-fill d-flex flex-column position-relative bg-canvas"
        // allow the flex child to shrink below its content height so the cards list can scroll
        style={{ minHeight: 0 }}
      >
        <div id="action_items_wrapper" className="d-flex justify-content-between mb-s3">
          {actionItemsContainer}
        </div>
        <div
          id="cards"
          className="d-flex flex-column gap-s overflow-auto flex-fill"
          // allow the scroll container to shrink within the flex column instead of forcing its full content height
          style={{ minHeight: 0 }}
        >
          {hasChildren
            ? children
            : noResultsView({
                title: 'No results found',
                content: 'Try adjusting your filters or adding a new item.',
              })}
        </div>
        {showFeedBack && (
          <div
            className={`${css(feedBackBgWrapper)} position-absolute d-flex justify-content-center align-items-center`}
          >
            {feedBack}
          </div>
        )}
      </div>
    </div>
  );
};
