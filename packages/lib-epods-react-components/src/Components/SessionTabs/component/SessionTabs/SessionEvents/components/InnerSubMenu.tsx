/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';
import React from 'react';

import { IFilters, SessionEventTypes, TMarkerEntry } from '../SessionEvents.types';

import Filters from './Filters';
import TextChunks from './TextChunks';
import Markers from './Markers';

const headerCss = css`
  font-size: var(--epods--font-size-h5);
  color: var(--epods--color-grey-950);
  margin-top: var(--epods--font-size-p);
  font-weight: 600;
`;

const valueCss = css`
  color: var(--epods--color-grey-950);
`;

interface InnerSubMenuProps {
  type: SessionEventTypes;
  content: {
    filters?: IFilters;
    markers?: {
      data: TMarkerEntry[] | null;
    };
    queryId?: string;
    publicationNumber?: string;
    numberCount?: number;
    text?: string[];
  };
}
const testId = 'inner-submenu';
const InnerSubMenu = (props: InnerSubMenuProps) => {
  const { type, content } = props;
  if (!content?.markers?.data) {
    return null;
  }
  const isSimilaritySearch = type === SessionEventTypes.SEARCHTYPE_SIMILARITY;
  const isNumberOfDocsVisible = [
    SessionEventTypes.SEARCHTYPE_DRAWER,
    SessionEventTypes.SEARCHTYPE_COMBI,
    SessionEventTypes.SEARCHTYPE_ENHANCED_COMBI,
    SessionEventTypes.SEARCHTYPE_DDOC,
    SessionEventTypes.SEARCHTYPE_SELECTION,
  ].includes(type);
  const isFiltersVisible =
    type !== SessionEventTypes.SEARCHTYPE_SIMILARITY &&
    content.filters &&
    Object.keys(content.filters).length;
  return (
    <>
      <div
        css={[headerCss, { marginTop: '0' }]}
        data-testid={`${testId}-query`}
      >{`Query ${content.queryId}`}</div>
      {!isSimilaritySearch && <Markers markers={content.markers.data} queryId={content.queryId} />}
      {isNumberOfDocsVisible && (
        <>
          <div css={headerCss} data-testid={`${testId}-count-title`}>
            Count
          </div>
          <div>
            Number of docs:{' '}
            <span css={valueCss} data-testid={`${testId}-count-value`}>
              {content.numberCount}
            </span>
          </div>
        </>
      )}
      {!!isFiltersVisible && (
        <>
          <div css={headerCss} data-testid={`${testId}-active-filters-title`}>
            Active Filters
          </div>
          <Filters filters={content.filters} />
        </>
      )}
      {isSimilaritySearch && <TextChunks chunks={content} />}
    </>
  );
};

export default InnerSubMenu;
