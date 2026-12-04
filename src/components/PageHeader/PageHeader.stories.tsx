import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Tag } from '../Tag';
import { Text } from '../Text';
import { PageHeader } from '.';

const meta = {
  title: 'Navigation/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=3118-1912' },
    viewport: { options: { mobile375: { name: '375 px', styles: { width: '375px', height: '812px' } } } },
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Detail: Story = {
  args: {
    title: 'Kitchen renovation',
    subtitle: 'Track the renovation and its upcoming work.',
    breadcrumb: [{ label: 'Home', href: '#' }, { label: 'Projects', href: '#projects' }, { label: 'Kitchen renovation' }],
    meta: <><Tag type="subtle" size="sm" label="In progress" /><Text style="body-2">Due 18 Dec 2026</Text></>,
    actions: <><Button size="sm" variant="secondary" label="Edit" /><Button size="sm" label="Mark as delivered" /></>,
  },
};

export const TitleOnly: Story = { args: { title: 'Projects' } };
export const Mobile: Story = {
  ...Detail,
  globals: { viewport: { value: 'mobile375', isRotated: false } },
  parameters: { design: { ...meta.parameters.design, url: meta.parameters.design.url.replace('3118-1912', '3154-1147') } },
  play: ({ canvasElement }) => {
    const title = canvasElement.querySelector('header h1');
    if (title?.textContent !== Detail.args?.title) throw new Error('The mobile title must retain its h1 semantics.');
  },
};
