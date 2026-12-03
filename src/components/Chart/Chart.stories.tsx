import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart, LineChart } from '.';

const meta = {
  title: 'Data display/Charts',
  component: BarChart,
  subcomponents: { LineChart },
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/dfbKlfg75bTxikXMn7b2M9/MonoSchemes-Drafts?node-id=66-3322' },
  },
} satisfies Meta<typeof BarChart>;
export default meta;
type Story = StoryObj<typeof meta>;
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const HoursPerDay: Story = {
  args: { title: 'Hours per day', data: [5, 9, 7, 12, 8].map((value, index) => ({ label: weekdays[index], value })) },
};

export const Tasks: StoryObj<typeof LineChart> = {
  render: args => <LineChart {...args} />,
  args: {
    title: 'Tasks done vs planned',
    series: [
      { name: 'done', points: [1, 4, 5, 10, 12].map((y, index) => ({ x: weekdays[index], y })) },
      { name: 'planned', style: 'dashed', points: [3, 6, 9, 12, 14].map((y, index) => ({ x: weekdays[index], y })) },
    ],
  },
};
