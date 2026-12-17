"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { easeOut, springReveal, springSoft, staggerDelay } from "@/lib/motion";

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
  const reduceMotion = useReducedMotion();
  // Entrada escalonada só na primeira exibição; trocar o filtro não repete.
  const [entered, setEntered] = useState(false);

  const filtered =
    filter === "all"
      ? items
      : items.filter(({ post }) => post.format === filter);

  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: viewAllLabel, count: items.length },
    ...tabs.map((tab) => ({
      ...tab,
      count: items.filter(({ post }) => post.format === tab.value).length,
    })),
  ];

  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground shrink-0 text-sm font-medium">
          {filterLabel}
        </span>
        <Tabs
          className="w-auto min-w-0"
          value={filter}
          onValueChange={(value) => {
            setEntered(true);
            setFilter(value as Filter);
          }}
        >
          <TabsList
            variant="line"
            className="flex w-auto flex-wrap justify-start"
          >
            {options.map((option) => (
              <TabsTrigger
                key={option.value}
                value={option.value}
                className="min-h-11 gap-1.5 px-3"
              >
                {option.label}
                <span className="text-muted-foreground text-xs tabular-nums">
                  {option.count}
                </span>
                {filter === option.value ? (
                  reduceMotion ? (
                    <span
                      aria-hidden
                      className="bg-primary absolute inset-x-3 bottom-1 h-0.5 rounded-full"
                    />
                  ) : (
                    <motion.span
                      aria-hidden
                      layoutId="blog-filter-indicator"
                      transition={springSoft}
                      className="bg-primary absolute inset-x-3 bottom-1 h-0.5 rounded-full"
                    />
                  )
                ) : null}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {filtered.length === 0 ? (
        reduceMotion ? (
          <p className="border-border text-muted-foreground rounded-xl border px-5 py-6">
            {emptyLabel}
          </p>
        ) : (
          <motion.p
            className="border-border text-muted-foreground rounded-xl border px-5 py-6"
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={easeOut}
          >
            {emptyLabel}
          </motion.p>
        )
      ) : reduceMotion ? (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ post, labels }) => (
            <li key={post.slug} className="col-span-1 h-full">
              <PostCard post={post} labels={labels} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map(({ post, labels }, index) => (
              <motion.li
                key={post.slug}
                layout
                className="col-span-1 h-full"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{
                  y: 8,
                  opacity: 0,
                  transition: { ...easeOut, duration: 0.25 },
                }}
                transition={{
                  ...springReveal,
                  delay: entered ? 0 : 0.08 + staggerDelay(index),
                }}
              >
                <PostCard post={post} labels={labels} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
