import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { getSubs } from '../store';
import { PageHead, KpiCard, StatusTag } from '../ui';

export function LkhDash({ user }: { user: { name: string; org: string } }) {
  const lkh = getSubs().filter((s) => s.type === 'lkh' && s.md === user.org);
  const count = (st: string) => lkh.filter((s) => s.status === st).length;
  const sent = count('terkirim') + count('diperiksa') + count('selesai');

  return (
    <VStack gap={5}>
      <PageHead title="Dashboard Laporan LKH MD" desc="Status laporan kualitas yang telah dibuat dan dikirim ke AHM." />
      <Grid columns={{ minWidth: 200 }} gap={4}>
        <KpiCard label="Total laporan" value={lkh.length} note="sejak awal 2026" />
        <KpiCard label="Terkirim ke AHM" value={sent} note={`draft ${count('draft')} belum terkirim`} />
        <KpiCard label="Dalam pemeriksaan" value={count('diperiksa')} note="menunggu penilaian AHM" />
        <KpiCard label="Selesai dinilai" value={count('selesai')} note="sudah ada nilai" />
      </Grid>

      {lkh.length === 0 ? (
        <Card padding={4}><Text color="secondary">Belum ada laporan.</Text></Card>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell>No. LKH MD</TableHeaderCell>
              <TableHeaderCell>Judul Laporan</TableHeaderCell>
              <TableHeaderCell>No. AHASS</TableHeaderCell>
              <TableHeaderCell>Type</TableHeaderCell>
              <TableHeaderCell>Rank</TableHeaderCell>
              <TableHeaderCell>Tanggal</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Nilai</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lkh.slice().reverse().map((s) => (
              <TableRow key={s.id}>
                <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
                <TableCell>{String(s.judul || '-')}</TableCell>
                <TableCell>{String(s.ahassNo || '-')}</TableCell>
                <TableCell>{String(s.tipe || '-')}</TableCell>
                <TableCell>{String(s.rank || '-')}</TableCell>
                <TableCell>{s.tgl}</TableCell>
                <TableCell><StatusTag status={s.status} /></TableCell>
                <TableCell>{s.nilai != null ? <Text weight="bold">{String(s.nilai)}</Text> : <Text color="secondary">—</Text>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </VStack>
  );
}
