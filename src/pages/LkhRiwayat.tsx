import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Banner } from '@astryxdesign/core/Banner';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { getSubs, type Sub } from '../store';
import { PageHead, KpiCard, StatusTag } from '../ui';

function Row({ k, v }: { k: string; v: string }) {
  return (
    <VStack gap={0}>
      <Text type="supporting" color="secondary">{k}</Text>
      <Text>{v || '-'}</Text>
    </VStack>
  );
}

export function LkhRiwayat() {
  const lkh = getSubs().filter((s) => s.type === 'lkh' && s.status !== 'draft');
  const [detail, setDetail] = useState<Sub | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <VStack gap={5}>
      <PageHead title="Riwayat LKH MD" desc="Kumpulan seluruh laporan yang dikirim Main Dealer (lintas MD). Halaman ini hanya untuk melihat & mengunduh laporan — tidak ada pengisian." />
      {notice ? <Banner status="info" container="section" collapsible={false} title={notice} isDismissable onDismiss={() => setNotice(null)} /> : null}
      <Grid columns={{ minWidth: 220 }} gap={4}>
        <KpiCard label="Total laporan masuk" value={lkh.length} note="dari seluruh MD" />
        <KpiCard label="Belum dinilai" value={lkh.filter((s) => s.status !== 'selesai').length} note="perlu review" />
        <KpiCard label="Sudah dinilai" value={lkh.filter((s) => s.status === 'selesai').length} />
      </Grid>

      <Table>
        <TableHeader><TableRow>
          <TableHeaderCell>No. LKH MD</TableHeaderCell><TableHeaderCell>Main Dealer</TableHeaderCell>
          <TableHeaderCell>Judul Laporan</TableHeaderCell><TableHeaderCell>No. AHASS</TableHeaderCell>
          <TableHeaderCell>No. Rangka</TableHeaderCell><TableHeaderCell>Tanggal</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell><TableHeaderCell> </TableHeaderCell>
        </TableRow></TableHeader>
        <TableBody>
          {lkh.slice().reverse().map((s) => (
            <TableRow key={s.id}>
              <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
              <TableCell><Text type="supporting">{String(s.md)}</Text></TableCell>
              <TableCell>{String(s.judul)}</TableCell>
              <TableCell>{String(s.ahassNo || '-')}</TableCell>
              <TableCell>{String(s.rangka || '-')}</TableCell>
              <TableCell>{s.tgl}</TableCell>
              <TableCell><StatusTag status={s.status} /></TableCell>
              <TableCell>
                <HStack gap={1}>
                  <Button label="Lihat" size="sm" variant="secondary" onClick={() => setDetail(s)} />
                  <Button label="Unduh" size="sm" variant="ghost" onClick={() => setNotice(`Berkas PDF ${s.id} diunduh (simulasi prototipe).`)} />
                </HStack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog isOpen={detail != null} onOpenChange={(o) => { if (!o) setDetail(null); }} width={560}>
        <DialogHeader title={`Laporan ${detail?.id ?? ''}`} onOpenChange={(o) => { if (!o) setDetail(null); }} />
        {detail ? (
          <VStack gap={3} padding={5}>
            <HStack gap={2} wrap="wrap"><StatusTag status={detail.status} /></HStack>
            <Text weight="semibold" size="lg">{String(detail.judul)}</Text>
            <VStack gap={2}>
              <Row k="Main Dealer" v={String(detail.md)} />
              <Row k="No. AHASS / Nama" v={`${detail.ahassNo || '-'} · ${detail.ahassNama || '-'}`} />
              <Row k="No. Rangka" v={String(detail.rangka || '-')} />
              <Row k="No. Mesin" v={String(detail.mesin || '-')} />
              <Row k="Part No. / Nama" v={`${detail.partNo || '-'} · ${detail.namaPart || '-'}`} />
              <Row k="Type / Rank" v={`${detail.tipe || '-'} · Rank ${detail.rank || '-'}`} />
              <Row k="Tanggal" v={String(detail.tgl)} />
              <Row k="Nilai" v={detail.nilai != null ? String(detail.nilai) : 'belum dinilai'} />
            </VStack>
            <Banner status="info" collapsible={false} title="Lampiran" description={`Berkas LKH ${detail.id}.pdf — gunakan tombol unduh pada tabel.`} />
          </VStack>
        ) : null}
      </Dialog>
    </VStack>
  );
}
