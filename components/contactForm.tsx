'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';

import { sendContactForm } from '@/app/contact/actions';
import { TurnstileWidget } from '@/components/turnstileWidget';
import {
  type ContactErrors,
  type ContactState,
  type ContactTextKey,
  type ContactValues,
} from '@/lib/contact';

type FieldProps = {
  name: ContactTextKey;
  label: string;
  required?: boolean;
  values?: ContactValues;
  errors?: ContactErrors;
  multiline?: boolean;
  type?: 'text' | 'email';
  autoComplete?: string;
};

const fieldClassName =
  'w-full rounded-frame border bg-card/90 px-4 py-3 text-body text-text outline-primary focus-visible:outline-2 border-border aria-invalid:border-error';

const Field = ({
  name,
  label,
  required = false,
  values,
  errors,
  multiline = false,
  type = 'text',
  autoComplete,
}: FieldProps) => {
  const id = `contact-${name}`;
  const error = errors?.[name];
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    defaultValue: values?.[name],
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline gap-2">
        {label}
        {required && <span className="text-small text-text-sub">必須</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={8} className={`${fieldClassName} min-h-40`} />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          className={`${fieldClassName} min-h-12`}
        />
      )}
      {error && (
        <p id={errorId} className="text-small text-error">
          {error}
        </p>
      )}
    </div>
  );
};

type Props = {
  siteKey?: string;
};

const initialState: ContactState = { status: 'idle' };

export const ContactForm = ({ siteKey }: Props) => {
  const [state, formAction, pending] = useActionState(sendContactForm, initialState);
  const [wantsReply, setWantsReply] = useState(false);

  if (state.status === 'sent') {
    return (
      <div role="status" className="flex flex-col gap-4">
        <p>送信しました。ありがとうございます。</p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center self-start text-primary-text underline underline-offset-4"
        >
          トップへ戻る
        </Link>
      </div>
    );
  }

  const values = state.status === 'idle' ? undefined : state.values;
  const errors = state.status === 'invalid' ? state.errors : undefined;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <Field name="name" label="名前" values={values} errors={errors} autoComplete="name" />
      <Field name="body" label="内容" required values={values} errors={errors} multiline />
      <label className="flex min-h-12 cursor-pointer items-center gap-3 self-start">
        <input
          type="checkbox"
          name="wantsReply"
          checked={wantsReply}
          onChange={(event) => setWantsReply(event.target.checked)}
          className="size-5 cursor-pointer accent-primary"
        />
        お返事が必要な場合はチェックしてください
      </label>
      {wantsReply && (
        <Field
          name="email"
          label="メールアドレス"
          required
          values={values}
          errors={errors}
          type="email"
          autoComplete="email"
        />
      )}
      {siteKey && (
        <TurnstileWidget siteKey={siteKey} resetSignal={state.status === 'failed' ? state : null} />
      )}
      {state.status === 'failed' && (
        <p role="alert" className="text-error">
          送れませんでした。時間をおいてもう一度お試しください。
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center self-center rounded-full border border-glass-line/60 bg-primary/94 px-8 text-on-primary shadow-button disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? '送信しています…' : '送信'}
      </button>
      <Link
        href="/"
        className="-mt-2 inline-flex min-h-11 items-center self-center text-primary-text underline underline-offset-4"
      >
        トップへ戻る
      </Link>
    </form>
  );
};
