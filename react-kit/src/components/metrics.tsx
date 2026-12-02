"use client";
import { useState } from "react";
import { Button, Card, DialogTrigger } from "./base";

export type DateRange = { from: string; to: string };

export function DateRangeControl({ value, onChange }: { value: DateRange; onChange: (range: DateRange) => void }) {
  return <DialogTrigger label={`${value.from} — ${value.to}`} title="Период отчёта">{close => <DateRangeForm key={value.from + value.to} value={value} onChange={range => {onChange(range);close();}} />}</DialogTrigger>;
}

function DateRangeForm({ value, onChange }: { value: DateRange; onChange: (range: DateRange) => void }) {
  const [draft, setDraft] = useState(value);
  return <form className="dk-stack" onSubmit={event => {event.preventDefault();onChange(draft);}}>
    <label>Начало<input className="dk-field" type="date" required value={draft.from} onChange={event => setDraft({...draft,from:event.target.value})} /></label>
    <label>Конец<input className="dk-field" type="date" required min={draft.from} value={draft.to} onChange={event => setDraft({...draft,to:event.target.value})} /></label>
    <Button type="submit" variant="primary">Применить</Button>
  </form>;
}

export function MetricCard({ title, description, value, change, series }: { title: string; description?: string; value: string; change?: string; series: readonly number[] }) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  const points = series.map((number, index) => `${index * 150 / Math.max(1, series.length - 1)},${51 - 45 * (number - min) / (max - min || 1)}`).join(" ");
  return <Card title={title} description={description}><div className="dk-metric">
    <div><strong>{value}</strong>{change && <span className="dk-badge dk-success">{change}</span>}</div>
    {!!series.length && <svg aria-hidden="true" className="dk-spark" viewBox="0 0 150 56" preserveAspectRatio="none"><polygon points={`0,56 ${points} 150,56`} fill="currentColor" opacity=".12"/><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>}
  </div></Card>;
}

export type ActivityPoint = { label: string; current: number; average: number };

export function ActivityChart({ data, onExport }: { data: readonly ActivityPoint[]; onExport?: () => void }) {
  const max = Math.max(1, ...data.flatMap(point => [point.current, point.average]));
  return <Card title="Активность" description="Текущая неделя в сравнении со средней" action={onExport && <Button onClick={onExport}>Экспорт</Button>}>
    <div className="dk-chart" role="img" aria-label={data.map(point => `${point.label}: ${point.current} мин, среднее ${point.average} мин`).join("; ")}>
      {data.map(point => <div key={point.label} className="dk-chart-col" title={`${point.label}: ${point.current} / ${point.average} мин`}><div className="dk-bars">
        <i style={{height:`${100*point.current/max}%`}} /><i style={{height:`${100*point.average/max}%`}} />
      </div><span>{point.label}</span></div>)}
    </div>
    <p className="dk-caption">■ Эта неделя　<span>■ Среднее</span></p>
  </Card>;
}
