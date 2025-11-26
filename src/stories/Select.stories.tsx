import type { Meta, StoryObj } from '@storybook/react';
import { Select } from 'antd';

const meta: Meta<typeof Select> = {
  title: 'Ant Design/Select',
  component: Select,
  parameters: {
    docs: {
      description: {
        component: '基于 Ant Design Select 的示例：单选、多选、以及设置默认值的使用方式。',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const options = [
  { value: 'apple', label: '苹果' },
  { value: 'banana', label: '香蕉' },
  { value: 'orange', label: '橙子' },
  { value: 'grape', label: '葡萄' },
];

export const 单选: Story = {
  args: {
    options,
    placeholder: '请选择一个水果',
    allowClear: true,
    style: { width: 240 },
  },
};

export const 多选: Story = {
  args: {
    mode: 'multiple',
    options,
    placeholder: '请选择多个水果',
    allowClear: true,
    style: { width: 320 },
  },
};

export const 默认值_单选: Story = {
  args: {
    options,
    defaultValue: 'banana',
    placeholder: '默认值：香蕉',
    allowClear: true,
    style: { width: 240 },
  },
};

export const 默认值_多选: Story = {
  args: {
    mode: 'multiple',
    options,
    defaultValue: ['apple', 'orange'],
    placeholder: '默认值：苹果、橙子',
    allowClear: true,
    style: { width: 320 },
  },
};