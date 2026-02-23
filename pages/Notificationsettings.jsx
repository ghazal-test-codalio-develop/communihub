import React from "react";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Checkbox, Listbox, ListboxItem, Switch } from "@heroui/react";

export default function Notificationsettings() {
    const [emailNotifs, setEmailNotifs] = React.useState(true);
    const [pushNotifs, setPushNotifs] = React.useState(true);
    const [mentionsOnly, setMentionsOnly] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-3xl w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5"><h2 className="text-[var(--color-text)] text-xl font-bold">Notifications</h2></CardHeader>
      <CardBody className="p-5 pt-0 space-y-4">
      <Switch isSelected={emailNotifs} onValueChange={setEmailNotifs} color="secondary"><span className="text-[var(--color-text)] text-sm">Email updates</span></Switch>
      <Switch isSelected={pushNotifs} onValueChange={setPushNotifs} color="secondary"><span className="text-[var(--color-text)] text-sm">Push notifications</span></Switch>
      <Checkbox isSelected={mentionsOnly} onValueChange={setMentionsOnly} classNames={{ label:'text-[var(--color-text)]' }}>Only mentions</Checkbox>
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="max-w-3xl w-full">
  <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="p-5 flex items-center justify-between">
  <h3 className="text-[var(--color-text)] font-semibold">Recent Activity</h3>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Mark all read</Button>
  </CardHeader>
  <CardBody className="p-0">
  <Listbox aria-label="Recent notifications" className="divide-y divide-[var(--color-border)]">
  {[{id:1, text:'Alice liked your post', unread:true},{id:2,text:'New follower: Bob', unread:false}].map((n) => (
  <ListboxItem key={n.id} className="text-[var(--color-text)] px-5 py-4">
  <div className="flex items-center gap-3">
  <Avatar className="w-8 h-8" />
  <span className={`text-sm ${n.unread ? 'text-[var(--color-text)]' : 'text-[var(--color-text)]/80'}`}>{n.text}</span>
  {n.unread && <Badge content="" color="danger" className="ml-auto" />}
  </div>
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
