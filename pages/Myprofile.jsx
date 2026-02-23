import React from "react";
import { ChatBubbleLeftIcon, HeartIcon, PaperAirplaneIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Divider, Image, Spinner, Textarea, Tooltip } from "@heroui/react";

export default function Myprofile() {
    const [text, setText] = React.useState("");
    const handleSubmit = () => {
      setText("");
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
  <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardBody className="flex flex-col md:flex-row items-center md:items-start gap-5 p-6">
  <Avatar name="You" className="w-20 h-20" />
  <div className="flex-1 w-full">
  <div className="flex flex-wrap items-center gap-2">
  <h2 className="text-[var(--color-text)] text-xl font-bold">Your Profile</h2>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Pro</Chip>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)]">Public</Chip>
  </div>
  <p className="text-[var(--color-text)]/80 text-sm mt-1">Share updates and connect with your followers.</p>
  <div className="mt-4 flex gap-3">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Edit profile</Button>
  <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Share</Button>
  </div>
  </div>
  </CardBody>
  </Card>
  </section>
  <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-4">
      <div className="flex items-start gap-3">
      <Avatar name="You" className="w-10 h-10" />
      <div className="flex-1">
      <Textarea
      aria-label="What's on your mind?"
      minRows={3}
      classNames={{
      base: "w-full",
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      placeholder="What's on your mind?"
      value={text}
      onValueChange={setText}
      />
      <div className="flex items-center justify-between mt-3">
      <div className="flex items-center gap-2">
      <Tooltip content={<span className='text-[var(--color-text)] text-xs'>Add media</span>}>
      <Button isIconOnly variant="light" className="text-[var(--color-text)] rounded-xl">
      <PhotoIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">Public</Chip>
      </div>
      <Button onPress={handleSubmit} isDisabled={!text.trim()} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Post</Button>
      </div>
      </div>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
  <div className="space-y-4">
  {[1,2].map((id) => (
  <Card key={id} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="flex items-center gap-3 p-4">
  <Avatar name="You" className="w-8 h-8" />
  <div>
  <p className="text-[var(--color-text)] text-sm font-medium">You</p>
  <p className="text-[var(--color-text)]/60 text-xs">Just now</p>
  </div>
  </CardHeader>
  <CardBody className="px-4 pb-4 pt-0 space-y-3">
  <p className="text-[var(--color-text)] text-sm">This is an example post in your feed. Share updates, images and more.</p>
  <Image src={`https://picsum.photos/seed/post-${id}/800/400`} alt="post" className="w-full h-56 object-cover rounded-xl" removeWrapper />
  <Divider className="bg-[var(--color-border)]" />
  <div className="flex items-center gap-3">
  <Button size="sm" variant="light" className="rounded-xl text-[var(--color-text)]"><HeartIcon className="w-5 h-5 text-[var(--color-text)]" /> Like</Button>
  <Button size="sm" variant="light" className="rounded-xl text-[var(--color-text)]"><ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" /> Comment</Button>
  <Button size="sm" variant="light" className="rounded-xl text-[var(--color-text)]"><PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" /> Share</Button>
  </div>
  </CardBody>
  </Card>
  ))}
  <div className="flex justify-center py-4">
  <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]"><Spinner size="sm" className="text-[var(--color-primary)]" /> Load more</Button>
  </div>
  </div>
  </section>
  <section className="w-full">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {Array.from({length:6}).map((_, i) => (
  <Card key={i} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardBody className="flex items-center gap-3 p-4">
  <Avatar src={`https://picsum.photos/seed/user-${i}/200/200`} className="w-10 h-10" />
  <div className="flex-1">
  <p className="text-[var(--color-text)] text-sm font-medium">User {i+1}</p>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">Follows you</Chip>
  </div>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Follow</Button>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
      </div>
    </div>
  );
}
