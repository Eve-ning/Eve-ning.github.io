export type NavSubItem = {
    href: string;
    name: string;
};

export type NavItem = {
    name: string;
    href?: string;
    external?: boolean;
    dropdown?: boolean;
    items?: NavSubItem[];
};

export const NAV_ITEMS: NavItem[] = [
    {href: "/", name: "Home"},
    {href: "/gallery/", name: "Gallery"},
    {href: "/blog/", name: "Blog"},
    {
        name: "Career",
        dropdown: true,
        items: [
            {href: "/projects/frmodel/", name: "FRModel"},
        ],
    },
    {
        name: "VSRG",
        dropdown: true,
        items: [
            {href: "/vsrg/pattern/", name: "Patterns"},
            {href: "/vsrg/express/", name: "Express"},
        ],
    },
];
