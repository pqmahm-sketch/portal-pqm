import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { getSubs } from '../store';
import { PageHead, KpiCard, StatusTag } from '../ui';

export function AmoreRiwayatBanding() {
  const bnd = getSubs().filter((s) => s.type === 'banding');
  return (
    <VStack gap={5}>
      <PageHead title="Riwayat Banding" desc="Kumpulan banding video treatment LCR yang masuk ke AHM. Periksa data & lampiran tiap pengajuan, lalu tinjau di menu Tinjau Ulang." />
      <Grid columns={{ minWidth: 220 }} gap={4}>
        <KpiCard label="Banding masuk" value={bnd.length} note="lintas Main Dealer" />
        <KpiCard label="Menunggu tinjauan" value={bnd.filter((s) => s.status === 'diajukan').length} />
        <KpiCard label="Selesai ditinjau" value={bnd.filter((s) => s.status !== 'diajukan').length} />
      </Grid>
      <Table>
        <TableHeader><TableRow>
          <TableHeaderCell>No. ID Banding</TableHeaderCell><TableHeaderCell>Main Dealer</TableHeaderCell>
          <TableHeaderCell>No. AHASS</TableHeaderCell><TableHeaderCell>No. Claim</TableHeaderCell>
          <TableHeaderCell>No. Rangka</TableHeaderCell><TableHeaderCell>Alasan</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell><TableHeaderCell>Hasil</TableHeaderCell>
        </TableRow></TableHeader>
        <TableBody>
          {bnd.slice().reverse().map((s) => (
            <TableRow key={s.id}>
              <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
              <TableCell><Text type="supporting">{String(s.md)}</Text></TableCell>
              <TableCell>{String(s.ahassNo)}</TableCell>
              <TableCell>{String(s.claim)}</TableCell>
              <TableCell>{String(s.rangka)}</TableCell>
              <TableCell><Text type="supporting" color="secondary" maxLines={2}>{String(s.alasan || '-')}</Text></TableCell>
              <TableCell><StatusTag status={s.status} /></TableCell>
              <TableCell>{s.hasil && s.hasil !== '-' ? <Text weight="bold">{String(s.hasil)}</Text> : <Text color="secondary">—</Text>}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VStack>
  );
}
