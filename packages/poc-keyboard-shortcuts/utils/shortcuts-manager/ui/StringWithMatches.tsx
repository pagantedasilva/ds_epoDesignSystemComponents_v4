import React from 'react';

// @ts-ignore
export const StringWithMatches: React.FC<{
  text: string;
  matches: Array<[number, number]>;
  Highlighted?: React.ElementType<any>;
}> = ({ text, matches, Highlighted = (props: any) => <span className='font-semibold bg-purple-200' {...props} /> }) => {
  if (matches.length === 0) {
    return text;
  }


  return (
    matches.reduce<React.ReactElement[]>(
      (acc, [start, end], index) => {
        const Current: React.ReactElement = <Highlighted>{text.slice(start, end + 1)}</Highlighted>;

        let BeforeItems: React.ReactElement[] = [];
        let AfterItems: React.ReactElement[] = [];
        if (index === 0 && start > 0) {
          BeforeItems = BeforeItems.concat([
            <>{text.slice(0, start)}</>
          ]);
        }

        if (index > 0) {
          // @ts-ignore
          const [_prevStart, prevEnd] = matches[index - 1];
          if (start - prevEnd > 0) {
            BeforeItems = BeforeItems.concat([
              <>{text.slice(prevEnd + 1, start)}</>
            ]);
          }
        }

        if (index === matches.length - 1 && end < text.length - 1) {
          AfterItems = [
            <>{text.slice(end + 1, text.length)}</>
          ];
        }



        return [
          ...acc,
          ...BeforeItems,
          Current,
          ...AfterItems,
        ];
      },
      []
    )
  );
};
