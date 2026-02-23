import React from "react";
import { Avatar, Button, Card, CardBody, CardHeader, Checkbox, Divider, Input, Modal, ModalBody, ModalFooter, ModalHeader, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";

export default function Accountsettings() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [marketing, setMarketing] = React.useState(false);
    const handleSave = () => {};
    const [open, setOpen] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-3xl w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5"><h2 className="text-[var(--color-text)] text-xl font-bold">Account</h2></CardHeader>
      <CardBody className="p-5 pt-0 space-y-4">
      <div className="flex items-center gap-4">
      <Avatar name="You" className="w-14 h-14" />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Upload avatar</Button>
      </div>
      <Input label="Display name" labelPlacement="outside" value={name} onValueChange={setName} classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} placeholder="Your name" />
      <Input type="email" label="Email" labelPlacement="outside" value={email} onValueChange={setEmail} classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60', label:'text-[var(--color-text)]' }} placeholder="name@example.com" />
      <Checkbox isSelected={marketing} onValueChange={setMarketing} classNames={{ label: 'text-[var(--color-text)]' }}>Receive updates</Checkbox>
      <div className="flex justify-end gap-2 pt-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={handleSave}>Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
  <Table aria-label="Connected OAuth providers" className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">PROVIDER</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {id:'github', provider:'GitHub', connected:true},
  {id:'google', provider:'Google', connected:false}
  ].map((row) => (
  <TableRow key={row.id}>
  <TableCell className="text-[var(--color-text)]">{row.provider}</TableCell>
  <TableCell className="text-[var(--color-text)]">{row.connected ? 'Connected' : 'Not connected'}</TableCell>
  <TableCell>
  {row.connected ? (
  <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Disconnect</Button>
  ) : (
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Connect</Button>
  )}
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </section>
  <section className="max-w-3xl w-full">
    <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardHeader className="p-5"><h3 className="text-[var(--color-text)] font-semibold">Danger Zone</h3></CardHeader>
    <CardBody className="p-5 pt-0">
    <p className="text-[var(--color-text)]/80 text-sm mb-4">Permanently delete your account and all data. This action cannot be undone.</p>
    <Button color="danger" className="rounded-xl" onPress={() => setOpen(true)}>Delete account</Button>
    </CardBody>
    </Card>

    <Modal isOpen={open} onOpenChange={setOpen} classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl' }}>
    <ModalHeader>Confirm deletion</ModalHeader>
    <ModalBody>
    <p className="text-[var(--color-text)] text-sm">Are you absolutely sure you want to delete your account?</p>
    </ModalBody>
    <ModalFooter>
    <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
    <Button color="danger" className="rounded-xl">Delete</Button>
    </ModalFooter>
    </Modal>
    </section>
      </div>
    </div>
  );
}
