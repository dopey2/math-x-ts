// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const path = require('path');
const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: 'Math-x-ts',
    tagline: 'An extensive math lib written in typescript ',
    url: 'https://your-docusaurus-test-site.com',
    baseUrl: '/',
    onBrokenLinks: 'throw',
    onBrokenMarkdownLinks: 'warn',
    favicon: 'img/favicon.ico',
    organizationName: 'https://github.com/dopey2',
    projectName: 'math-x-ts',

    plugins: [
        // Load the library from its source, so changes to it show up in the live example without a build.
        // "expressions-v2" is the engine in src2, the live example can switch between the two
        () => ({
            name: 'math-x-ts-expressions-source',
            configureWebpack: () => ({
                resolve: {
                    alias: {
                        '@math-x-ts/expressions': path.resolve(__dirname, '../expressions/src'),
                        '@math-x-ts/expressions-v2': path.resolve(__dirname, '../expressions/src2'),
                    },
                },
            }),
        })
    ],

    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    sidebarPath: require.resolve('./sidebars.js'),
                    editUrl: 'https://github.com/dopey2/math-x-ts',
                    remarkPlugins: [require('mdx-mermaid')],
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            })
        ]
    ],

    themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
        navbar: {
            title: 'Math-x-ts',
            logo: {
                alt: 'My Site Logo',
                src: 'img/logo.png',
            },
            items: [
                {
                    type: 'doc',
                    docId: 'intro',
                    position: 'left',
                    label: 'Tutorial',
                },
                {
                    href: 'https://github.com/dopey2/math-x-ts',
                    label: 'GitHub',
                    position: 'right',
                }
            ],
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Docs',
                    items: [
                        {
                            label: 'Tutorial',
                            to: '/docs/intro',
                        }
                    ],
                },
                {
                    title: 'Community',
                    items: [
                        {
                            label: 'Stack Overflow',
                            href: 'https://stackoverflow.com/questions/tagged/math-x-ts',
                        }
                    ],
                },
                {
                    title: 'More',
                    items: [
                        {
                            label: 'GitHub',
                            href: 'https://github.com/dopey2/math-x-ts',
                        },
                        {
                            label: 'Credit',
                            href: '/credit',
                        }
                    ],
                }
            ],
            copyright: `Copyright © ${new Date().getFullYear()} @math-x-ts. Built with Docusaurus.`,
        },
        prism: {
            theme: lightCodeTheme,
            darkTheme: darkCodeTheme,
        },
    }),
};

module.exports = config;
