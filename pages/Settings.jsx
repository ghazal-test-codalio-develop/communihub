import React from "react";
import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
  <h1 className="text-[var(--color-text)] text-2xl font-bold mb-4">Settings</h1>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {[
  {title:'Account', desc:'Profile, email, password', to:'/settings/account'},
  {title:'Privacy', desc:'Visibility and blocking', to:'/settings/privacy'},
  {title:'Notifications', desc:'Email and push preferences', to:'/settings/notifications'}
  ].map((s) => (
  <Card key={s.to} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="p-5"><h3 className="text-[var(--color-text)] font-semibold">{s.title}</h3></CardHeader>
  <CardBody className="px-5 pb-5 -mt-3">
  <p className="text-[var(--color-text)]/80 text-sm mb-4">{s.desc}</p>
  <Link to={s.to}><Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
      </div>
    </div>
  );
}
