import React from 'react';
import { useStyletron } from '../../../Themes';

/**
 * onClick & href ?
 * @param onClickEpoLogo
 */
function Logo({ onClickEpoLogo, targetUrl, srcPath }: any) {
    const [css]: any = useStyletron();

    const onClick = (event: MouseEvent) => {
        if (onClickEpoLogo) {
            onClickEpoLogo(event);
        }
    };

    return (
        <a
            className={css({display: 'block', height: '100%'})}
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={targetUrl}
            aria-label={targetUrl}
            onClick={(event: any) => onClick(event)}
        >
            <img src={srcPath} alt="Logo of the European Patent Office" 
            className={css({width: 'auto', height: '100%'})} />
        </a>
    );
};

export default Logo;