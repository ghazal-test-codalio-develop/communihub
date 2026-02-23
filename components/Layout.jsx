
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Button, Badge, Tooltip, Divider, Spacer } from "@heroui/react";
import {
  HomeIcon,
  UserIcon,
  PlusIcon,
  Cog6ToothIcon,
  AdjustmentsHorizontalIcon,
  UserCircleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  Bars3Icon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState(() =>
  typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
  );
  const [unreadCount, setUnreadCount] = useState(3);

  const navItems = useMemo(() => ([
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
  { to: '/create-post', label: 'Create Post', icon: PlusIcon },
  { to: '/settings', label: 'Settings', icon: Cog6ToothIcon },
  { to: '/admin', label: 'Admin', icon: AdjustmentsHorizontalIcon },
  { to: '/auth', label: 'Auth', icon: UserCircleIcon }
  ]), []);

  useEffect(() => {
  if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
  }
  }, [theme]);

  const handleThemeToggle = (isSelected) => {
  setTheme(isSelected ? 'light' : 'dark');
  };

  const handleMarkAllRead = () => setUnreadCount(0);

  const onNavigate = (to) => {
  if (typeof window !== 'undefined') {
  window.location.href = to;
  }
  };
        return (
            <div className="min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-[var(--color-border)] p-4 gap-6 sticky top-0 h-screen">
    <div className="flex items-center gap-3 px-2">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center shadow-primary">
    <span className="text-[var(--color-primary-light)] text-sm font-extrabold">CH</span>
    </div>
    <span className="font-bold text-lg text-[var(--color-text)]">CommuniHub</span>
    </div>
    <Divider className="bg-[var(--color-border)]" />
    <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
    <NavLink
    key={item.to}
    to={item.to}
    activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]"
    className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-200 hover:bg-[var(--color-surface)] text-[var(--color-text)]"
    >
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm font-medium">{item.label}</span>
    </NavLink>
    ))}
    </nav>
    <div className="mt-auto">
    <div className="rounded-2xl p-3 bg-[var(--color-surface)] border border-[var(--color-border)]">
    <p className="text-[var(--color-text)] text-sm font-semibold mb-1">Tip</p>
    <p className="text-[var(--color-text)]/80 text-xs">Use the theme switch to toggle light/dark modes.</p>
    </div>
    </div>
    </aside>

    {/* Main content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)] px-2">
    <NavbarContent justify="start" className="gap-2">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden pl-2">
    <Link to="/" className="text-[var(--color-text)] font-bold">CommuniHub</Link>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="w-full max-w-xl">
    <Input
    value={search}
    onValueChange={setSearch}
    aria-label="Search"
    placeholder="Search..."
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2 pr-2">
    <Switch
    size="sm"
    aria-label="Toggle theme"
    isSelected={theme === 'light'}
    onValueChange={handleThemeToggle}
    color="secondary"
    thumbIcon={({ isSelected, className }) => (
    isSelected ? <span className={`${className} w-3 h-3 bg-[var(--color-primary)] rounded-full`} /> : <span className={`${className} w-3 h-3 bg-[var(--color-accent)] rounded-full`} />
    )}
    />

    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly radius="full" variant="light" aria-label="Notifications" className="text-[var(--color-text)]">
    <div className="relative">
    <BellIcon className="w-6 h-6 text-[var(--color-text)]" />
    {unreadCount > 0 && (
    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[var(--color-accent)] text-[var(--color-text)] text-[10px]">{unreadCount}</span>
    )}
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    <DropdownItem key="mark_all" onPress={handleMarkAllRead} className="text-[var(--color-text)]">Mark all as read</DropdownItem>
    <DropdownItem key="open_center" className="text-[var(--color-text)]">Open Notification Center</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="px-2 text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <Avatar name="You" size="sm" className="w-7 h-7" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User Menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]" onPress={() => onNavigate('/profile/me')}>My Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]" onPress={() => onNavigate('/settings')}>Settings</DropdownItem>
    <DropdownItem key="auth" className="text-[var(--color-text)]" onPress={() => onNavigate('/auth')}>Sign in / Sign up</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu className="md:hidden bg-[var(--color-background)]/95 backdrop-blur-md border-t border-[var(--color-border)]">
    {navItems.map((item) => (
    <NavbarMenuItem key={item.to}>
    <Link to={item.to} className="flex items-center gap-3 px-2 py-2 rounded-xl text-[var(--color-text)] hover:text-[var(--color-primary-light)] transition-colors">
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">{item.label}</span>
    </Link>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    <main className="flex-1 p-4 md:p-6 lg:p-8">
    {children}
    </main>
    </div>
    </div>
        );
        }
