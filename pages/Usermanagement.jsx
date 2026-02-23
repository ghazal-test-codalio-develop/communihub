import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Chip, Input, Modal, ModalBody, ModalFooter, ModalHeader, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Usermanagement() {
    const [query, setQuery] = React.useState("");
    const [role, setRole] = React.useState('all');
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(null);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
      <Input value={query} onValueChange={setQuery} aria-label="Search users" placeholder="Search users..." classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
      <Select label="Role" selectedKeys={[role]} onSelectionChange={(keys)=>setRole(Array.from(keys)[0]||'all')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="member">Member</SelectItem>
      <SelectItem key="moderator">Moderator</SelectItem>
      <SelectItem key="admin">Admin</SelectItem>
      </Select>
      <div className="md:col-span-2 flex items-end gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full">Search</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)] w-full" onPress={()=>{setQuery(''); setRole('all');}}>Reset</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Table aria-label="Users table" className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">USER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      {id:1, name:'Alice', role:'member'},
      {id:2, name:'Bob', role:'moderator'}
      ].map((u) => (
      <TableRow key={u.id}>
      <TableCell className="text-[var(--color-text)]">{u.name}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">{u.role}</Chip></TableCell>
      <TableCell className="space-x-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=>{setActive(u); setOpen(true);}}>Assign role</Button>
      <Button size="sm" color="danger" className="rounded-xl">Suspend</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>

      <Modal isOpen={open} onOpenChange={setOpen} classNames={{ base:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl' }}>
      <ModalHeader>Assign role</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Change role for {active?.name}</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={()=>setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>setOpen(false)}>Save</Button>
      </ModalFooter>
      </Modal>
      </section>
      </div>
    </div>
  );
}
