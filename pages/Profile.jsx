import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, Chip, Input, Tab, Tabs } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Profile() {
    const [search, setSearch] = React.useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
    <div className="flex items-center justify-between gap-4 mb-4">
    <div className="flex items-center gap-3">
    <Avatar name="User" className="w-10 h-10" />
    <div>
    <h2 className="text-[var(--color-text)] font-semibold">User Profile</h2>
    <p className="text-[var(--color-text)]/70 text-xs">Public profile overview</p>
    </div>
    </div>
    <Input
    value={search}
    onValueChange={setSearch}
    aria-label="Search posts"
    placeholder="Search posts..."
    classNames={{ base: "max-w-xs", inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </div>
    <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardBody>
    <Tabs
    classNames={{
    tabList: "bg-[var(--color-background)]/60 rounded-xl p-1",
    cursor: "bg-[var(--color-primary)]",
    tab: "rounded-lg text-[var(--color-text)]",
    tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
    }}
    >
    <Tab key="posts" title="Posts">
    <div className="p-4"><p className="text-[var(--color-text)] text-sm">User posts will appear here.</p></div>
    </Tab>
    <Tab key="about" title="About">
    <div className="p-4"><p className="text-[var(--color-text)] text-sm">Bio and details about the user.</p></div>
    </Tab>
    </Tabs>
    </CardBody>
    </Card>
    </section>
  <section className="w-full">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
  {label:'My Profile', to:'/profile/me'},
  {label:'Create Post', to:'/create-post'},
  {label:'Account Settings', to:'/settings/account'},
  {label:'Privacy', to:'/settings/privacy'}
  ].map((q) => (
  <Card key={q.to} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:bg-[var(--color-surface)]/80 transition-colors">
  <CardBody className="flex items-center justify-between p-4">
  <span className="text-[var(--color-text)] text-sm font-medium">{q.label}</span>
  <Link to={q.to}><Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
      </div>
    </div>
  );
}
