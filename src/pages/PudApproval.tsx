import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { getSubs, updateSub } from '../store';
import { PageHead, KpiCard, StatusTag } from '../ui';

export function PudApproval() {
  const [tick, setTick] = useState(0);
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const pud = getSubs().filter((s) => s.type === 'pud');
  const count = (st: string) => pud.filter((s) => s.status === st).length;
  void tick;

  function decide(id: string, status: 'disetujui' | 'ditolak', md: string) {
    updateSub(id, { status });
    setNotice({ status: status === 'disetujui' ? 'success' : 'error', title: status === 'disetujui' ? 'Deklarasi disetujui' : 'Deklarasi ditolak', description: `${id} dari ${md.split(' · ')[0]} — status diperbarui & tersambung ke MD.` });
    setTick((t) => t + 1);
  }

  return (
    <VStack gap={5}>
      <PageHead title="Approval Deklarasi PUD" desc="Periksa deklarasi yang masuk beserta lampiran surat pernyataannya, lalu setujui atau tolak. Keputusan tersambung ke Riwayat Deklarasi Main Dealer." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}
      <Grid columns={{ minWidth: 220 }} gap={4}>
        <KpiCard label="Menunggu persetujuan" value={count('diajukan')} note="perlu tindakan Anda" />
        <KpiCard label="Disetujui" value={count('disetujui')} />
        <KpiCard label="Ditolak" value={count('ditolak')} />
      </Grid>
      <Table>
        <TableHeader><TableRow>
          <TableHeaderCell>No. ID Deklarasi</TableHeaderCell><TableHeaderCell>Main Dealer</TableHeaderCell>
          <TableHeaderCell>Kategori</TableHeaderCell><TableHeaderCell>No. AHASS</TableHeaderCell>
          <TableHeaderCell>No. Frame</TableHeaderCell><TableHeaderCell>Tanggal</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell><TableHeaderCell> </TableHeaderCell>
        </TableRow></TableHeader>
        <TableBody>
          {pud.slice().reverse().map((s) => (
            <TableRow key={s.id}>
              <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
              <TableCell><Text type="supporting">{String(s.md)}</Text></TableCell>
              <TableCell>{String(s.kategori)}</TableCell>
              <TableCell>{String(s.ahassNo)}</TableCell>
              <TableCell>{String(s.frame)}</TableCell>
              <TableCell>{s.tgl}</TableCell>
              <TableCell><StatusTag status={s.status} /></TableCell>
              <TableCell>
                {s.status === 'diajukan' ? (
                  <HStack gap={1}>
                    <Button label="Setujui" size="sm" variant="primary" onClick={() => decide(s.id, 'disetujui', String(s.md))} />
                    <Button label="Tolak" size="sm" variant="ghost" onClick={() => decide(s.id, 'ditolak', String(s.md))} />
                  </HStack>
                ) : <Text color="secondary">—</Text>}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VStack>
  );
}
