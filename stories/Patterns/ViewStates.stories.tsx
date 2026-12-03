import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Card, Container, EmptyState, Skeleton, Text, Stack } from '../../src/components';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';
import './recipe-layout.css';

const meta = { title: 'Patterns/View states', parameters: patternParameters('2718-3615') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
type State = 'loading' | 'empty' | 'error';

function ViewStates({ state }: { state?: State }) {
  const samples = {
    loading: <Stack role="status" aria-label="Loading projects">{Array.from({ length: 3 }, (_, index) => <Skeleton key={index} />)}</Stack>,
    empty: <EmptyState icon="box" title="No projects yet" description="Create the first one to start tracking hours and deliveries." actions={<Button label="Create project" />} />,
    error: <EmptyState icon="alert-circle" iconTone="error" title="Projects could not be loaded" description="Check your connection and try again." actions={<Button variant="secondary" label="Try again" />} />,
  };
  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} />
      <Container className="recipe-body">
        <Stack gap="lg">
          <Text as="h1" style="h3">Projects</Text>
          {state ? samples[state] : (
            <div className="recipe-states">
              {(['loading', 'empty', 'error'] as const).map(key => (
                <Card key={key}><Text style="overline">{key}</Text>{samples[key]}</Card>
              ))}
            </div>
          )}
        </Stack>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <ViewStates />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const MobileLoading: Story = { render: () => <ViewStates state="loading" />, globals: mobileViewport };
export const MobileEmpty: Story = { render: () => <ViewStates state="empty" />, globals: mobileViewport };
export const MobileError: Story = { render: () => <ViewStates state="error" />, globals: mobileViewport };
