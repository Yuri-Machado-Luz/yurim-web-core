"use client";

import { useState } from "react";

import { StaggerItem } from "@/components/composed/motion/StaggerItem";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { PostCard, type PostCardLabels } from "./PostCard";
import type { Format } from "@/i18n/types";
import type { ContentMeta } from "@/lib/content";

type FormatTab = {
  value: Format;
  label: string;
};

type BlogFeedItem = {
  post: ContentMeta;
  labels: PostCardLabels;
};

type BlogFeedProps = {
  items: BlogFeedItem[];
  emptyLabel: string;
  tabs: FormatTab[];
  /** Rótulo da opção "Todos" do filtro (visível e selecionável). */
  viewAllLabel: string;
  filterLabel: string;
};

type Filter = "all" | Format;

export function BlogFeed({
  items,
  emptyLabel,
  tabs,
  viewAllLabel,
  filterLabel,
}: BlogFeedProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered =
    filter === "all"
      ? items
      : items.filter(({ post }) => post.format === filter);

  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground shrink-0 text-sm font-medium">
          {filterLabel}
        </span>
        <Tabs
          className="w-auto min-w-0"
          value={filter}
          onValueChange={(value) => setFilter(value as Filter)}
        >
          <TabsList
            variant="line"
            className="flex w-auto flex-wrap justify-start"
          >
            <TabsTrigger value="all" className="min-h-11 gap-1.5 px-3">
              {viewAllLabel}
              <span className="text-muted-foreground text-xs tabular-nums">
                {items.length}
              </span>
            </TabsTrigger>
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="min-h-11 gap-1.5 px-3"
              >
                {tab.label}
                <span className="text-muted-foreground text-xs tabular-nums">
                  {items.filter(({ post }) => post.format === tab.value).length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {filtered.length === 0 ? (
        <p className="border-border text-muted-foreground rounded-xl border px-5 py-6">
          {emptyLabel}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ post, labels }, index) => (
            <StaggerItem
              key={`${filter}-${post.slug}`}
              index={index}
              className="col-span-1 h-full"
            >
              <PostCard post={post} labels={labels} />
            </StaggerItem>
          ))}
        </ul>
      )}
    </div>
  );
}
