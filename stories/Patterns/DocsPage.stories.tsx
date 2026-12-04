import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, CodeBlock, Divider, Footer, Inline, InlineNotification, Link, Nav, NavItem, PageHeader, Prose, SideNav, SideNavItem, Stack, Text } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './page-patterns.css';

const meta = { title: 'Patterns/Docs page', parameters: potteryParameters('3146-5632') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
  { id: 'install', label: 'Install the package', description: 'MonoSchemes needs React 18 or later. Install it with your package manager.', file: 'Terminal', code: 'npm install @monoschemes/ui' },
  { id: 'styles', label: 'Import the styles', description: 'Import the stylesheet once, at the entry point of your app. It brings the tokens, the type scale and the light and dark themes.', file: 'main.jsx', code: 'import "@monoschemes/ui/style.css";' },
  { id: 'provider', label: 'Wrap your app', description: 'MonoSchemesProvider sets the language of the built-in labels.', file: 'App.jsx', code: 'import { MonoSchemesProvider } from "@monoschemes/ui";\n\n<MonoSchemesProvider locale="en">\n  <App />\n</MonoSchemesProvider>' },
];

function DocsNavigation() {
  return <Stack gap="lg">
    <SideNav heading="Getting started">
      <SideNavItem label="Introduction" href="/?path=/docs/start-here--start-here" />
      <SideNavItem label="Installation" href="#installation" selected />
      <SideNavItem label="Theming" href="/?path=/docs/foundations-theme--docs" />
      <SideNavItem label="Using with agents" href="/llms.txt" />
    </SideNav>
    <SideNav heading="Foundations">
      {['Text', 'Grid', 'Icons', 'Motion'].map(label =>
        <SideNavItem key={label} label={label} href={'/?path=/docs/foundations-' + label.toLowerCase() + '--docs'} />,
      )}
    </SideNav>
  </Stack>;
}

function DocsPage() {
  return <>
    <AppHeader logo={{ type: 'text', label: 'MonoSchemes' }} nav={<>
      <div className="pattern-page-desktop-nav">
        <Nav>
          <NavItem label="Docs" href="#installation" />
          <NavItem label="Components" href="/?path=/docs/actions-button--docs" />
          <NavItem label="Patterns" href="/?path=/story/patterns-app-page--example" />
        </Nav>
      </div>
      <div className="pattern-page-menu"><DocsNavigation /></div>
    </>} />
    <div className="pattern-page-shell">
      <aside className="pattern-page-aside"><DocsNavigation /></aside>
      <main className="pattern-docs-main" id="installation">
        <article>
          <Stack gap="xl">
            <PageHeader title="Installation" subtitle="Add MonoSchemes to a React project in three steps."
              breadcrumb={[{ label: 'Docs', href: '#' }, { label: 'Getting started', href: '/?path=/docs/start-here--start-here' }, { label: 'Installation' }]} />
            <Prose>
              {steps.map(({ id, label, description, file, code }, index) => (
                <section key={id} id={id}>
                  <h2>{index + 1}. {label}</h2>
                  <p>{description}</p>
                  <CodeBlock filename={file} code={code} />
                </section>
              ))}
            </Prose>
            <InlineNotification type="default" message="Building with an agent? Point it to llms.txt to help it find the right components." />
            <Divider />
            <Inline justify="between">
              <Stack gap="xs">
                <Text style="caption" tone="secondary">Previous</Text>
                <Link size="large" label="Introduction" href="/?path=/docs/start-here--start-here" />
              </Stack>
              <Stack gap="xs" align="end" className="pattern-docs-next">
                <Text style="caption" tone="secondary">Next</Text>
                <Link size="large" label="Theming" href="/?path=/docs/foundations-theme--docs" />
              </Stack>
            </Inline>
          </Stack>
        </article>
        <nav className="pattern-docs-index" aria-label="On this page">
          <Stack gap="sm">
            <Text style="overline">On this page</Text>
            {steps.map(({ id, label }) => <Link key={id} size="medium" label={label} href={'#' + id} />)}
          </Stack>
        </nav>
      </main>
    </div>
    <Footer variant="minimal" columns={null} legal="© 2026 MonoSchemes · MIT licence" />
  </>;
}

export const Example: Story = { render: () => <DocsPage />, globals: desktopViewport };
export const ExampleDark: Story = { ...Example, globals: { ...desktopViewport, theme: 'dark' } };
export const ExampleMobile: Story = { ...Example, globals: mobileViewport };
