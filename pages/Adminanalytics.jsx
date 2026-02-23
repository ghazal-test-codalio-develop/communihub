import React from "react";
import { Card, CardBody, CardHeader, Chip, Progress, Select, SelectItem, Tab, Tabs } from "@heroui/react";

export default function Adminanalytics() {
    const [range, setRange] = React.useState('7d');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {[
  {title:'DAU', value:'1,248'},
  {title:'MAU', value:'7,532'},
  {title:'Retention', value:'42%'}
  ].map((k) => (
  <Card key={k.title} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="p-5"><h3 className="text-[var(--color-text)] font-semibold">{k.title}</h3></CardHeader>
  <CardBody className="px-5 pb-5 -mt-3">
  <p className="text-[var(--color-text)] text-2xl font-bold">{k.value}</p>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)] mt-2">Updated daily</Chip>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
  <section className="w-full">
    <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardHeader className="p-5 flex items-center justify-between">
    <h3 className="text-[var(--color-text)] font-semibold">Trends</h3>
    <Select label="Range" selectedKeys={[range]} onSelectionChange={(keys)=>setRange(Array.from(keys)[0]||'7d')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
    <SelectItem key="7d">7 days</SelectItem>
    <SelectItem key="30d">30 days</SelectItem>
    <SelectItem key="90d">90 days</SelectItem>
    </Select>
    </CardHeader>
    <CardBody className="p-5 pt-0">
    <Tabs classNames={{ tabList:'bg-[var(--color-background)]/60 rounded-xl p-1', cursor:'bg-[var(--color-primary)]', tab:'rounded-lg text-[var(--color-text)]' }}>
    <Tab key="users" title="Users">
    <div className="space-y-3 p-4">
    <Progress aria-label="Users" value={70} classNames={{ indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]' }} />
    <p className="text-[var(--color-text)] text-sm">Growth over selected range.</p>
    </div>
    </Tab>
    <Tab key="posts" title="Posts">
    <div className="space-y-3 p-4">
    <Progress aria-label="Posts" value={55} classNames={{ indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]' }} />
    <p className="text-[var(--color-text)] text-sm">Activity over selected range.</p>
    </div>
    </Tab>
    </Tabs>
    </CardBody>
    </Card>
    </section>
      </div>
    </div>
  );
}
