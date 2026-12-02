# Dashboard React Kit

Компоненты на React и TypeScript для сценариев [Classic Dashboard](https://shadcnuikit.com/dashboard/default). Демо использует вымышленные данные. Код компонентов не зависит от Vite, Tailwind, Next.js или серверной части.

## Запуск каталога

```sh
cd react-kit
npm ci
npm run dev
npm run check
npm run build
```

## Подключение к проекту

Скопируйте директорию `src/components` в React-проект. Импортируйте `styles.css` один раз в точке входа или в корневом layout. Оберните область с компонентами в элемент с классом `dk-root`. Цветовые токены можно переопределить через CSS-переменные `--dk-*` в этом контейнере.

```tsx
import { MetricCard, PaymentsTable } from "./components";
import type { Payment } from "./components";
import "./components/styles.css";

export function BillingOverview({ payments }: { payments: readonly Payment[] }) {
  return (
    <div className="dk-root">
      <MetricCard title="Оплаты" value={String(payments.length)} series={[8, 11, 10, 14]} />
      <PaymentsTable items={payments} currency="RUB" pageSize={5} />
    </div>
  );
}
```

| Компонент | Данные и обработчики |
| --- | --- |
| `MetricCard` | Заголовок, значение, изменение, числовой ряд |
| `ActivityChart` | Текущие и средние значения, `onExport` |
| `DateRangeControl` | ISO-даты и `onChange` |
| `PaymentsTable` | Платежи, размер страницы, локаль, валюта и опциональный `onViewAll`. Содержит фильтр, поиск, пагинацию и детали |
| `TeamMembers` | Участники, роли, `onRoleChange` и опциональный `onInvite` |
| `ChatCard` | Сообщения и `onSend` |
| `PaymentMethodForm` | Выбор способа, флаг по умолчанию, слот `cardFields` и `onSubmit`. Провайдер платежей подключается в приложении |
| `CommandPalette` | Названия, ссылки и ключевые слова |
| `Card`, `Avatar`, `PaymentBadge`, `Button`, `DialogTrigger` | Примитивы для сборки своих экранов |

`src/main.tsx` показывает, как хранить состояние, передавать данные и подключать обработчики. Этот файл нужен для каталога.

## Источники и границы

Типы блоков и взаимодействия сверены с публичным Classic Dashboard. Реализация написана заново. Вёрстка, данные и оформление каталога самостоятельные. Бесплатный [репозиторий Bundui](https://github.com/bundui/shadcn-ui-kit) содержит другой дашборд и открытые примитивы. У поставщика есть [Agent Skills и инструкция для CLI](https://shadcnuikit.com/docs/ai-skills), а исходники коммерческого шаблона распространяются по [лицензии Bundui](https://shadcnuikit.com/license).
