"use client";

import { useState } from "react";

import { StaggerItem } from "@/components/composed/motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui";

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
  startHereTitle: string;
  startHereDescription: string;
  archiveTitle: string;
  archiveDescription: string;
  languageNote?: string;
};

type Filter = "all" | Format;

export function BlogFeed({
  items,
  emptyLabel,
  tabs,
  viewAllLabel,
  filterLabel,
  startHereTitle,
  startHereDescription,
  archiveTitle,
  archiveDescription,
  languageNote,
}: BlogFeedProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const featured = items.filter(({ post }) => post.featured);
  const archive = items.filter(({ post }) => !post.featured);
  const filtered =
    filter === "all"
      ? archive
      : archive.filter(({ post }) => post.format === filter);

  return (
    <div className="mt-6 flex flex-col gap-10">
      {languageNote ? (
        <p className="text-muted-foreground max-w-3xl text-sm">
          {languageNote}
        </p>
      ) : null}

      {featured.length > 0 ? (
        <section className="flex flex-col gap-5">
          <div>
            <h2 className="font-heading text-foreground text-2xl font-semibold">
              {startHereTitle}
            </h2>
            <p className="text-muted-foreground mt-1">{startHereDescription}</p>
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {featured.map(({ post, labels }, index) => (
              <StaggerItem
                key={post.slug}
                index={index}
                className="col-span-1 h-full"
              >
                <PostCard post={post} labels={labels} />
              </StaggerItem>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="flex flex-col gap-6">
        <div>
          <h2 className="font-heading text-foreground text-2xl font-semibold">
            {archiveTitle}
          </h2>
          <p className="text-muted-foreground mt-1">{archiveDescription}</p>
        </div>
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
              <TabsTrigger value="all" className="min-h-11 px-3">
                {viewAllLabel}
              </TabsTrigger>
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="min-h-11 px-3"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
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
      </section>
    </div>
  );
}
