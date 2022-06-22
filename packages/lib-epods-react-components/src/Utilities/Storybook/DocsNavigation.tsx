
import React from 'react';
import { useStyletron } from '../../Themes';
import { MIcon, NoIcon } from '../../Components/Icon';
import { flattenTree, Label, LinkLabel, LabelArrow, LabelContainer, TreeItem } from '../../Components/Treeview';
import { TreeView } from '../../Components/Treeview';

export const home = {
    name: '',
    children: [
        {
            name: 'Home',
            icon: 'home',
        },
        {
            name: 'Getting started',
            type: 'title',
            children: [
                {
                    name: 'First steps',
                    id: 'FirstSteps',
                },
                {
                    name: 'Accessibility',
                    id: 'Accessibility',
                },
                {
                    name: 'Contribution model',
                    id: 'ContributionModel',
                },
                {
                    name: 'Installing DS library',
                    id: 'Instaltion',
                },
                {
                    name: 'Stylesheet guide',
                    id: 'Stylesheets',
                },
                {
                    name: 'Seed applications',
                    id: 'Seeds',
                },
            ],
        },
        {
            name: 'Assets',
            type: 'title',
            children: [
                {
                    name: 'Basics',
                    id: 'Basics',
                    children: [
                        { name: 'Button', id: 'Button', url: '/iframe.html?id=button--playground-lite&viewMode=docs' },
                        { name: 'ButtonGroup', id: 'ButtonGroup', url: "/iframe.html?id=button-group--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Forms',
                    children: [
                        { name: 'Table', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Information',
                    children: [
                        { name: 'Table', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Navigation',
                    children: [
                        { name: 'Table', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Overlays',
                    children: [
                        { name: 'Table', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Typography',
                    children: [
                        { name: 'Table', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
            ],
        },
        {
            name: 'Utilities',
            type: 'title',
            children: [
                {
                    name: 'Focus manager',
                },
                {
                    name: 'Styletron',
                },
                {
                    name: 'Resize detector',
                },
                {
                    name: 'Container',
                },
            ],
        },
        {
            name: 'Patterns',
            type: 'title',
            children: [
                {
                    name: 'Filters',
                    children: [
                        { name: 'Dialog', url: '/iframe.html?id=button--playground-lite&viewMode=docs' },
                        { name: 'DropdownButton', url: "/iframe.html?id=button-group--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Tables',
                    children: [
                        { name: 'Container responsive', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Layouts',
                    children: [
                        { name: 'Basic shell', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
            ],
        },
        {
            name: 'CSS framework',
            type: 'title',
            children: [
                {
                    name: 'Filters',
                    children: [
                        { name: 'Dialog', url: '/iframe.html?id=button--playground-lite&viewMode=docs' },
                        { name: 'DropdownButton', url: "/iframe.html?id=button-group--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Tables',
                    children: [
                        { name: 'Container responsive', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Utilities',
                    children: [
                        { name: 'Borders', url: "/iframe.html?id=cssframework-utilities-borders--borders&viewMode=docs" },
                        { name: 'Colors', url: "/iframe.html?id=cssframework-utilities-colors--colors&viewMode=docs" },
                        { name: 'Flex', url: "/iframe.html?id=cssframework-utilities-flex--flex&viewMode=docs" },
                        { name: 'Sizing', url: "/iframe.html?id=cssframework-utilities-sizing--sizing&viewMode=docs" },
                        { name: 'Spacing', url: "/iframe.html?id=cssframework-utilities-spacing--spacing&viewMode=docs" },
                    ],
                },
            ],
        },
        {
            name: 'Resources',
            type: 'title',
            children: [
                {
                    name: 'Filters',
                    children: [
                        { name: 'Dialog', url: '/iframe.html?id=button--playground-lite&viewMode=docs' },
                        { name: 'DropdownButton', url: "/iframe.html?id=button-group--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Tables',
                    children: [
                        { name: 'Container responsive', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
                {
                    name: 'Layouts',
                    children: [
                        { name: 'Basic shell', url: "/iframe.html?id=datatable--playground-lite&viewMode=docs" },
                    ],
                },
            ],
        }
    ]
};

export const _home = flattenTree(home);

const useLocalStorage = (storageKey: string, fallbackState: any) => {
    const [value, setValue] = React.useState(
        () => {
            return JSON.parse(localStorage.getItem(storageKey) as any) ?? fallbackState
        }
    );

    React.useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(value));
    }, [value, storageKey]);

    return [value, setValue];
};

export const LabelIcon = ({ icon }: any) => {
    return <MIcon icon={icon} size="24px" color="var(--epods--color-text-ds-blue)" className="mr-s"></MIcon>;
};

export const TitleLabel = ({ ...args }: any) => {
    const [css] = useStyletron();
    return (
        <h4
            {...args}
            data-epo="treeview-label-label"
            part="treeview-label-label"
            className={
                css({
                    flexGrow: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontFamily: 'var(--epods--font-base-semibold)',
                    fontSize: 'var(--epods--font-size-h4)',
                    lineHeight: 'var(--epods--line-heiht-h4)',
                    marginBottom: 'var(--epods--space-inset-xs)',
                    marginTop: 'var(--epods--space-inset-xs)',
                }) +
                ' ' +
                args.className
            }
        ></h4>
    );
};

const CreateTree = ({ storage, defaultS, defaultE, data, reset, onChange }: any) => {
    const [selected, setSelected] = useLocalStorage(`epods-docs-${storage}-page-selected`, defaultS);
    const [expanded, setExapnded] = useLocalStorage(`epods-docs-${storage}-page-expanded`, defaultE);
    const [value, setValue] = React.useState("");

    return (
        <TreeView
            data={data}
            className="basic"
            defaultSelectedIds={selected}
            defaultExpandedIds={expanded}
            aria-label="basic example tree"

            onSelect={({ treeState, element, isSelected, ...rest }) => {
                if (element.url && value != element.name) {
                    console.log("GUARDO", element.name, element.url, (element.url))
                    setSelected([...treeState.selectedIds]);
                    setExapnded([...treeState.expandedIds]);
                    setValue(element.name)
                }
            }}
            nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => {
                return (
                    <TreeItem {...getNodeProps()} size="compact"
                        className={`p-s ${element.type == "title" ? 'bg my-s border-right-0 border-light' : ''}`}>
                        <LabelContainer>
                            {isBranch && <LabelArrow isOpen={isExpanded} isBranch={isBranch} />}
                            {/* {!isBranch && element.icon && <NoIcon icon={element.icon} />} */}
                            {element.icon && <LabelIcon icon={element.icon} />}
                            {element.type == "title"
                                ? <TitleLabel className={!isBranch && element.icon ? "ml-s text-primary" : "text-primary"} href={element.url}>{element.name}</TitleLabel>
                                : value != element.name && element.url
                                    ? <LinkLabel className={!isBranch && element.icon ? "ml-s " : ""}
                                        href={element.url}>
                                        {element.name}
                                    </LinkLabel>
                                    : <Label className={!isBranch && element.icon ? "ml-s text-primary" : "text-primary"}>
                                        {element.name}
                                    </Label>
                            }
                        </LabelContainer>
                    </TreeItem>
                )
            }}
        />)
}

export const TreeElement = () => {
    return (
        <>
            <CreateTree
                storage="home"
                defaultS={[1]}
                defaultE={[]}
                data={_home}
            />
        </>
    );
};