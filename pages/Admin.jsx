import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Progress } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Admin() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {[
  {title:'Active users', value:'1,248', trend:'+5%'},
  {title:'New posts', value:'342', trend:'+12%'},
  {title:'Reports', value:'18', trend:'-8%'}
  ].map((k) => (
  <Card key={k.title} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="p-5 flex items-center justify-between">
  <h3 className="text-[var(--color-text)] font-semibold">{k.title}</h3>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">{k.trend}</Chip>
  </CardHeader>
  <CardBody className="px-5 pb-5 -mt-3">
  <p className="text-[var(--color-text)] text-2xl font-bold">{k.value}</p>
  <Progress aria-label="Progress" value={60} className="mt-3" classNames={{ indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]' }} />
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
  <section className="w-full">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
  {label:'Content Moderation', to:'/admin/content'},
  {label:'User Management', to:'/admin/users'},
  {label:'Analytics', to:'/admin/analytics'},
  {label:'Settings', to:'/settings'}
  ].map((a) => (
  <Card key={a.to} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:bg-[var(--color-surface)]/80 transition-colors">
  <CardBody className="flex items-center justify-between p-4">
  <span className="text-[var(--color-text)] text-sm font-medium">{a.label}</span>
  <Link to={a.to}><Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
      </div>
    </div>
  );
}
