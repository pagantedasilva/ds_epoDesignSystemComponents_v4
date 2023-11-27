import { useStyletron } from 'baseui';
import React from 'react';
import { StyleObject } from 'src/Themes';
import { withTooltip } from './../../Utilities/hoc/withTooltip';
import * as meta from '../../meta-data.json';
import { withLayerTooltip } from '../Layer';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../Contextmenu-next';

const _type = {
    "P": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-p)",
        lineHeight: "var(--epods--line-height-p)",
    },
    "H1": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h1)",
        lineHeight: "var(--epods--line-height-h1)",
    },
    "H2": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h2)",
        lineHeight: "var(--epods--line-height-h2)",
    },
    "H3": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h3)",
        lineHeight: "var(--epods--line-height-h3)",
    },
    "H4": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base-semibold)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h4)",
        lineHeight: "var(--epods--line-height-h4)",
    },
    "H5": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base-semibold)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h5)",
        lineHeight: "var(--epods--line-height-h5)",
    },
    "H6": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base-semibold)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-h6)",
        lineHeight: "var(--epods--line-height-h6)",
    },
    "C5": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-c5)",
        lineHeight: "var(--epods--line-height-c5)",
    },
    "C5s": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-c5)",
        lineHeight: "var(--epods--line-height-c6)",
    },
    "C6": {
        fontWeight: '100',
        marginTop: '0',
        marginBottom: 'var(--epods--space-inset-m)',
        fontFamily: "var(--epods--font-base)",
        color: "var(--epods--color-text-primary)",
        fontSize: "var(--epods--font-size-c6)",
        lineHeight: "var(--epods--line-height-c6)",
    },
}

type IParagraph = {
    size?: "mini" | "compact" | "default" | "large";
    limitWidth?: boolean;
} & React.ComponentProps<'p'>

export const BaseParagraph = ({ ...props }: { styles: "P" | "C5" | "C5s" | "C6" } & IParagraph) => {
    const { className, styles, ...rest } = props;

    const [css] = useStyletron();

    return (
        <p data-epo={`epo-c6-${meta.version}`} className={`${css(_type[styles])} ${className}`} {...rest}>
            {props.children}
        </p>
    );
}

export const H1 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h1 data-epo={`epo-h1-${meta.version}`} className={`${css(_type["H1"])} ${className}`} {...rest}>
            {props.children}
        </h1>
    );
};

export const H2 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h2 data-epo={`epo-h2-${meta.version}`} className={`${css(_type["H2"])} ${className}`} {...rest}>
            {props.children}
        </h2>
    );
};

export const H3 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h3 data-epo={`epo-h3-${meta.version}`} className={`${css(_type["H3"])} ${className}`} {...rest}>
            {props.children}
        </h3>
    );
};

export const H4 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h4 data-epo={`epo-h4-${meta.version}`} className={`${css(_type["H4"])} ${className}`} {...rest}>
            {props.children}
        </h4>
    );
};

export const H5 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h5 data-epo={`epo-h5-${meta.version}`} className={`${css(_type["H5"])} ${className}`} {...rest}>
            {props.children}
        </h5>
    );
};

export const H6 = (props: IParagraph) => {
    const { className, ...rest } = props;

    const [css] = useStyletron();

    return (
        <h6 data-epo={`epo-h6-${meta.version}`} className={`${css(_type["H6"])} ${className}`} {...rest}>
            {props.children}
        </h6>
    );
};

export const P = (props: IParagraph) => {
    return (
        <BaseParagraph styles="P" {...props} />
    );
};

export const C5 = (props: IParagraph) => {
    return (
        <BaseParagraph styles="C5" {...props} />
    );
};

export const C5s = (props: IParagraph) => {
    return (
        <BaseParagraph styles="C5s" {...props} />
    );
};

export const C6 = (props: IParagraph) => {
    return (
        <BaseParagraph styles="C6" {...props} />
    );
};

export const _Paragraph = (
    props: {
        truncate?: boolean | number,
        columnWidth?: number,
        columnCount?: number,
        contextualContent?: React.ReactNode,
        paragraphRef?: any
    } & IParagraph) => {
    const { className, truncate, contextualContent, paragraphRef, ...rest } = props;
    const [css] = useStyletron();

    const sizes = (_s: typeof props.size) => {
        if (_s == "mini") {
            return { ..._type["C6"], marginBottom: 'var(--epods--space-inset-s2)', }
        }
        if (_s == "compact") {
            return { ..._type["C5"], marginBottom: 'var(--epods--space-inset-s2)', }
        }
        return _type["P"]
    }

    const setEllipsis = (lines: typeof props.truncate) => {
        return props.truncate ? {
            display: '-webkit-box',
            '-webkit-line-clamp': lines === true ? 1 : lines,
            '-webkit-box-orient': 'vertical',
            overflow: 'hidden',
        } as StyleObject : {}
    }

    const columsCount = (columnCount?: typeof props.columnCount) => {
        return columnCount ? {
            columnCount: columnCount,
            columnGap: 'var(--epods--space-inset-l)',
            columnRuleStyle: 'solid',
            columnRuleWidth: '1px',
            columnRuleColor: 'var(--epods--color-border-light)',
        } : {}
    }
    const columsWidth = (columnWidth?: typeof props.columnWidth) => {
        return columnWidth ? {
            columnWidth: columnWidth + 'px',
            columnGap: 'var(--epods--space-inset-l)',
            columnRuleStyle: 'solid',
            columnRuleWidth: '1px',
            columnRuleColor: 'var(--epods--color-border-light)',
        } : {}
    }

    const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
    function onShow() { console.log('Show'); }
    function onHide() { console.log('Hide'); }

    if (contextualContent) {

        return (
            <>
                <p data-epo={`epo-paragraph-${meta.version}`} className={`${css({
                    ...sizes(props.size),
                    ...setEllipsis(truncate),
                    ...columsCount(props.columnCount),
                    ...columsWidth(props.columnWidth),
                })} ${className}`}
                    tabIndex={0}
                    onContextMenu={onContextMenu}
                    {...rest}
                    ref={paragraphRef}>
                    {props.children}
                </p>
                <ContextMenu {...menuProps} closeOnClick>
                    <ContextMenuItem>
                        {contextualContent}
                    </ContextMenuItem>
                </ContextMenu>
            </>
        );
    }

    return (
        <p data-epo={`epo-paragraph-${meta.version}`} className={`${css({
            ...sizes(props.size),
            ...setEllipsis(truncate),
            ...columsCount(props.columnCount),
            ...columsWidth(props.columnWidth),
        })} ${className}`} {...rest} ref={paragraphRef}>
            {props.children}
        </p>
    );
};
export const Paragraph = withLayerTooltip(_Paragraph);


export const TParagraph = (props: any) => {

    let myRef = React.useRef<any>();
    const isTextClamped = () => myRef?.current?.scrollHeight > myRef?.current?.clientHeight
    const isTextTruncate = () => myRef?.current?.scrollWidth > myRef?.current?.clientWidth

    const [isTruncated, setIsTruncated] = React.useState({});

    React.useEffect(() => {
        setIsTruncated(_tt())
    }, [myRef]);


    const _tt = () => {
        if (isTextClamped() || isTextTruncate()) {
            return {
                tooltip: {
                    triggerType: "hover",
                    content: <Paragraph size={props.size} className="m-0 text-inverted">
                        {props.children}
                    </Paragraph>
                }
            }
        }
        return {}
    }

    return (
        <Paragraph
            paragraphRef={myRef}
            {...props}
            {...isTruncated} />

    )
};



export const _Label = (
    props: {
        truncate?: boolean | number
        $as?: string
    } & IParagraph & React.ComponentProps<'a'>) => {
    const { className, limitWidth = false, truncate, $as, ...rest } = props;
    const [css] = useStyletron();

    const sizes = (_s?: "mini" | "compact" | "default" | "large") => {
        if (_s == "mini") {
            return { ..._type["C6"], fontFamily: "var(--epods--font-base-semibold)", marginBottom: 'var(--epods--space-inset-s2)', }
        }
        if (_s == "compact") {
            return { ..._type["C5"], fontFamily: "var(--epods--font-base-semibold)", marginBottom: 'var(--epods--space-inset-s2)' }
        }
        if (_s == "large") {
            return { ..._type["H4"], fontFamily: "var(--epods--font-base-semibold)" }
        }
        return { ..._type["P"], fontFamily: "var(--epods--font-base-semibold)" }
    }

    const setEllipsis = (lines: typeof props.truncate) => {
        return props.truncate ? {
            display: '-webkit-box',
            '-webkit-line-clamp': lines === true ? 1 : lines,
            '-webkit-box-orient': 'vertical',
            overflow: 'hidden',
        } as StyleObject : {}
    }

    const width = (_limitWidth: typeof props.limitWidth) => {
        return _limitWidth ? { width: '480px' } : {}
    }


    return (<>
        {($as == "a")
            ?
            <a data-epo={`epo-label-${meta.version}`} className={`${css({
                ...sizes(props.size),
                ...setEllipsis(truncate),
                ...width(limitWidth),
                marginBottom: '0px'
            })} ${className}`} {...rest}>
                {props.children}
            </a>
            :
            <p data-epo={`epo-label-${meta.version}`} className={`${css({
                ...sizes(props.size),
                ...setEllipsis(truncate),
                ...width(limitWidth),
                marginBottom: '0px'
            })} ${className}`} {...rest}>
                {props.children}
            </p>
        }</>
    );
};

export const Label = withLayerTooltip(_Label);

const _Caption = (
    props: {
        truncate?: boolean | number
    } & IParagraph) => {
    const { className, limitWidth = false, truncate, ...rest } = props;
    const [css] = useStyletron();

    const sizes = (_s: typeof props.size) => {
        if (_s == "large") {
            return {
                ..._type["C5"],
                color: "var(--epods--color-text-disabled)",
                marginBottom: '0'
            }
        }
        return {
            ..._type["C6"],
            color: "var(--epods--color-text-disabled)",
            marginBottom: '0'
        }
    }

    const setEllipsis = (lines: typeof props.truncate) => {
        return props.truncate ? {
            display: '-webkit-box',
            '-webkit-line-clamp': lines === true ? 1 : lines,
            '-webkit-box-orient': 'vertical',
            overflow: 'hidden',
        } as StyleObject : {}
    }

    const width = (_limitWidth: typeof props.limitWidth) => {
        return _limitWidth ? { width: '480px' } : {}
    }

    return (
        <span data-epo={`epo-caption-${meta.version}`} className={`${css({
            ...sizes(props.size),
            ...setEllipsis(truncate),
            ...width(limitWidth)
        })} ${className}`} {...rest}>
            {props.children}
        </span>
    );
};

export const Caption = withTooltip(_Caption);