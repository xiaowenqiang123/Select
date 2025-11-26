import type { Meta, StoryObj } from '@storybook/react';
import { InfiniteSelect } from './InfiniteSelect';

type Story = StoryObj<typeof InfiniteSelect>;

const TOTAL = 123;
const ALL_ITEMS = Array.from({ length: TOTAL }, (_, i) => {
  const id = (i + 1).toString().padStart(3, '0');
  return { value: `item-${id}`, label: `项目 ${id}` };
});

const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

async function mockFetchPage({ cursor, pageSize, search }: { cursor: string | null; pageSize: number; search: string }) {
  await sleep(500);

  const filtered = search
    ? ALL_ITEMS.filter((opt) => opt.label.includes(search) || opt.value.includes(search))
    : ALL_ITEMS;

  let startIndex = 0;
  if (cursor) {
    const idx = filtered.findIndex((opt) => opt.value === cursor);
    startIndex = idx >= 0 ? idx + 1 : 0;
  }

  const slice = filtered.slice(startIndex, startIndex + pageSize);
  const lastItem = slice[slice.length - 1];
  const nextCursor = slice.length < pageSize || !lastItem ? null : lastItem.value;

  return {
    items: slice,
    nextCursor,
  };
}

const meta: Meta<typeof InfiniteSelect> = {
  title: 'Ant Design/InfiniteSelect',
  component: InfiniteSelect,
  parameters: {
    docs: {
      description: {
        component:
          '使用 @tanstack/react-query 的 useInfiniteQuery 与 AntD Select 组件实现的滚动加载下拉框，支持单选、多选、默认值与搜索。',
      },
    },
  },
};
export default meta;

export const 单选滚动加载: Story = {
  args: {
    placeholder: '滚动加载（单选）',
    allowClear: true,
    style: { width: 320 },
    pageSize: 20,
    fetchPage: mockFetchPage,
    defaultValue: 'item-001',
  },
};

export const 多选滚动加载: Story = {
  args: {
    mode: 'multiple',
    placeholder: '滚动加载（多选）',
    allowClear: true,
    style: { width: 360 },
    pageSize: 30,
    fetchPage: mockFetchPage,
    defaultValue: ['item-002', 'item-003'],
  },
};

export const 自定义下拉渲染_单选: Story = {
  args: {
    placeholder: '自定义下拉渲染（单选）',
    allowClear: true,
    style: { width: 360 },
    pageSize: 20,
    fetchPage: mockFetchPage,
    defaultValue: 'item-005',
    dropdownRender: (menu, { scrollProps, isFetchingNextPage, hasNextPage, fetchNextPage, options }) => (
      <div>
        <div style={{ padding: 8, borderBottom: '1px solid #f0f0f0' }}>
          可选项数量：{options.length}
        </div>
        <div {...scrollProps}>
          {menu}
          {isFetchingNextPage && (
            <div style={{ padding: 8, textAlign: 'center' }}>加载中...</div>
          )}
        </div>
        <div style={{ padding: 8, borderTop: '1px solid #f0f0f0', textAlign: 'center' }}>
          {hasNextPage ? (
            <a onClick={() => fetchNextPage()}>点击加载更多</a>
          ) : (
            <span>已全部加载</span>
          )}
        </div>
      </div>
    ),
  },
};

export const 自定义下拉渲染_多选: Story = {
  args: {
    mode: 'multiple',
    placeholder: '自定义下拉渲染（多选）',
    allowClear: true,
    style: { width: 420 },
    pageSize: 30,
    fetchPage: mockFetchPage,
    defaultValue: ['item-002', 'item-003'],
    dropdownRender: (menu, { scrollProps, isFetchingNextPage, hasNextPage, fetchNextPage }) => (
      <div>
        <div style={{ padding: 8, background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
          请选择多个项目（支持滚动加载）
        </div>
        <div {...scrollProps}>
          {menu}
          {isFetchingNextPage && (
            <div style={{ padding: 8, textAlign: 'center' }}>加载中...</div>
          )}
        </div>
        <div style={{ padding: 8, borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
          <span>提示：靠近底部自动加载更多</span>
          {hasNextPage && (
            <a onClick={() => fetchNextPage()}>手动加载更多</a>
          )}
        </div>
      </div>
    ),
  },
};

export const 自定义菜单_单选: Story = {
  args: {
    placeholder: '自定义菜单（单选）',
    allowClear: true,
    style: { width: 360 },
    pageSize: 20,
    fetchPage: mockFetchPage,
    defaultValue: 'item-005',
    menuRender: (menu, { isFetchingNextPage, hasNextPage, fetchNextPage }) => (
      <div>
        <div style={{ padding: 8, borderBottom: '1px solid #f0f0f0' }}>
          自定义菜单头部：支持插入说明、筛选项等
        </div>
        {menu}
        <div style={{ padding: 8, borderTop: '1px solid #f0f0f0', textAlign: 'center' }}>
          {isFetchingNextPage ? (
            <span>加载中...</span>
          ) : hasNextPage ? (
            <a onClick={() => fetchNextPage()}>点击加载更多</a>
          ) : (
            <span>已全部加载</span>
          )}
        </div>
      </div>
    ),
  },
};

export const 自定义菜单_多选: Story = {
  args: {
    mode: 'multiple',
    placeholder: '自定义菜单（多选）',
    allowClear: true,
    style: { width: 420 },
    pageSize: 30,
    fetchPage: mockFetchPage,
    defaultValue: ['item-002', 'item-003'],
    menuRender: (menu) => (
      <div>
        <div style={{ padding: 8, background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
          自定义菜单：在菜单上方增加提示（多选）
        </div>
        {menu}
      </div>
    ),
  },
};