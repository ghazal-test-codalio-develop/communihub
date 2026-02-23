import { useParams } from "react-router-dom";
import React from "react";
import { ChatBubbleLeftIcon, HeartIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Divider, Image, Spinner, Tooltip } from "@heroui/react";

export default function Userprofile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
  <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardBody className="flex flex-col md:flex-row items-center md:items-start gap-5 p-6">
  <Avatar src={`https://picsum.photos/seed/public/200/200`} className="w-20 h-20" />
  <div className="flex-1 w-full">
  <div className="flex flex-wrap items-center gap-2">
  <h2 className="text-[var(--color-text)] text-xl font-bold">@username</h2>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)]">Community Builder</Chip>
  </div>
  <p className="text-[var(--color-text)]/80 text-sm mt-1">Short bio for this user profile.</p>
  <div className="mt-4 flex gap-3">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Follow</Button>
  <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Message</Button>
  </div>
  </div>
  </CardBody>
  </Card>
  </section>
  <section className="w-full">
  <div className="space-y-4">
  {[1,2,3].map((id) => (
  <Card key={id} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="flex items-center gap-3 p-4">
  <Avatar src={`https://picsum.photos/seed/public-${id}/200/200`} className="w-8 h-8" />
  <div>
  <p className="text-[var(--color-text)] text-sm font-medium">@username</p>
  <p className="text-[var(--color-text)]/60 text-xs">2h ago</p>
  </div>
  </CardHeader>
  <CardBody className="px-4 pb-4 pt-0 space-y-3">
  <p className="text-[var(--color-text)] text-sm">A public post from this user.</p>
  <Image src={`https://picsum.photos/seed/public-post-${id}/900/450`} alt="post" className="w-full h-56 object-cover rounded-xl" removeWrapper />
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
      </div>
    </div>
  );
}
