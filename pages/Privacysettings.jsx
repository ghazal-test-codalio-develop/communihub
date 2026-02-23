import React from "react";
import { Button, Card, CardBody, CardHeader, Checkbox, Listbox, ListboxItem, Select, SelectItem, Switch } from "@heroui/react";

export default function Privacysettings() {
    const [isPrivate, setIsPrivate] = React.useState(false);
    const [searchable, setSearchable] = React.useState(true);
    const [visibility, setVisibility] = React.useState('public');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-3xl w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5"><h2 className="text-[var(--color-text)] text-xl font-bold">Privacy</h2></CardHeader>
      <CardBody className="p-5 pt-0 space-y-5">
      <Switch isSelected={isPrivate} onValueChange={setIsPrivate} color="secondary"> 
      <span className="text-[var(--color-text)] text-sm">Private account</span>
      </Switch>
      <Checkbox isSelected={searchable} onValueChange={setSearchable} classNames={{ label:'text-[var(--color-text)]' }}>Allow search engines</Checkbox>
      <Select label="Default post visibility" selectedKeys={[visibility]} onSelectionChange={(keys) => setVisibility(Array.from(keys)[0]||'public')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
      <SelectItem key="public">Public</SelectItem>
      <SelectItem key="followers">Followers</SelectItem>
      <SelectItem key="private">Only me</SelectItem>
      </Select>
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="max-w-3xl w-full">
  <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="p-5"><h3 className="text-[var(--color-text)] font-semibold">Blocked Users</h3></CardHeader>
  <CardBody className="p-5 pt-0">
  <Listbox aria-label="Blocked users list" className="rounded-xl border border-[var(--color-border)]">
  {['alice','bob'].map((u) => (
  <ListboxItem key={u} className="text-[var(--color-text)] flex items-center justify-between">
  <div className="flex items-center gap-3"><span className="text-[var(--color-text)] text-sm">@{u}</span></div>
  <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Unblock</Button>
  </ListboxItem>
  ))}
  </Listbox>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
