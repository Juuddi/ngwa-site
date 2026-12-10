'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { TRAP_FIELD } from '@/lib/inquiry';

// Building blocks shared by the inquiry forms (brand, local, share-your-spot).

const Hint = ({ children }: { children?: string }) =>
  children ? <span className="font-normal text-muted-foreground">({children})</span> : null;

// The card around a form. Once `done` is set it shows that message in place of the fields; `mailApp` adds the
// reminder to hit send, for when the inquiry was handed to the visitor's mail app instead of being sent here.
export function FormCard({
  onSubmit,
  submit,
  done,
  mailApp,
  error,
  children,
}: {
  onSubmit: (data: FormData) => void | Promise<void>;
  submit: string;
  done?: string;
  mailApp?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  const [sending, setSending] = useState(false);

  if (done) {
    return (
      <div aria-live="polite" className="flex flex-col gap-3 rounded-[2rem] bg-card p-7 ring-1 ring-border md:p-10">
        <p className="font-heading text-3xl leading-tight">{done}</p>
        {mailApp && (
          <p className="text-muted-foreground">
            Your email app should have opened with your message ready to go. Hit send to finish.
          </p>
        )}
      </div>
    );
  }
  return (
    <form
      onSubmit={async e => {
        e.preventDefault();
        setSending(true);
        await onSubmit(new FormData(e.currentTarget));
        setSending(false);
      }}
      className="rounded-[2rem] bg-card p-7 ring-1 ring-border md:p-10"
    >
      <FieldGroup>
        {children}
        {/* Bot trap: hidden from people and assistive tech, but bots that fill every field give themselves away. */}
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="xl" disabled={sending}>
            {sending ? 'Sending…' : submit}
          </Button>
          <p aria-live="polite" className="text-sm text-destructive">
            {error}
          </p>
        </div>
      </FieldGroup>
    </form>
  );
}

type FieldProps = { id: string; label: string; hint?: string };

export function TextField({ id, label, hint, ...props }: FieldProps & React.ComponentProps<typeof Input>) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label} <Hint>{hint}</Hint>
      </FieldLabel>
      <Input id={id} name={id} className="h-11" {...props} />
    </Field>
  );
}

export function TextAreaField({ id, label, hint, ...props }: FieldProps & React.ComponentProps<typeof Textarea>) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label} <Hint>{hint}</Hint>
      </FieldLabel>
      <Textarea id={id} name={id} rows={4} {...props} />
    </Field>
  );
}

// Single choice. Controlled, because the forms show or hide fields based on the answer.
export function RadioField({
  id,
  label,
  options,
  value,
  onValueChange,
}: FieldProps & { options: readonly string[]; value: string; onValueChange: (value: string) => void }) {
  return (
    <FieldSet>
      <FieldLegend variant="label">{label}</FieldLegend>
      <RadioGroup value={value} onValueChange={v => onValueChange(v as string)}>
        {options.map((option, i) => (
          <Field key={option} orientation="horizontal">
            <RadioGroupItem value={option} id={`${id}-${i}`} />
            <FieldLabel htmlFor={`${id}-${i}`} className="font-normal">
              {option}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

// Multiple choice. Read the picks with `data.getAll(id)`.
export function CheckboxField({ id, label, hint, options }: FieldProps & { options: readonly string[] }) {
  return (
    <FieldSet>
      <FieldLegend variant="label">
        {label} <Hint>{hint}</Hint>
      </FieldLegend>
      <FieldGroup className="gap-2">
        {options.map((option, i) => (
          <Field key={option} orientation="horizontal">
            <Checkbox id={`${id}-${i}`} name={id} value={option} />
            <FieldLabel htmlFor={`${id}-${i}`} className="font-normal">
              {option}
            </FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
  );
}
