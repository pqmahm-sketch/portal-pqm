import { useEffect, useRef, useState } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { SideNav, SideNavHeading, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav';
import { TopNav } from '@astryxdesign/core/TopNav';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Badge } from '@astryxdesign/core/Badge';
import { Banner } from '@astryxdesign/core/Banner';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { TextInput } from '@astryxdesign/core/TextInput';
import { ensureSeed } from './store';
import { EmbedDash } from './ui';
import { LkhInput } from './pages/LkhInput';
import { LkhDash } from './pages/LkhDash';
import { LkhRiwayat } from './pages/LkhRiwayat';
import { LkhReview } from './pages/LkhReview';
import { PudInput } from './pages/PudInput';
import { PudApproval } from './pages/PudApproval';
import { AmoreBanding } from './pages/AmoreBanding';
import { AmoreSampling } from './pages/AmoreSampling';
import { AmoreRiwayatBanding } from './pages/AmoreRiwayatBanding';
import { AmoreTinjau } from './pages/AmoreTinjau';
import { Iti } from './pages/Iti';
import { AdmForm } from './pages/AdmForm';

type Role = 'md' | 'ahm';
type NavLeaf = { id: string; label: string };
type NavNode = { id: string; label: string; children?: NavLeaf[] };

const USERS: Record<Role, { name: string; org: string }> = {
  md: { name: 'Budi Santoso', org: 'B10 · PT Indako Trading Co.' },
  ahm: { name: 'Admin PQM', org: 'AHM · PT Astra Honda Motor' },
};

function navForRole(role: Role): NavNode[] {
  if (role === 'ahm') {
    return [
      { id: 'home', label: 'Home' },
      { id: 'lkh-ahass', label: 'LKH AHASS' },
      { id: 'lkh', label: 'LKH MD', children: [
        { id: 'lkh-riwayat', label: 'Riwayat LKH MD' },
        { id: 'lkh-review', label: 'Review Laporan' },
        { id: 'lkh-dash', label: 'Dashboard' },
      ] },
      { id: 'pud', label: 'PUD', children: [
        { id: 'pud-approval', label: 'Approval Deklarasi PUD' },
        { id: 'pud-dash', label: 'Dashboard' },
      ] },
      { id: 'amore', label: 'AMORE', children: [
        { id: 'amore-rbanding', label: 'Riwayat Banding' },
        { id: 'amore-tinjau', label: 'Tinjau Ulang' },
        { id: 'amore-dash', label: 'Dashboard' },
      ] },
      { id: 'iti', label: 'ITI Feedback' },
      { id: 'adm-form', label: 'Kelola Form' },
    ];
  }
  return [
    { id: 'home', label: 'Home' },
    { id: 'lkh-ahass', label: 'LKH AHASS' },
    { id: 'lkh', label: 'LKH MD', children: [
      { id: 'lkh-input', label: 'Input Laporan' },
      { id: 'lkh-dash', label: 'Dashboard' },
    ] },
    { id: 'pud', label: 'PUD', children: [
      { id: 'pud-input', label: 'Deklarasi PUD' },
      { id: 'pud-dash', label: 'Dashboard' },
    ] },
    { id: 'amore', label: 'AMORE', children: [
      { id: 'amore-banding', label: 'Banding Penilaian' },
      { id: 'amore-sampling', label: 'Sampling Ulang' },
      { id: 'amore-dash', label: 'Dashboard' },
    ] },
    { id: 'iti', label: 'ITI Feedback' },
  ];
}

const TITLES: Record<string, string> = {
  home: 'Home',
  'lkh-ahass': 'Dashboard Monitoring LKH AHASS',
  'lkh-input': 'Input Laporan LKH MD',
  'lkh-dash': 'Dashboard Laporan LKH MD',
  'lkh-riwayat': 'Riwayat LKH MD',
  'lkh-review': 'Review Laporan LKH MD',
  'pud-input': 'Deklarasi PUD',
  'pud-dash': 'Dashboard PUD',
  'pud-approval': 'Approval Deklarasi PUD',
  'amore-banding': 'Banding Penilaian Video',
  'amore-sampling': 'Sampling Ulang Video',
  'amore-dash': 'Dashboard AMORE',
  'amore-rbanding': 'Riwayat Banding',
  'amore-tinjau': 'Tinjau Ulang',
  iti: 'ITI Feedback',
  'adm-form': 'Kelola Form & Kolom',
};

function validViews(role: Role): Set<string> {
  const s = new Set<string>();
  navForRole(role).forEach((n) => {
    if (n.children) n.children.forEach((c) => s.add(c.id));
    else s.add(n.id);
  });
  return s;
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState<Role>('md');
  const [view, setView] = useState('home');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const user = USERS[role];

  useEffect(() => {
    try { ensureSeed(); } catch { /* ignore */ }
  }, []);

  function switchRole(r: Role) {
    setRole(r);
    if (!validViews(r).has(view)) setView('home');
  }

  if (!authed) {
    return (
      <div className="qp-authwrap">
        <Card maxWidth={430} padding={6} elevation="low">
          <VStack gap={5}>
            <HStack gap={2} vAlign="center">
              <div className="qp-brandmark">Q</div>
              <VStack gap={0}>
                <Heading level={3}>Quality Portal</Heading>
                <Text type="supporting" color="secondary">Product Quality Monitoring · AHM</Text>
              </VStack>
            </HStack>
            <VStack gap={1}>
              <Heading level={4}>Masuk ke portal</Heading>
              <Text color="secondary">Gunakan akun terdaftar Anda untuk melanjutkan.</Text>
            </VStack>
            <VStack gap={2}>
              <Text type="label" color="secondary">Masuk sebagai</Text>
              <HStack gap={2}>
                <Button label="Main Dealer" variant={role === 'md' ? 'primary' : 'secondary'} onClick={() => setRole('md')} />
                <Button label="AHM" variant={role === 'ahm' ? 'primary' : 'secondary'} onClick={() => setRole('ahm')} />
              </HStack>
            </VStack>
            <TextInput label="Email" type="email" value={email} onChange={setEmail} placeholder="nama@perusahaan.co.id" />
            <TextInput label="Kata sandi" type="password" value={pass} onChange={setPass} placeholder="••••••••" />
            <Button label="Masuk" variant="primary" width="100%" onClick={() => setAuthed(true)} />
            <Text type="supporting" color="secondary">Belum punya akun? Hubungi PIC PQM AHM.</Text>
          </VStack>
        </Card>
      </div>
    );
  }

  const nav = navForRole(role);
  const parentOf = (v: string) => nav.find((n) => n.children?.some((c) => c.id === v))?.id;
  const activeParent = parentOf(view);

  const sideNav = (
    <SideNav
      collapsible
      header={<SideNavHeading heading="Quality Portal" subheading="Product Quality Monitoring" />}
    >
      <SideNavSection title="Menu" isHeaderHidden>
        {nav.map((n) =>
          n.children ? (
            <SideNavItem
              key={n.id}
              label={n.label}
              collapsible={{ defaultIsCollapsed: activeParent !== n.id }}
            >
              {n.children.map((c) => (
                <SideNavItem key={c.id} label={c.label} isSelected={view === c.id} onClick={() => setView(c.id)} />
              ))}
            </SideNavItem>
          ) : (
            <SideNavItem key={n.id} label={n.label} isSelected={view === n.id} onClick={() => setView(n.id)} />
          ),
        )}
      </SideNavSection>
    </SideNav>
  );

  const topNav = (
    <TopNav
      heading={
        <HStack gap={2} vAlign="center">
          <div className="qp-brandmark">Q</div>
          <Text weight="bold">Quality Portal</Text>
        </HStack>
      }
      endContent={
        <HStack gap={2} vAlign="center">
          <Text type="supporting" color="secondary">{user.name}</Text>
          <Button label="Main Dealer" size="sm" variant={role === 'md' ? 'primary' : 'ghost'} onClick={() => switchRole('md')} />
          <Button label="AHM" size="sm" variant={role === 'ahm' ? 'primary' : 'ghost'} onClick={() => switchRole('ahm')} />
          <Button label="Keluar" size="sm" variant="secondary" onClick={() => setAuthed(false)} />
        </HStack>
      }
    />
  );

  return (
    <AppShell topNav={topNav} sideNav={sideNav} contentPadding={view === 'lkh-ahass' ? 4 : 4}>
      <Page view={view} role={role} user={user} />
    </AppShell>
  );
}

function Page({ view, role, user }: { view: string; role: Role; user: { name: string; org: string } }) {
  switch (view) {
    case 'home': return <HomePage role={role} user={user} />;
    case 'lkh-ahass': return <AhassPage />;
    case 'lkh-input': return <LkhInput user={user} />;
    case 'lkh-dash': return <LkhDash user={user} />;
    case 'lkh-riwayat': return <LkhRiwayat />;
    case 'lkh-review': return <LkhReview />;
    case 'pud-input': return <PudInput user={user} />;
    case 'pud-approval': return <PudApproval />;
    case 'pud-dash': return <EmbedDash title="Dashboard PUD" desc="Pencapaian PUD tiap Main Dealer." url="https://pqmahm-sketch.github.io/Dashboard-PUD/" />;
    case 'amore-banding': return <AmoreBanding user={user} />;
    case 'amore-sampling': return <AmoreSampling user={user} />;
    case 'amore-rbanding': return <AmoreRiwayatBanding />;
    case 'amore-tinjau': return <AmoreTinjau />;
    case 'amore-dash': return <EmbedDash title="Dashboard AMORE" desc="Pencapaian AMORE tiap Main Dealer." url="https://pqmahm-sketch.github.io/dashboard_AMORE/" />;
    case 'iti': return <Iti />;
    case 'adm-form': return <AdmForm />;
    default: return <PlaceholderPage title={TITLES[view] || 'Halaman'} />;
  }
}

function HomePage({ role, user }: { role: Role; user: { name: string; org: string } }) {
  const name = user.name.split(' ')[0];
  const kpis = [
    { label: 'Laporan LKH terkirim', value: '14', delta: '▲ +12%', variant: 'yellow' as const },
    { label: 'Pencapaian PUD', value: '96%', delta: 'vs target 90%', variant: 'yellow' as const },
    { label: 'Skor rata-rata AMORE', value: '88.4', delta: 'vs target 85', variant: 'yellow' as const },
    { label: 'ITI Feedback submit', value: '91.2%', delta: '▲ +5.3%', variant: 'yellow' as const },
  ];
  const updates = [
    { tag: 'Kebijakan', title: 'Pembaruan Standar LKH MD 2026', body: 'Foto nomor rangka & mesin wajib dilampirkan (JPG/JPEG/PNG, maks 10 MB).' },
    { tag: 'AMORE', title: 'Jadwal Sampling Video LCR Triwulan IV', body: 'Periode banding penilaian dibuka s/d 5 Desember 2026.' },
    { tag: 'PUD', title: 'Penyesuaian Form Deklarasi PUD', body: 'Surat pernyataan kini wajib diunggah dalam format PDF.' },
  ];
  return (
    <VStack gap={5}>
      <div className="qp-accent" />
      <Banner
        status="info"
        container="section"
        collapsible={false}
        title={`Selamat datang, ${name}`}
        description={
          role === 'ahm'
            ? 'Pantau laporan dari seluruh Main Dealer, nilai LKH MD, dan setujui deklarasi PUD.'
            : `Laporkan masalah kualitas dan pantau pencapaian KPI Anda — ${user.org}.`
        }
      />
      <VStack gap={2}>
        <Heading level={4}>Ringkasan KPI Departemen PQM</Heading>
        <div className="qp-kpigrid">
          {kpis.map((k) => (
            <Card key={k.label} padding={4}>
              <VStack gap={2}>
                <Text type="label" color="secondary">{k.label}</Text>
                <Heading level={2}>{k.value}</Heading>
                <Badge variant={k.variant} label={k.delta} />
              </VStack>
            </Card>
          ))}
        </div>
      </VStack>
      <VStack gap={2}>
        <Heading level={4}>Update &amp; Kebijakan Terbaru</Heading>
        <Card padding={4}>
          <VStack gap={4}>
            {updates.map((u, i) => (
              <HStack key={i} gap={3} vAlign="start">
                <Badge variant="neutral" label={u.tag} />
                <VStack gap={0}>
                  <Text weight="semibold">{u.title}</Text>
                  <Text type="supporting" color="secondary">{u.body}</Text>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </Card>
      </VStack>
    </VStack>
  );
}

function AhassPage() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(1400);
  const theme = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  useEffect(() => {
    function onMsg(e: MessageEvent) {
      const d = e.data as { type?: string; h?: number };
      if (d && d.type === 'qp-ahass-height' && d.h && d.h > 200) setH(d.h + 4);
    }
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);
  return (
    <VStack gap={3}>
      <VStack gap={1}>
        <Heading level={3}>Dashboard Monitoring LKH AHASS</Heading>
        <Text color="secondary">Status laporan kualitas yang telah dibuat oleh AHASS dan telah dikirim ke AHM.</Text>
      </VStack>
      <iframe
        ref={ref}
        className="qp-iframe"
        src={`./lkh-ahass.html?theme=${theme}`}
        title="Dashboard LKH AHASS"
        scrolling="no"
        style={{ height: h }}
        onLoad={() => {
          try {
            const doc = ref.current?.contentWindow?.document;
            if (doc) setH(doc.documentElement.scrollHeight + 4);
          } catch {
            /* cross-origin fallback handled via postMessage */
          }
        }}
      />
    </VStack>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <VStack gap={3}>
      <Heading level={3}>{title}</Heading>
      <Banner
        status="info"
        collapsible={false}
        title="Sedang dimigrasikan ke Astryx"
        description="Halaman ini sedang dibangun ulang dengan komponen Astryx. Versi fungsional lengkapnya tersimpan di portal statis sebelumnya (legacy/portal-static.html) dan akan diporting bertahap."
      />
      <Card padding={4}>
        <Text color="secondary">Konten "{title}" menyusul pada tahap migrasi berikutnya.</Text>
      </Card>
    </VStack>
  );
}
