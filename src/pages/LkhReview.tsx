import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { DateInput } from '@astryxdesign/core/DateInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { Selector } from '@astryxdesign/core/Selector';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { getSubs, updateSub } from '../store';
import { PageHead, Section, StatusTag } from '../ui';

export function LkhReview() {
  const open = getSubs().filter((s) => s.type === 'lkh' && s.status !== 'draft');
  const [id, setId] = useState<string | null>(open[0]?.id ?? null);
  const [f, setF] = useState<Record<string, any>>({ tglNilai: new Date().toISOString().slice(0, 10), nilai: null });
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const [tick, setTick] = useState(0);
  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));
  void tick;

  const options = open.map((s) => ({ value: s.id, label: `${s.id} — ${String(s.md).split(' · ')[0]} · ${s.judul}` }));

  function onSend() {
    if (!id) { setNotice({ status: 'error', title: 'Pilih laporan', description: 'Pilih No. LKH MD terlebih dahulu.' }); return; }
    if (f.nilai == null || f.nilai === '') { setNotice({ status: 'error', title: 'Isi nilai', description: 'Nilai wajib diisi (0–100).' }); return; }
    updateSub(id, { nilai: Number(f.nilai), tglNilai: f.tglNilai, status: 'selesai', review: { kelengkapan: f.cKelengkapan, analisa: f.cAnalisa, trend: f.cTrend, ilustrasi: f.cIlustrasi } });
    setNotice({ status: 'success', title: 'Penilaian terkirim', description: `${id} dinilai ${f.nilai} & tersambung ke Riwayat Laporan Main Dealer.` });
    setF({ tglNilai: new Date().toISOString().slice(0, 10), nilai: null });
    setTick((t) => t + 1);
  }

  const done = getSubs().filter((s) => s.type === 'lkh' && s.nilai != null);

  return (
    <VStack gap={5}>
      <PageHead title="Review Laporan LKH MD" desc="Verifikasi & nilai laporan yang dikirim Main Dealer. Hasil penilaian otomatis tersambung ke Riwayat Laporan Main Dealer." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}

      <Section title="Form Penilaian">
        <Grid columns={{ minWidth: 240 }} gap={3}>
          <Selector label="No. LKH MD" options={options} value={id} onChange={(v) => setId(v)} placeholder="Pilih laporan" />
          <DateInput label="Tanggal Penilaian" isRequired value={f.tglNilai || undefined} onChange={(v) => upd('tglNilai', v || '')} />
          <NumberInput label="Nilai" isRequired min={0} max={100} value={f.nilai} onChange={(v) => upd('nilai', v)} placeholder="0 – 100" />
        </Grid>
        <TextArea label="Catatan Verifikasi Kelengkapan Unit" rows={2} value={f.cKelengkapan || ''} onChange={(v) => upd('cKelengkapan', v)} />
        <TextArea label="Catatan Verifikasi Analisa AHASS dan MD" rows={2} value={f.cAnalisa || ''} onChange={(v) => upd('cAnalisa', v)} />
        <TextArea label="Catatan Verifikasi Trend Data" rows={2} value={f.cTrend || ''} onChange={(v) => upd('cTrend', v)} />
        <TextArea label="Catatan Verifikasi Ilustrasi Kasus" rows={2} value={f.cIlustrasi || ''} onChange={(v) => upd('cIlustrasi', v)} />
      </Section>

      <HStack justify="end">
        <Button label="Kirim Penilaian" variant="primary" onClick={onSend} />
      </HStack>

      <VStack gap={2}>
        <PageHead title="Riwayat Penilaian" />
        {done.length === 0 ? <Card padding={4}><Text color="secondary">Belum ada penilaian.</Text></Card> : (
          <Table>
            <TableHeader><TableRow>
              <TableHeaderCell>No. LKH MD</TableHeaderCell><TableHeaderCell>Tanggal Penilaian</TableHeaderCell>
              <TableHeaderCell>Judul Laporan</TableHeaderCell><TableHeaderCell>Part No.</TableHeaderCell>
              <TableHeaderCell>No. Rangka</TableHeaderCell><TableHeaderCell>Status</TableHeaderCell><TableHeaderCell>Nilai</TableHeaderCell>
            </TableRow></TableHeader>
            <TableBody>
              {done.slice().reverse().map((s) => (
                <TableRow key={s.id}>
                  <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
                  <TableCell>{String(s.tglNilai || '-')}</TableCell>
                  <TableCell>{String(s.judul)}</TableCell>
                  <TableCell>{String(s.partNo || '-')}</TableCell>
                  <TableCell>{String(s.rangka || '-')}</TableCell>
                  <TableCell><StatusTag status={s.status} /></TableCell>
                  <TableCell><Text weight="bold">{String(s.nilai)}</Text></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </VStack>
    </VStack>
  );
}
