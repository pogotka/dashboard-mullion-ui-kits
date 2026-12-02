"use client";
import { useId, useRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Button({ variant = "outline", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "outline" | "primary" | "quiet" }) {
  return <button type="button" {...props} className={`dk-button dk-${variant} ${className}`} />;
}

export function Card({ title, description, action, children }: { title: string; description?: string; action?: ReactNode; children: ReactNode }) {
  return <article className="dk-card">
    <header className="dk-card-head"><div><h3>{title}</h3>{description && <p>{description}</p>}</div>{action}</header>
    {children}
  </article>;
}

export function Avatar({ name }: { name: string }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("");
  return <span aria-hidden="true" className="dk-avatar">{initials.toUpperCase()}</span>;
}

export function DialogTrigger({ label, title, children }: { label: ReactNode; title: string; children: (close: () => void) => ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return <>
    <Button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{label}</Button>
    <dialog ref={dialog} className="dk-dialog" aria-labelledby={titleId}>
      <div className="dk-card-head"><h3 id={titleId}>{title}</h3><Button aria-label="Закрыть" onClick={() => dialog.current?.close()}>×</Button></div>
      {children(() => dialog.current?.close())}
    </dialog>
  </>;
}

export function CommandPalette({ items }: { items: readonly { label: string; href: string; keywords?: string }[] }) {
  const [query, setQuery] = useState("");
  const matches = items.filter(item => `${item.label} ${item.keywords ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <DialogTrigger label="Поиск компонентов" title="Поиск компонентов">{close => <>
    <input className="dk-field" type="search" autoFocus aria-label="Поиск по каталогу" placeholder="Например, график" value={query} onChange={event => setQuery(event.target.value)} />
    <ul className="dk-command">{matches.map(item => <li key={item.href}><a href={item.href} onClick={() => {setQuery("");close();}}>{item.label}</a></li>)}</ul>
    {!matches.length && <p role="status">Совпадений нет.</p>}
  </>}</DialogTrigger>;
}
