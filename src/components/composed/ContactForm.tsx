"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle, TriangleAlert } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_LIMITS,
  CONTACT_TYPES,
  createContactSchema,
  type ContactErrorMessages,
  type ContactFormValues,
  type ContactType,
} from "@/lib/contact-schema";
import { easeOut, staggerDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";

export { CONTACT_TYPES };
export type { ContactFormValues, ContactType };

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
  errors: ContactErrorMessages;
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
  const reduceMotion = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  // Mensagens de erro vêm dos rótulos: sem isso o zod vaza o padrão
  // em inglês no formulário em português (e vice-versa). O schema é
  // o mesmo do servidor (src/lib/contact-schema.ts).
  const schema = useMemo(
    () => createContactSchema(labels.errors),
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
    setSent(false);
    setFailed(false);
    try {
      await onSubmit(values);
      setSent(true);
      form.reset({ ...values, name: "", email: "", message: "", _hp: "" });
    } catch {
      setFailed(true);
    }
  }

  // Foco explícito no primeiro campo com erro, na ordem visual do
  // formulário (o foco automático do react-hook-form segue a ordem
  // de registro, que nem sempre é a que a pessoa vê).
  function handleInvalid(errors: typeof form.formState.errors) {
    const order = ["type", "name", "email", "message"] as const;
    const first = order.find((field) => errors[field]);
    if (first) form.setFocus(first);
  }

  const itemClass = compact ? "gap-1.5" : "pb-2";

  // Entrada escalonada dos campos, uma vez só.
  const fieldMotion = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: 16, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { ...easeOut, duration: 0.4, delay: staggerDelay(index) },
        };

  return (
    <Form {...form}>
      <form
        className={cn(
          "surface-glass card-glow-subtle border-border/60 flex w-full flex-col rounded-2xl border",
          compact ? "gap-2.5 p-4 sm:p-5" : "gap-4 p-6 sm:p-8",
        )}
        onSubmit={form.handleSubmit(handleSubmit, handleInvalid)}
        aria-busy={form.formState.isSubmitting}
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

        <motion.div {...fieldMotion(0)}>
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem className={itemClass}>
                <FormLabel>
                  {labels.type}
                  <span aria-hidden="true" className="text-primary-text">
                    *
                  </span>
                </FormLabel>
                <FormControl>
                  <select
                    required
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
        </motion.div>

        <motion.div {...fieldMotion(1)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className={itemClass}>
                <FormLabel>
                  {labels.name}
                  <span aria-hidden="true" className="text-primary-text">
                    *
                  </span>
                </FormLabel>
                <FormControl>
                  <Input
                    required
                    autoComplete="name"
                    maxLength={CONTACT_LIMITS.name.max}
                    className="h-11 w-full"
                    placeholder={labels.namePlaceholder}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div {...fieldMotion(2)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className={itemClass}>
                <FormLabel>
                  {labels.email}
                  <span aria-hidden="true" className="text-primary-text">
                    *
                  </span>
                </FormLabel>
                <FormControl>
                  <Input
                    required
                    type="email"
                    autoComplete="email"
                    maxLength={CONTACT_LIMITS.email.max}
                    className="h-11 w-full"
                    placeholder={labels.emailPlaceholder}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div {...fieldMotion(3)}>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className={itemClass}>
                <FormLabel>
                  {labels.message}
                  <span aria-hidden="true" className="text-primary-text">
                    *
                  </span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    required
                    rows={compact ? 4 : 5}
                    maxLength={CONTACT_LIMITS.message.max}
                    className={cn("w-full", compact && "min-h-24")}
                    placeholder={labels.messagePlaceholder}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </motion.div>

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="min-h-11 w-full self-center sm:w-auto"
        >
          {form.formState.isSubmitting ? (
            <LoaderCircle
              className="size-4 animate-spin motion-reduce:animate-none"
              aria-hidden
            />
          ) : null}
          {labels.submit}
        </Button>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.p
              key="sent"
              role="status"
              className="text-foreground flex items-center justify-center gap-2 text-center text-sm font-medium"
              initial={reduceMotion ? false : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={easeOut}
            >
              <CheckCircle2 className="text-primary-text size-4" aria-hidden />
              {labels.success}
            </motion.p>
          ) : failed ? (
            <motion.p
              key="failed"
              role="alert"
              className="text-destructive flex items-center justify-center gap-2 text-center text-sm font-medium"
              initial={reduceMotion ? false : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={easeOut}
            >
              <TriangleAlert className="size-4" aria-hidden />
              {labels.error}
            </motion.p>
          ) : null}
        </AnimatePresence>

        {labels.privacy ? (
          <p className="text-muted-foreground text-center text-xs leading-relaxed">
            {labels.privacy}
          </p>
        ) : null}
      </form>
    </Form>
  );
}
