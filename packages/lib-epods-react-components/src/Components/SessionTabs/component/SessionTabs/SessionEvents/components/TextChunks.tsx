/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';
import React from 'react';

const chunkCss = css`
  div:not(:first-of-type) {
    margin-top: var(--epods--font-size-p);
  }
`;

const chunkValueCss = css`
  color: var(--epods--color-grey-950);
`;

interface Props {
  chunks: {
    text?: string[];
  };
}
const testId = 'inner-submenu-text';

const TextChunks = (props: Props) => {
  const data = props.chunks.text ?? [];
  return (
    <div css={[chunkCss]} data-testid={testId}>
      {data?.map((chunk, index) => {
        return (
          <div key={`text_chunk_${index}`}>
            <span data-testid={`${testId}-index}`}>Chunk {index + 1}: </span>
            <span css={chunkValueCss} data-testid={`${testId}-value}`}>
              {chunk}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default TextChunks;
