import React, { useMemo, useState } from "react";
import { Select } from "antd";
import { useInfiniteQuery } from "@tanstack/react-query";

type Option = { value: string; label: string };

export interface InfiniteSelectProps {
  mode?: "multiple";
  placeholder?: string;
  allowClear?: boolean;
  style?: React.CSSProperties;
  defaultValue?: string | string[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  pageSize?: number;
  showSearch?: boolean;
  fetchPage: (params: {
    cursor: string | null;
    pageSize: number;
    search: string;
  }) => Promise<{
    items: Option[];
    nextCursor: string | null;
  }>;
  dropdownRender?: (
    menu: React.ReactNode,
    helpers: {
      scrollProps: React.HTMLAttributes<HTMLDivElement>;
      isLoading: boolean;
      isFetchingNextPage: boolean;
      hasNextPage: boolean;
      fetchNextPage: () => void;
      options: Option[];
    }
  ) => React.ReactNode;
  menuRender?: (
    menu: React.ReactNode,
    helpers: {
      scrollProps: React.HTMLAttributes<HTMLDivElement>;
      isLoading: boolean;
      isFetchingNextPage: boolean;
      hasNextPage: boolean;
      fetchNextPage: () => void;
      options: { value: string; label: string }[];
    }
  ) => React.ReactNode;
}
// 关于搜搜还有优化的地方
//1. 使用useDefferdValue 防抖搜索 或者使用rxjs switchMap

export const InfiniteSelect: React.FC<InfiniteSelectProps> = ({
  mode,
  placeholder,
  allowClear = true,
  style,
  defaultValue,
  value,
  onChange,
  pageSize = 20,
  showSearch = true,
  fetchPage,
  menuRender,
}) => {
  const [search, setSearch] = useState("");

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery<
      { items: { value: string; label: string }[]; nextCursor: string | null },
      unknown,
      { items: { value: string; label: string }[]; nextCursor: string | null },
      [string, string, number],
      string | null
    >({
      queryKey: ["infinite-select", search, pageSize] as [
        string,
        string,
        number
      ],
      initialPageParam: null as string | null,
      getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
      queryFn: ({ pageParam }) =>
        fetchPage({ cursor: pageParam ?? null, pageSize, search }),
      staleTime: 30_000,
    });

  const options: { value: string; label: string }[] = useMemo(() => {
    return (data?.pages ?? []).flatMap((p) => p.items);
  }, [data]);

  const scrollProps = {
    style: { maxHeight: 240, overflow: "auto" } as React.CSSProperties,
    onScroll: (e: React.UIEvent<HTMLDivElement>) => {
      const target = e.currentTarget;
      const nearBottom =
        target.scrollTop + target.clientHeight >= target.scrollHeight - 16;
      if (nearBottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  };

  return (
    <Select
      mode={mode}
      options={options}
      placeholder={placeholder}
      allowClear={allowClear}
      style={style}
      defaultValue={defaultValue as any}
      value={value as any}
      onChange={onChange as any}
      showSearch={showSearch}
      onSearch={(val) => setSearch(val)}
      loading={isLoading || isFetchingNextPage}
      notFoundContent={isLoading ? "加载中..." : "没有数据"}
      popupRender={(menu) => {
        const renderedMenu = menuRender
          ? menuRender(menu, {
              scrollProps,
              isLoading,
              isFetchingNextPage,
              hasNextPage,
              fetchNextPage,
              options,
            })
          : menu;

        return (
          <div {...scrollProps}>
            {renderedMenu}
            {isFetchingNextPage && (
              <div style={{ padding: 8, textAlign: "center" }}>加载中...</div>
            )}
          </div>
        );
      }}
    />
  );
};
