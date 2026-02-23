import React from "react";
import { AdjustmentsHorizontalIcon, FireIcon, StarIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Divider, Image, Tooltip } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-10">
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-8 md:p-12">
  <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
  <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[var(--color-primary-light)]/20 blur-3xl" />
  <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
  <Chip variant="flat" className="rounded-full bg-[var(--color-background)]/20 text-[var(--color-text)] backdrop-blur-sm">Community-first platform</Chip>
  <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--color-text)]">Welcome to CommuniHub</h1>
  <p className="text-[var(--color-text)]/90 text-base md:text-lg max-w-2xl mx-auto">Create, connect, and grow your community with beautiful posts, meaningful discussions, and powerful moderation tools.</p>
  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
  <Link to="/signup">
  <Button size="md" className="rounded-full px-8 bg-[var(--color-background)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-surface)] shadow-primary transition-transform hover:scale-105 active:scale-95">Get started</Button>
  </Link>
  <Link to="/auth">
  <Button size="md" variant="bordered" className="rounded-full px-8 border-[var(--color-text)] text-[var(--color-text)] hover:bg-[var(--color-background)]/10">Sign in</Button>
  </Link>
  </div>
  <div className="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-3 justify-items-center">
  {[
  "https://pixabay.com/get/gf42f3589c748824a99a7330c0c922f42808d2739c366289a6ea1ebb02e67ea53ff6612976c9d7922b3c12c1239829f13_640.jpg",
  "https://pixabay.com/get/g871285a9813660c4c179043ff84fe4fc1becf7167e2e1016bea456e81bbb9555c5bab2dd6d10f56811b007ec02959e0716b1b98161703ff8073e311f7aa699d8_640.png",
  "https://pixabay.com/get/g4710d6206531214fa57df41d3f4926b8c825aeb024fedf6800686d5d289918a5ffc1aa8bf7751e8dda4267c3151035cb2254cacd9f0ea15deaf456e68c37074f_640.jpg",
  "https://pixabay.com/get/gee6041ae92f89aa942ea891ad0ed8cd42d1e2aa769cf99a706a246f5a9ffd24fbec1d49b64a6b3bce0c8334ac5019569abc099a06311a39d74dfae214c6b36b2_640.jpg",
  "https://pixabay.com/get/gcf568b92603252fedeabf1cd88e9f8479a4f25e83298906b1d0658e99dac4c3cafdb902138cfeace04aac5dcefea075976e654ce745e5875103b3156d727c384_640.jpg",
  "https://pixabay.com/get/gfbff9146ecf8c721142f5afa646e47b438564f0debbfc9f32cf94f14fafe9edabd477aba62a7a82bfd73798be02f692a55c1da46b5a2a66df5eb76160bea1112_640.jpg"
  ].map((src, idx) => (
  <Image key={idx} src={src} alt={`community-${idx}`} className="w-16 h-16 object-cover rounded-full border-2 border-[var(--color-background)]" removeWrapper />
  ))}
  </div>
  </div>
  </section>
  <section className="w-full">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {[
  { title: 'Create effortlessly', desc: 'Compose rich posts with media uploads and smart formatting.', icon: StarIcon, cta: 'Create a post', to: '/create-post' },
  { title: 'Engage your community', desc: 'Real-time likes, comments, and follows keep the convo going.', icon: FireIcon, cta: 'Explore profiles', to: '/profile' },
  { title: 'Powerful moderation', desc: 'Role-based tools to keep your spaces safe and positive.', icon: AdjustmentsHorizontalIcon, cta: 'Go to admin', to: '/admin' }
  ].map((f) => (
  <Card key={f.title} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:shadow-[var(--color-primary)]/20 transition-transform hover:-translate-y-0.5">
  <CardHeader className="flex items-center gap-3 p-5">
  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
  <f.icon className="w-5 h-5 text-[var(--color-primary-light)]" />
  </div>
  <h3 className="text-[var(--color-text)] font-semibold text-base">{f.title}</h3>
  </CardHeader>
  <CardBody className="px-5 pb-2">
  <p className="text-[var(--color-text)]/90 text-sm leading-relaxed">{f.desc}</p>
  <div className="mt-4 flex gap-2">
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Fast</Chip>
  <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)]">Secure</Chip>
  </div>
  </CardBody>
  <CardFooter className="p-5 pt-0">
  <Button as={"a"} href={f.to} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">{f.cta}</Button>
  </CardFooter>
  </Card>
  ))}
  </div>
  </section>
  <section className="max-w-3xl mx-auto">
  <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardBody className="p-6 md:p-8">
  <h2 className="text-[var(--color-text)] text-2xl font-bold">Ready to build your community?</h2>
  <p className="text-[var(--color-text)]/80 text-sm mt-2">Join creators and groups using CommuniHub to connect and grow together.</p>
  <Divider className="my-6 bg-[var(--color-border)]" />
  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
  <ul className="list-disc pl-4 space-y-1">
  <li className="text-[var(--color-text)] text-sm">Beautiful, accessible UI</li>
  <li className="text-[var(--color-text)] text-sm">Moderation and safety tools</li>
  <li className="text-[var(--color-text)] text-sm">Fast performance and real-time feel</li>
  </ul>
  <Link to="/signup">
  <Button size="md" className="rounded-xl bg-[var(--color-accent)] text-[var(--color-text)] px-6 hover:opacity-95">Create your account</Button>
  </Link>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
