import React from 'react';
import { Link } from '@epo/epods-react-components/lib/Components/Link';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';

interface LinkifyTextProps {
  text: string;
}

export const LinkifyText: React.FC<LinkifyTextProps> = ({ text }) => {
  const [css]: any = useStyletron();

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return (
    <>
      {parts.map((part, index) =>
        urlRegex.test(part) ? (
          <Link
            href={part}
            key={index}
            className={`linkify-text ${css({
              maxWidth: 'fit-content',
            })}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </Link>
        ) : (
          part
        )
      )}
    </>
  );
};
