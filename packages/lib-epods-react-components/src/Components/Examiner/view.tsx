import React from 'react';
import { avatarStyles, nameStyles, rootStyles } from './styles';
import { StyleObject } from 'styletron-react';
import { Tooltip } from '../Tooltip';
import { Container } from '../../Lib/Container';
import { useStyletron } from '../../Themes';
import { ExaminerProps } from '.';

const Avatar = ({
  code,
  avatarProps = { className: '' },
  ...props
}: { code?: string; avatarProps?: any } & Omit<React.ComponentProps<'div'>, 'ref'>) => {
  const { className, ...restAvatarProps } = avatarProps;
  const [css] = useStyletron();

  return (
    <div {...restAvatarProps} className={`${className} ${css(avatarStyles as StyleObject)}`}>
      {code && code.toUpperCase()}
    </div>
  );
};

type NameProps = {
  nameProps?: any;
  truncateOnIntervals?: boolean;
  refreshInterval?: number;
  truncateOnSignal?: any;
  clampHeight?: number;
  clampLine?: number;
  tooltipDelay?: number;
  letterBreak?: boolean;
} & Omit<React.ComponentProps<'p'>, 'ref'>;

const Name = ({
  children,
  nameProps = { className: '' },
  truncateOnIntervals = false,
  truncateOnSignal,
  clampHeight = 40,
  clampLine = 2,
  tooltipDelay = 1000,
  refreshInterval = 2000,
  letterBreak = false,
  ...props
}: NameProps) => {
  const { className, ...restNameProps } = nameProps;
  const [css] = useStyletron();

  let myRef = React.createRef<any>();
  let intervalID;

  const BASE_OFFSET_HEIGHT = clampHeight; //2 lines of text
  const elementToAdd = '...';
  const [isTruncated, setIsTruncated] = React.useState(false);

  const getTextAndLength = (nodeObj, text: string | null = null) => {
    if (nodeObj === null) {
      return {};
    }
    return {
      text: text && text !== null ? (text as string).trim() : nodeObj.textContent?.trim(),
      length: text && text !== null ? (text as string).trim().length : nodeObj.textContent?.trim()?.length,
    };
  };

  const truncateTextToFit = (nodeObj, textAndLength) => {
    if (isEmptyObject(textAndLength)) {
      return false;
    }
    for (let index = textAndLength.length; index > 1; index--) {
      let slicedString = textAndLength.text.slice(0, index);
      let _isTextFitsOnGivenLine = isTextFitsOnGivenLine(
        slicedString,
        nodeObj,
        textAndLength.length == slicedString.length
      );
      if (_isTextFitsOnGivenLine.break) {
        return _isTextFitsOnGivenLine.isTruncated;
      }
    }
    return false;
  };

  const isTextClamped = (nodeObj) => nodeObj?.scrollHeight > BASE_OFFSET_HEIGHT;
  const isTextTruncate = (nodeObj) => nodeObj?.scrollWidth > nodeObj?.clientWidth;

  const isTextFitsOnGivenLine = (slicedString, nodeObj, isFullText) => {
    nodeObj.textContent = isFullText ? slicedString : slicedString + elementToAdd;
    return {
      break: !isTextClamped(nodeObj) && !isTextTruncate(nodeObj),
      isTruncated: !isFullText,
    };
  };

  const isEmptyObject = (obj) => {
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        return false;
      }
    }
    return true;
  };

  const truncateText = () => {
    if (myRef.current) {
      const headlineTextObj = myRef.current.children[0];
      if (headlineTextObj !== null) {
        const headlineTextAndLength = getTextAndLength(headlineTextObj, children as string);
        setIsTruncated(truncateTextToFit(headlineTextObj, headlineTextAndLength));
      }
    }
  };

  React.useEffect(() => {
    if (truncateOnIntervals || truncateOnSignal) {
      truncateText();
    }
  }, [truncateOnIntervals, truncateOnSignal]);

  React.useEffect(() => {
    intervalID && clearInterval(intervalID);
    if (truncateOnIntervals) {
      intervalID = setInterval(() => {
        truncateText();
      }, refreshInterval);
    }
    if (truncateOnSignal) {
      truncateText();
    }
  }, [myRef, truncateOnSignal]);

  return (
    <div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden' })}>
      {(truncateOnIntervals || truncateOnSignal) && isTruncated ? (
        <Tooltip
          content={isTruncated ? children : undefined}
          placement="auto"
          triggerType="hover"
          ignoreBoundary
          onMouseEnterDelay={1500}
        >
          <p
            {...restNameProps}
            className={`${className} ${css(
              nameStyles(truncateOnIntervals || truncateOnSignal, letterBreak, clampLine) as StyleObject
            )}`}
            tabIndex={0}
          >
            {children}
          </p>
        </Tooltip>
      ) : (
        <p
          {...restNameProps}
          className={`${className} ${css(
            nameStyles(truncateOnIntervals || truncateOnSignal, letterBreak, clampLine) as StyleObject
          )}`}
        >
          {children}
        </p>
      )}
    </div>
  );
};

export const View = (
  {
    code,
    name,
    avatarProps,
    nameProps,
    className,
    truncateOnResize,
    truncateOnSignal,
    truncateOnIntervals,
    clampHeight,
    clampLine,
    tooltipDelay,
    refreshInterval,
    letterBreak,
    ...props
  }: ExaminerProps,
  ref: any
) => {
  const [css] = useStyletron();
  const [resizeSignal, setResizeSignal] = React.useState(false);

  return (
    <div className={`${className} ${css(rootStyles as StyleObject)}`} ref={ref}>
      {truncateOnResize && (
        <Container
          skipOnMount={true}
          refreshRate={refreshInterval}
          className={`${css(rootStyles as StyleObject)}`}
          onChange={(data) => {
            console.log(data);
            setResizeSignal(data);
          }}
        >
          <Avatar avatarProps={avatarProps} code={code} />
          <Name
            {...nameProps}
            truncateOnIntervals={truncateOnIntervals}
            clampHeight={clampHeight}
            clampLine={clampLine}
            tooltipDelay={tooltipDelay}
            refreshInterval={refreshInterval}
            letterBreak={letterBreak}
            truncateOnSignal={truncateOnSignal || resizeSignal}
          >
            {name}
          </Name>
        </Container>
      )}
      {!truncateOnResize && (
        <>
          <Avatar avatarProps={avatarProps} code={code} />
          <Name
            {...nameProps}
            truncateOnIntervals={truncateOnIntervals}
            clampHeight={clampHeight}
            clampLine={clampLine}
            tooltipDelay={tooltipDelay}
            refreshInterval={refreshInterval}
            letterBreak={letterBreak}
            truncateOnSignal={truncateOnSignal}
          >
            {name}
          </Name>
        </>
      )}
    </div>
  );
};
