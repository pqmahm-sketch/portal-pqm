import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Selector } from '@astryxdesign/core/Selector';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { ITI_BATCHES, ITI_DATA } from '../data';
import { PageHead, KpiCard } from '../ui';

const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString('id-ID');

function Capai({ ok }: { ok: boolean }) {
  return (
    <HStack gap={1} vAlign="center">
      <StatusDot variant={ok ? 'success' : 'error'} label={ok ? 'Capai' : 'Kurang'} />
      <Text type="supporting">{ok ? 'Capai' : 'Kurang'}</Text>
    </HStack>
  );
}

export function Iti() {
  const [batch, setBatch] = useState('AHM-ITI-2026-0071');
  const rows = ITI_DATA[batch];
  const meta = ITI_BATCHES.find((b) => b.id === batch)!;
  const totTek = rows.reduce((a, r) => a + r.tek, 0);
  const totSub = rows.reduce((a, r) => a + r.sub, 0);
  const ovPct = (totSub / totTek) * 100;
  const ovScore = rows.reduce((a, r) => a + r.score, 0) / rows.length;
  const lulus = rows.filter((r) => r.pct >= 80 && r.score >= 80).length;

  return (
    <VStack gap={5}>
      <PageHead title="ITI Feedback — Dashboard Pencapaian" desc="Pencapaian pengisian ITI Feedback oleh teknisi tiap Main Dealer. KPI 1: % teknisi submit (target min 80%). KPI 2: rata-rata skor (target min 80)." />

      <Card padding={4}>
        <HStack gap={3} vAlign="end" wrap="wrap">
          <Selector label="Periode ITI" options={ITI_BATCHES.map((b) => ({ value: b.id, label: `${b.id} · ${b.rilis}` }))} value={batch} onChange={(v) => v && setBatch(v)} />
          <Text type="supporting" color="secondary">Rilis {meta.rilis} · Due {meta.due} · {meta.status}</Text>
        </HStack>
      </Card>

      <Grid columns={{ minWidth: 200 }} gap={4}>
        <KpiCard label="Total teknisi" value={totTek.toLocaleString('id-ID')} note={`${rows.length} Main Dealer`} />
        <KpiCard label="% Teknisi submit" value={fmt(ovPct)} unit="%" note={ovPct >= 80 ? 'tercapai (target 80%)' : 'di bawah target 80%'} />
        <KpiCard label="Rata-rata skor" value={fmt(ovScore)} note={ovScore >= 80 ? 'tercapai (target 80)' : 'di bawah target 80'} />
        <KpiCard label="MD capai 2 KPI" value={`${lulus} / ${rows.length}`} note="% submit & skor ≥ target" />
      </Grid>

      <Table>
        <TableHeader><TableRow>
          <TableHeaderCell>Main Dealer</TableHeaderCell><TableHeaderCell>Teknisi</TableHeaderCell>
          <TableHeaderCell>Submit</TableHeaderCell><TableHeaderCell>% Submit</TableHeaderCell>
          <TableHeaderCell>Avg Score</TableHeaderCell><TableHeaderCell>KPI 1</TableHeaderCell><TableHeaderCell>KPI 2</TableHeaderCell>
        </TableRow></TableHeader>
        <TableBody>
          {rows.slice().sort((a, b) => b.pct - a.pct).map((r) => (
            <TableRow key={r.md}>
              <TableCell><Text weight="semibold">{r.md}</Text></TableCell>
              <TableCell><Text hasTabularNumbers>{r.tek.toLocaleString('id-ID')}</Text></TableCell>
              <TableCell><Text hasTabularNumbers>{r.sub.toLocaleString('id-ID')}</Text></TableCell>
              <TableCell><Text hasTabularNumbers>{fmt(r.pct)}%</Text></TableCell>
              <TableCell><Text hasTabularNumbers>{fmt(r.score)}</Text></TableCell>
              <TableCell><Capai ok={r.pct >= 80} /></TableCell>
              <TableCell><Capai ok={r.score >= 80} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Text type="supporting" color="secondary">Catatan: angka B10 (Indako) &amp; B3Z (Capella Aceh) sesuai data spreadsheet; MD lain contoh representatif untuk ilustrasi.</Text>
    </VStack>
  );
}
