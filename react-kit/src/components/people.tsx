"use client";
import { useState } from "react";
import { Avatar, Button, Card, DialogTrigger } from "./base";

export type TeamMember = { id: string; name: string; email: string; role: string };

export function TeamMembers({ members, roles, onRoleChange, onInvite }: { members: readonly TeamMember[]; roles: readonly string[]; onRoleChange: (id: string, role: string) => void; onInvite?: (email: string) => void }) {
  return <Card title="Участники" description={`С доступом: ${members.length}`} action={onInvite && <DialogTrigger label="Пригласить" title="Пригласить участника">{close => <form className="dk-stack" onSubmit={event => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    onInvite(email);
    event.currentTarget.reset();
    close();
  }}><label>Email<input className="dk-field" name="email" type="email" required autoFocus /></label><Button variant="primary" type="submit">Добавить</Button></form>}</DialogTrigger>}>
    <ul className="dk-people">{members.map(member => <li key={member.id}>
      <div className="dk-person"><Avatar name={member.name} /><div><strong>{member.name}</strong><small>{member.email}</small></div></div>
      <DialogTrigger label={member.role} title={`Роль: ${member.name}`}>{close => <div className="dk-stack">{roles.map(role => <Button key={role} aria-pressed={role===member.role} onClick={() => {onRoleChange(member.id,role);close();}}>{role}</Button>)}</div>}</DialogTrigger>
    </li>)}</ul>
  </Card>;
}

export type ChatMessage = { id: string; text: string; own?: boolean };

export function ChatCard({ name, description, messages, onSend }: { name: string; description?: string; messages: readonly ChatMessage[]; onSend: (text: string) => void }) {
  const [text,setText] = useState("");
  return <Card title={name} description={description} action={<Avatar name={name} />}>
    <div className="dk-chat" role="log" aria-label="Переписка">{messages.map(message => <p key={message.id} className={message.own ? "dk-own" : ""}>{message.text}</p>)}</div>
    <form className="dk-toolbar" onSubmit={event => {event.preventDefault();if(text.trim()){onSend(text.trim());setText("");}}}>
      <input className="dk-field" aria-label="Сообщение" placeholder="Ваше сообщение" value={text} onChange={event => setText(event.target.value)} />
      <Button type="submit" variant="primary" disabled={!text.trim()}>Отправить</Button>
    </form>
  </Card>;
}
