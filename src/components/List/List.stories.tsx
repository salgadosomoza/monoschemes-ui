import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { List, ListItem } from '.';

const meta = {
  title: 'Data display/List',
  component: List,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/dfbKlfg75bTxikXMn7b2M9/MonoSchemes-Drafts?node-id=66-3180' },
  },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectItems: Story = {
  args: {
    children: [
      ['Kitchen tiles', 'Ordered from Cerámica Sur', '12 Dec'],
      ['Bathroom fittings', 'Waiting for quote', '—'],
      ['Living room paint', 'Two coats, matte white', 'Done'],
    ].map(([title, description, meta]) => (
      <ListItem key={title} title={title} description={description} meta={meta}
        action={<Button iconOnly iconLeft="dots" size="sm" variant="tertiary" label={`Actions for ${title}`} />} />
    )),
  },
};
