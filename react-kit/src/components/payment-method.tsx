"use client";
import { useId, useState } from "react";
import { Button, Card } from "./base";

export type PaymentMethod = "card" | "paypal" | "apple";
export type PaymentMethodSelection = { method: PaymentMethod; makeDefault: boolean };
const methods = [{id:"card",label:"Карта"},{id:"paypal",label:"PayPal"},{id:"apple",label:"Apple Pay"}] as const;

export function PaymentMethodForm({ onSubmit, cardFields }: { onSubmit: (selection: PaymentMethodSelection) => void; cardFields?: React.ReactNode }) {
  const [method,setMethod] = useState<PaymentMethod>("card");
  const name = useId();
  return <Card title="Способ оплаты" description="Выберите способ и подтвердите настройки">
    <form className="dk-stack" onSubmit={event => {event.preventDefault();onSubmit({method,makeDefault:new FormData(event.currentTarget).has("default")});}}>
      <fieldset className="dk-methods"><legend className="dk-visually-hidden">Способ оплаты</legend>{methods.map(item => <label key={item.id}>
        <input type="radio" name={name} checked={method===item.id} onChange={() => setMethod(item.id)} /><span>{item.label}</span>
      </label>)}</fieldset>
      {method==="card" && cardFields}
      <label className="dk-check"><input name="default" type="checkbox" /> Сделать способом по умолчанию</label>
      <Button type="submit" variant="primary">Продолжить</Button>
    </form>
  </Card>;
}
