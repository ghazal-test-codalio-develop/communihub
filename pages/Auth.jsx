import React from "react";
import { Button, Card, CardBody, Divider, Input, Kbd, Tab, Tabs } from "@heroui/react";

export default function Auth() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [sEmail, setSEmail] = React.useState("");
    const [sPassword, setSPassword] = React.useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-md mx-auto w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-5">
      <Tabs classNames={{ tabList:'bg-[var(--color-background)]/60 rounded-xl p-1', cursor:'bg-[var(--color-primary)]', tab:'rounded-lg text-[var(--color-text)]' }}>
      <Tab key="login" title="Log in">
      <div className="space-y-4 p-2">
      <Input type="email" label="Email" labelPlacement="outside" value={email} onValueChange={setEmail} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Input type="password" label="Password" labelPlacement="outside" value={password} onValueChange={setPassword} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Continue</Button>
      <Divider className="bg-[var(--color-border)]" />
      <Button variant="bordered" className="w-full rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Continue with GitHub <Kbd keys={["G"]} className="ml-2" /></Button>
      </div>
      </Tab>
      <Tab key="signup" title="Sign up">
      <div className="space-y-4 p-2">
      <Input type="email" label="Email" labelPlacement="outside" value={sEmail} onValueChange={setSEmail} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Input type="password" label="Password" labelPlacement="outside" value={sPassword} onValueChange={setSPassword} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Create account</Button>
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
