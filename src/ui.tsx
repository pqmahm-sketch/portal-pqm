import type { ReactNode } from 'react';
import { Card } from '@astryxdesign/core/Card';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Banner } from '@astryxdesign/core/Banner';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Button } from '@astryxdesign/core/Button';

type Variant = 'success' | 'warning' | 'error' | 'accent' | 'neutral';

const STATUS: Record<string, { v: Variant; label: string }> = {
  draft: { v: 'warning', label: 'Draft' },
  terkirim: { v: 'accent', label: 'Terkirim' },
  diperiksa: { v: 'neutral', label: 'Diperiksa' },
  selesai: { v: 'success', label: 'Selesai' },
  diajukan: { v: 'accent', label: 'Diajukan' },
  disetujui: { v: 'success', label: 'Disetujui' },
  ditolak: { v: 'error', label: 'Ditolak' },
  diproses: { v: 'accent', label: 'Diproses' },
  diterima: { v: 'success', label: 'Diterima' },
};

export function StatusTag({ status }: { status: string }) {
  const s = STATUS[status] || { v: 'neutral' as Variant, label: status };
  return (
    <HStack gap={1} vAlign="center">
      <StatusDot variant={s.v} label={s.label} />
      <Text type="supporting">{s.label}</Text>
    </HStack>
  );
}

export function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <Card padding={5}>
      <VStack gap={4}>
        <VStack gap={0}>
          <Heading level={4}>{title}</Heading>
          {subtitle ? <Text type="supporting" color="secondary">{subtitle}</Text> : null}
        </VStack>
        {children}
      </VStack>
    </Card>
  );
}

export function KpiCard({ label, value, unit, note }: { label: string; value: ReactNode; unit?: string; note?: string }) {
  return (
    <Card padding={4}>
      <VStack gap={1}>
        <Text type="label" color="secondary">{label}</Text>
        <HStack gap={1} vAlign="end">
          <Heading level={2}>{value}</Heading>
          {unit ? <Text color="secondary" weight="semibold">{unit}</Text> : null}
        </HStack>
        {note ? <Text type="supporting" color="secondary">{note}</Text> : null}
      </VStack>
    </Card>
  );
}

export function PageHead({ title, desc }: { title: string; desc?: string }) {
  return (
    <VStack gap={1}>
      <Heading level={3}>{title}</Heading>
      {desc ? <Text color="secondary">{desc}</Text> : null}
    </VStack>
  );
}

export function EmbedDash({ title, desc, url }: { title: string; desc: string; url: string }) {
  return (
    <VStack gap={3}>
      <PageHead title={title} desc={desc} />
      <Banner
        status="info"
        container="section"
        collapsible={false}
        title="Dashboard tersemat"
        description={`Ditarik langsung dari ${url.replace('https://', '')}.`}
        endContent={<Button label="Buka dashboard penuh" variant="secondary" size="sm" href={url} target="_blank" rel="noopener noreferrer" />}
      />
      <iframe className="qp-embed" src={url} title={title} loading="lazy" />
    </VStack>
  );
}
