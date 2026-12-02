import { useState } from "react";
import { createRoot } from "react-dom/client";
import { ActivityChart, Button, ChatCard, CommandPalette, DateRangeControl, MetricCard, PaymentMethodForm, PaymentsTable, TeamMembers } from "./components";
import type { ChatMessage, DateRange, Payment, TeamMember } from "./components";
import "./components/styles.css";
import "./preview.css";

const payments: Payment[] = [
  {id:"1042",customer:"Анна Климова",email:"anna@example.com",amount:12400,status:"success"},
  {id:"1043",customer:"Лев Миронов",email:"lev@example.com",amount:8250,status:"pending"},
  {id:"1044",customer:"Ирина Котова",email:"irina@example.com",amount:5300,status:"success"},
  {id:"1045",customer:"Олег Фомин",email:"oleg@example.com",amount:2900,status:"failed"},
  {id:"1046",customer:"Мила Белова",email:"mila@example.com",amount:6800,status:"success"},
];
const members: TeamMember[] = [
  {id:"m1",name:"Анна Климова",email:"anna@example.com",role:"Администратор"},
  {id:"m2",name:"Лев Миронов",email:"lev@example.com",role:"Редактор"},
];
const activity = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map((label,index) => ({label,current:[31,58,43,65,56,40,52][index],average:[25,32,31,42,37,29,39][index]}));
const sections = [{label:"Обзор",href:"#overview",keywords:"график метрики"}, {label:"Платежи",href:"#payments",keywords:"таблица фильтр"}, {label:"Команда и чат",href:"#people"}, {label:"Способ оплаты",href:"#method",keywords:"форма"}];
const initialRange = {from:"2026-11-01",to:"2026-11-30"};
function downloadCsv(filename: string, lines: string[]) {
  const url = URL.createObjectURL(new Blob(["\uFEFF"+lines.join("\n")],{type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
function Preview() {
  const [range,setRange] = useState<DateRange>(initialRange);
  const [team,setTeam] = useState(members);
  const [messages,setMessages] = useState<ChatMessage[]>([{id:"intro",text:"Здравствуйте! Чем помочь?"},{id:"reply",text:"Где найти статус платежа?",own:true},{id:"answer",text:"Откройте таблицу и выберите нужную запись."}]);
  const [showAll,setShowAll] = useState(false);
  const [nav,setNav] = useState(true);
  const [note,setNote] = useState("");
  const days = Math.min(30,Math.max(1,1+Math.round((Date.parse(range.to)-Date.parse(range.from))/86400000)));
  return <div className="dk-root preview">
    <header className="preview-top"><div><a href="#overview" className="preview-brand"><span>◈</span> Dashboard Components</a><div className="dk-actions"><Button aria-expanded={nav} aria-controls="sections" onClick={() => setNav(!nav)}>Разделы</Button><CommandPalette items={sections} /></div></div></header>
    <div className={`preview-layout ${nav?"":"preview-full"}`}>
      <nav id="sections" hidden={!nav} aria-label="Каталог"><strong>КАТАЛОГ</strong>{sections.map(section => <a key={section.href} href={section.href}>{section.label}</a>)}</nav>
      <main>
        <div className="preview-hero"><p>Библиотека React-компонентов</p><h1>Компоненты<br/>дашборда</h1><code>React · TypeScript · CSS</code></div>
        <section id="overview"><div className="preview-heading"><h2>Обзор</h2><DateRangeControl value={range} onChange={setRange} /></div>
          <div className="preview-grid">
            <MetricCard title="Подписчики" description="Новые за выбранный период" value={`+${(days*154).toLocaleString("ru-RU")}`} change="+16,4%" series={[14,17,15,23,21,30,28,34]} />
            <MetricCard title="Выручка" description="За выбранный период" value={`${(days*42820).toLocaleString("ru-RU")} ₽`} change="+12,8%" series={[4,8,7,14,12,22,18,26]} />
          </div>
        </section>
        <section id="payments"><div className="preview-heading"><h2>Платежи</h2></div><PaymentsTable items={payments} pageSize={showAll?payments.length:3} onViewAll={showAll?undefined:()=>setShowAll(true)} /></section>
        <section id="people"><div className="preview-heading"><h2>Команда и чат</h2></div><div className="preview-grid">
          <TeamMembers members={team} roles={["Администратор","Редактор","Наблюдатель"]} onRoleChange={(id,role) => setTeam(current=>current.map(member=>member.id===id?{...member,role}:member))} onInvite={email => {
            if(team.some(member=>member.email.toLowerCase()===email.toLowerCase())){setNote("Такой участник уже есть.");return;}
            setTeam(current=>[...current,{id:crypto.randomUUID(),name:email.split("@")[0],email,role:"Наблюдатель"}]);
            setNote("Участник добавлен в демо.");
          }} />
          <ChatCard name="Поддержка" description="Демонстрационная переписка" messages={messages} onSend={text=>setMessages(current=>[...current,{id:crypto.randomUUID(),text,own:true}])} />
        </div></section>
        <section id="method"><div className="preview-heading"><h2>Форма и график</h2></div><div className="preview-grid">
          <PaymentMethodForm onSubmit={({method,makeDefault})=>setNote(`Демо: выбран способ ${method}${makeDefault?" по умолчанию":""}.`)} cardFields={<label>Имя на карте<input required className="dk-field" placeholder="Тестовое имя"/></label>} />
          <ActivityChart data={activity} onExport={()=>downloadCsv("activity.csv",["День;Текущая неделя;Среднее",...activity.map(point=>`${point.label};${point.current};${point.average}`)])} />
        </div></section>
        <footer className="preview-foot"><a href="https://shadcnuikit.com/dashboard/default">Референс Classic Dashboard ↗</a></footer>
      </main>
    </div>
    {note && <aside className="preview-note" role="status">{note}<Button aria-label="Закрыть уведомление" onClick={()=>setNote("")}>×</Button></aside>}
  </div>;
}
createRoot(document.getElementById("root")!).render(<Preview />);
