import React from "react";
import { PhotoIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Divider, Input, Modal, ModalBody, ModalFooter, ModalHeader, Textarea, Tooltip } from "@heroui/react";

export default function Createpost() {
    const [title, setTitle] = React.useState("");
    const [content, setContent] = React.useState("");
    const [cancelOpen, setCancelOpen] = React.useState(false);
    const resetForm = () => { setTitle(""); setContent(""); setCancelOpen(false); };
    const handleSubmit = () => { resetForm(); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="max-w-3xl mx-auto w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5">
      <h2 className="text-[var(--color-text)] text-xl font-bold">Create Post</h2>
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-4">
      <Input
      label="Title"
      value={title}
      onValueChange={setTitle}
      labelPlacement="outside"
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="Give your post a great title"
      />
      <Textarea
      label="Content"
      labelPlacement="outside"
      minRows={6}
      value={content}
      onValueChange={setContent}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="Write something awesome..."
      />
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
      <Tooltip content={<span className='text-[var(--color-text)] text-xs'>Add media</span>}>
      <Button isIconOnly variant="light" className="rounded-xl text-[var(--color-text)]"><PhotoIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      </Tooltip>
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">Public</Chip>
      </div>
      <div className="flex gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setCancelOpen(true)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={handleSubmit} isDisabled={!content.trim()}>Publish</Button>
      </div>
      </div>
      </CardBody>
      </Card>

      <Modal isOpen={cancelOpen} onOpenChange={setCancelOpen} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalHeader>Discard draft?</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Your changes will be lost. Are you sure you want to discard?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setCancelOpen(false)}>Keep editing</Button>
      <Button color="danger" className="rounded-xl" onPress={resetForm}>Discard</Button>
      </ModalFooter>
      </Modal>
      </section>
      </div>
    </div>
  );
}
