import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { DateInput } from '@astryxdesign/core/DateInput';
import { Selector } from '@astryxdesign/core/Selector';
import { FileInput } from '@astryxdesign/core/FileInput';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { MD_LIST, PUD_CATEGORIES } from '../data';
import { getSubs, addSub, nextId, type Sub } from '../store';
import { PageHead, Section, StatusTag } from '../ui';

export function PudInput({ user }: { user: { name: string; org: string } }) {
  const [f, setF] = useState<Record<string, any>>({ md: user.org });
  const [surat, setSurat] = useState<File | null>(null);
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const [tick, setTick] = useState(0);
  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));

  const REQ: Array<[string, string]> = [
    ['kategori', 'Kategori PUD'], ['ahassNo', 'No. AHASS'], ['ahassNama', 'Nama AHASS'],
    ['tgl', 'Tanggal Pernyataan'], ['frame', 'No. Frame'], ['engine', 'No. Engine'],
  ];

  function record(status: string): Sub {
    return {
      id: nextId('PUD'), type: 'pud', md: user.org, status, tgl: f.tgl || new Date().toISOString().slice(0, 10),
      kategori: f.kategori || '', ahassNo: f.ahassNo || '', ahassNama: f.ahassNama || '', frame: f.frame || '', engine: f.engine || '',
    };
  }
  function reset() { setF({ md: user.org }); setSurat(null); }
  function onDraft() { const r = addSub(record('draft')); setNotice({ status: 'success', title: 'Draft tersimpan', description: `${r.id} disimpan sebagai draft.` }); reset(); setTick((t) => t + 1); }
  function onSend() {
    const miss = REQ.filter(([k]) => !f[k]).map(([, l]) => l);
    if (miss.length) { setNotice({ status: 'error', title: `Lengkapi ${miss.length} kolom wajib`, description: miss.join(', ') }); return; }
    const r = addSub(record('diajukan')); setNotice({ status: 'success', title: 'Deklarasi diajukan', description: `${r.id} dikirim ke AHM untuk persetujuan.` }); reset(); setTick((t) => t + 1);
  }

  const pud = getSubs().filter((s) => s.type === 'pud' && s.md === user.org);
  void tick;

  return (
    <VStack gap={5}>
      <PageHead title="Deklarasi PUD" desc="Ajukan deklarasi PUD beserta surat pernyataan. Setelah diajukan, deklarasi diperiksa & disetujui oleh AHM." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}

      <Section title="Form Deklarasi">
        <Grid columns={{ minWidth: 220 }} gap={3}>
          <Selector label="Main Dealer" options={MD_LIST} value={f.md} onChange={(v) => upd('md', v)} />
          <Selector label="Kategori PUD" isRequired options={PUD_CATEGORIES} value={f.kategori || null} onChange={(v) => upd('kategori', v)} placeholder="Pilih kategori" />
          <TextInput label="No. AHASS" isRequired value={f.ahassNo || ''} onChange={(v) => upd('ahassNo', v)} placeholder="00137" />
          <TextInput label="Nama AHASS" isRequired value={f.ahassNama || ''} onChange={(v) => upd('ahassNama', v)} placeholder="Indako Makmur" />
          <DateInput label="Tanggal Pernyataan Deklarasi" isRequired value={f.tgl || undefined} onChange={(v) => upd('tgl', v || '')} />
          <TextInput label="No. Frame" isRequired value={f.frame || ''} onChange={(v) => upd('frame', v)} placeholder="MH1…" />
          <TextInput label="No. Engine" isRequired value={f.engine || ''} onChange={(v) => upd('engine', v)} placeholder="JF…" />
        </Grid>
        <VStack gap={1}>
          <Text type="label" color="secondary">Status Deklarasi</Text>
          <Text color="secondary">Otomatis menjadi “Diajukan” setelah dikirim.</Text>
        </VStack>
        <FileInput label="Upload Surat Pernyataan Deklarasi (PDF)" accept=".pdf" maxSize={10 * 1024 * 1024} value={surat} onChange={(file) => setSurat((file as File) || null)} placeholder="Pilih berkas PDF" />
      </Section>

      <HStack gap={2} justify="end" wrap="wrap">
        <Button label="Simpan Draft" variant="secondary" onClick={onDraft} />
        <Button label="Ajukan ke AHM" variant="primary" onClick={onSend} />
      </HStack>

      <VStack gap={2}>
        <PageHead title="Riwayat Deklarasi" />
        {pud.length === 0 ? <Card padding={4}><Text color="secondary">Belum ada deklarasi.</Text></Card> : (
          <Table>
            <TableHeader><TableRow>
              <TableHeaderCell>No. ID Deklarasi</TableHeaderCell><TableHeaderCell>Tanggal Pengajuan</TableHeaderCell>
              <TableHeaderCell>No. AHASS</TableHeaderCell><TableHeaderCell>Nama AHASS</TableHeaderCell>
              <TableHeaderCell>No. Frame</TableHeaderCell><TableHeaderCell>Status</TableHeaderCell>
            </TableRow></TableHeader>
            <TableBody>
              {pud.slice().reverse().map((s) => (
                <TableRow key={s.id}>
                  <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
                  <TableCell>{s.tgl}</TableCell>
                  <TableCell>{String(s.ahassNo)}</TableCell>
                  <TableCell>{String(s.ahassNama)}</TableCell>
                  <TableCell>{String(s.frame)}</TableCell>
                  <TableCell><StatusTag status={s.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </VStack>
    </VStack>
  );
}
