"use client";
import { useState } from "react";
import { Avatar, Button, Card, DialogTrigger } from "./base";

export type PaymentStatus = "success" | "pending" | "failed";
export type Payment = { id: string; customer: string; email: string; amount: number; status: PaymentStatus };
const statusLabels: Record<PaymentStatus,string> = {success:"Оплачен",pending:"В обработке",failed:"Отклонён"};

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <span className={`dk-badge dk-${status}`}>{statusLabels[status]}</span>;
}

export function PaymentsTable({ items, pageSize = 4, locale = "ru-RU", currency = "RUB", onViewAll }: { items: readonly Payment[]; pageSize?: number; locale?: string; currency?: string; onViewAll?: () => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<PaymentStatus | "">("");
  const [page, setPage] = useState(0);
  const size = Math.max(1, Math.floor(pageSize));
  const filtered = items.filter(item => (!status || item.status === status) && `${item.customer} ${item.email}`.toLowerCase().includes(query.trim().toLowerCase()));
  const currentPage = Math.min(page, Math.max(0, Math.ceil(filtered.length / size) - 1));
  const offset = currentPage * size;
  const format = new Intl.NumberFormat(locale,{style:"currency",currency});
  const filters = ["","success","pending","failed"] as const;
  return <Card title="Последние платежи" action={onViewAll && <Button onClick={onViewAll}>Все платежи</Button>}>
    <div className="dk-toolbar">
      <input className="dk-field" type="search" aria-label="Поиск платежей" placeholder="Имя или email" value={query} onChange={event => {setQuery(event.target.value);setPage(0);}} />
      <div className="dk-actions" role="group" aria-label="Статус платежа">{filters.map(filter => <Button key={filter} aria-pressed={status === filter} onClick={() => {setStatus(filter);setPage(0);}}>{filter ? statusLabels[filter] : "Все"}</Button>)}</div>
    </div>
    <div className="dk-table-wrap" tabIndex={0} role="region" aria-label="Платежи"><table><thead><tr>{["Клиент","Email","Сумма","Статус","Детали"].map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
      <tbody>{filtered.slice(offset,offset+size).map(item => <tr key={item.id}>
        <td><span className="dk-person"><Avatar name={item.customer} />{item.customer}</span></td><td>{item.email}</td><td>{format.format(item.amount)}</td><td><PaymentBadge status={item.status} /></td>
        <td><DialogTrigger label={`Платёж ${item.id}`} title={`Платёж ${item.id}`}>{() => <div className="dk-stack"><p>{item.customer} · {item.email}</p><p>{format.format(item.amount)}</p><p><PaymentBadge status={item.status} /></p></div>}</DialogTrigger></td>
      </tr>)}{!filtered.length && <tr><td colSpan={5}>Платежи не найдены.</td></tr>}</tbody>
    </table></div>
    <footer className="dk-toolbar"><span aria-live="polite">{filtered.length ? `${offset+1}–${Math.min(offset+size,filtered.length)} из ${filtered.length}` : "0 платежей"}</span><div className="dk-actions"><Button aria-label="Предыдущая страница" disabled={!currentPage} onClick={() => setPage(currentPage-1)}>←</Button><Button aria-label="Следующая страница" disabled={offset+size>=filtered.length} onClick={() => setPage(currentPage+1)}>→</Button></div></footer>
  </Card>;
}
