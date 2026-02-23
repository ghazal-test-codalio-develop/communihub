import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Chip, Input, Modal, ModalBody, ModalFooter, ModalHeader, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";

export default function Contentmoderation() {
    const [query, setQuery] = React.useState("");
    const [status, setStatus] = React.useState('open');
    const [type, setType] = React.useState('post');
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(null);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
      <Input value={query} onValueChange={setQuery} aria-label="Search reports" placeholder="Search reports..." classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
      <Select label="Status" selectedKeys={[status]} onSelectionChange={(keys)=>setStatus(Array.from(keys)[0]||'open')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
      <SelectItem key="open">Open</SelectItem>
      <SelectItem key="reviewed">Reviewed</SelectItem>
      </Select>
      <Select label="Type" selectedKeys={[type]} onSelectionChange={(keys)=>setType(Array.from(keys)[0]||'post')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
      <SelectItem key="post">Post</SelectItem>
      <SelectItem key="comment">Comment</SelectItem>
      </Select>
      <div className="flex items-end gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full">Apply</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)] w-full" onPress={()=>{setQuery(''); setStatus('open'); setType('post');}}>Reset</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Table aria-label="Reports queue" className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ID</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TYPE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">REASON</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      {id:'R-101', type:'Post', reason:'Spam'},
      {id:'R-102', type:'Comment', reason:'Harassment'}
      ].map((r) => (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.type}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.reason}</TableCell>
      <TableCell className="space-x-2">
      <Button size="sm" className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Approve</Button>
      <Button size="sm" color="danger" className="rounded-xl" onPress={()=>{setActive(r); setOpen(true);}}>Reject</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>

      <Modal isOpen={open} onOpenChange={setOpen} classNames={{ base:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl' }}>
      <ModalHeader>Reject report</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Are you sure you want to reject {active?.id}?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={()=>setOpen(false)}>Cancel</Button>
      <Button color="danger" className="rounded-xl" onPress={()=>setOpen(false)}>Reject</Button>
      </ModalFooter>
      </Modal>
      </section>
      </div>
    </div>
  );
}
