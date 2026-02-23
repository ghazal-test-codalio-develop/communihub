import React from "react";
import { Button, Card, CardBody, CardHeader, Checkbox, Input } from "@heroui/react";

export default function Signup() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [agree, setAgree] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-md mx-auto w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5"><h1 className="text-[var(--color-text)] text-xl font-bold">Create your account</h1></CardHeader>
      <CardBody className="p-5 pt-0 space-y-4">
      <Input type="text" label="Display name" labelPlacement="outside" value={name} onValueChange={setName} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Input type="email" label="Email" labelPlacement="outside" value={email} onValueChange={setEmail} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Input type="password" label="Password" labelPlacement="outside" value={password} onValueChange={setPassword} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} />
      <Checkbox isSelected={agree} onValueChange={setAgree} classNames={{ label:'text-[var(--color-text)]' }}>I agree to the Terms</Checkbox>
      <Button isDisabled={!agree} className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Create account</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
