"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Textarea,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export const CONTACT_TYPES = ["job", "project", "other"] as const;
export type ContactType = (typeof CONTACT_TYPES)[number];

export type ContactFormValues = {
  name: string;
  email: string;
  type: ContactType;
  message: string;
  _hp?: string;
};

export type ContactFormLabels = {
  name: string;
  email: string;
  type: string;
  typeOptions: Record<ContactType, string>;
  message: string;
  submit: string;
  success: string;
  error: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  messagePlaceholder?: string;
  privacy?: string;
  errors: {
    name: string;
    email: string;
    type: string;
    message: string;
  };
};

type ContactFormProps = {
  labels: ContactFormLabels;
  onSubmit: (values: ContactFormValues) => Promise<void> | void;
  compact?: boolean;
  defaultType?: ContactType;
};

export function ContactForm({
  labels,
  onSubmit,
  compact = false,
  defaultType = "other",
}: ContactFormProps) {
  const [sent, setSent] = useState(false);

  // Mensagens de erro vêm dos rótulos: sem isso o zod vaza o padrão
  // em inglês no formulário em português (e vice-versa).
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, labels.errors.name),
        email: z.string().email(labels.errors.email),
        type: z.enum(CONTACT_TYPES, { message: labels.errors.type }),
        message: z.string().min(10, labels.errors.message),
        _hp: z.string().max(0).optional(),
      }),
    [labels.errors],
  );

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      type: defaultType,
      message: "",
      _hp: "",
    },
  });

  async function handleSubmit(values: ContactFormValues) {
    try {
      await onSubmit(values);
      toast.success(labels.success);
      setSent(true);
      form.reset({ ...values, name: "", email: "", message: "", _hp: "" });
    } catch {
      setSent(false);
      toast.error(labels.error);
    }
  }

  const itemClass = compact ? "gap-1.5" : "pb-2";

  return (
    <Form {...form}>
      <form
        className={cn(
          "surface-glass card-glow-subtle border-border/60 flex w-full flex-col rounded-2xl border",
          compact ? "gap-2.5 p-4 sm:p-5" : "gap-4 p-6 sm:p-8",
        )}
        onSubmit={form.handleSubmit(handleSubmit)}
        noValidate
      >
        <FormField
          control={form.control}
          name="_hp"
          render={({ field }) => (
            <FormItem className="hidden" aria-hidden="true">
              <FormLabel>Website</FormLabel>
              <FormControl>
                <Input tabIndex={-1} autoComplete="off" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <FormLabel>{labels.type}</FormLabel>
              <FormControl>
                <select
                  {...field}
                  className="bg-input/50 border-input focus-visible:border-ring focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-destructive h-11 w-full min-w-0 rounded-3xl border px-3 py-1 text-base transition-[color,box-shadow,background-color] outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm [&>option]:bg-neutral-900"
                >
                  {CONTACT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {labels.typeOptions[type]}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <FormLabel>{labels.name}</FormLabel>
              <FormControl>
                <Input
                  autoComplete="name"
                  className="h-11 w-full"
                  placeholder={labels.namePlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <FormLabel>{labels.email}</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  autoComplete="email"
                  className="h-11 w-full"
                  placeholder={labels.emailPlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <FormLabel>{labels.message}</FormLabel>
              <FormControl>
                <Textarea
                  rows={compact ? 4 : 5}
                  className={cn("w-full", compact && "min-h-24")}
                  placeholder={labels.messagePlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="min-h-11 w-full self-center sm:w-auto"
        >
          {labels.submit}
        </Button>

        {sent ? (
          <p
            role="status"
            className="text-foreground text-center text-sm font-medium"
          >
            {labels.success}
          </p>
        ) : null}

        {labels.privacy ? (
          <p className="text-muted-foreground text-center text-xs leading-relaxed">
            {labels.privacy}
          </p>
        ) : null}
      </form>
    </Form>
  );
}
