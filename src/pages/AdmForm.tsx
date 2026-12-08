import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Selector } from '@astryxdesign/core/Selector';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { PageHead, Section } from '../ui';

type Col = { l: string; t: string; req: boolean };
const KEY = 'qp_formdef';
const FORM_NAMES: Record<string, string> = {
  lkh: 'LKH MD — Laporan Kualitas', pud: 'PUD — Deklarasi', bnd: 'AMORE — Banding Penilaian', smp: 'AMORE — Sampling Ulang',
};
const DEFAULTS: Record<string, Col[]> = {
  lkh: [{ l: 'Judul Laporan', t: 'Teks', req: true }, { l: 'Type Motor', t: 'Dropdown', req: true }, { l: 'No. Rangka', t: 'Teks', req: true }, { l: 'Rank', t: 'Dropdown', req: true }, { l: 'Foto Nomor Rangka', t: 'Berkas (JPG/PNG)', req: true }],
  pud: [{ l: 'Kategori PUD', t: 'Dropdown', req: true }, { l: 'No. Frame', t: 'Teks', req: true }, { l: 'No. Engine', t: 'Teks', req: true }, { l: 'Surat Pernyataan', t: 'Berkas (PDF)', req: true }],
  bnd: [{ l: 'No. Claim', t: 'Teks', req: true }, { l: 'No. Rangka', t: 'Teks', req: true }, { l: 'Alasan Banding', t: 'Teks panjang', req: true }, { l: 'Bukti Pendukung', t: 'Berkas (JPG/PNG)', req: true }],
  smp: [{ l: 'No. Claim', t: 'Teks', req: true }, { l: 'Tanggal Entry', t: 'Tanggal', req: true }, { l: 'Tanggal Sampling AHM', t: 'Tanggal', req: false }],
};
const TYPES = ['Teks', 'Teks panjang', 'Angka', 'Tanggal', 'Dropdown', 'Berkas (JPG/PNG)', 'Berkas (PDF)'];

function load(): Record<string, Col[]> { try { return JSON.parse(localStorage.getItem(KEY) || '') || DEFAULTS; } catch { return DEFAULTS; } }
function save(d: Record<string, Col[]>) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* ignore */ } }

export function AdmForm() {
  const [defs, setDefs] = useState<Record<string, Col[]>>(load);
  const [cur, setCur] = useState('lkh');
  const [open, setOpen] = useState(false);
  const [nl, setNl] = useState('');
  const [nt, setNt] = useState('Teks');
  const cols = defs[cur] || [];
  const commit = (d: Record<string, Col[]>) => { setDefs({ ...d }); save(d); };

  function toggleReq(i: number) { const d = { ...defs, [cur]: cols.map((c, idx) => (idx === i ? { ...c, req: !c.req } : c)) }; commit(d); }
  function del(i: number) { const d = { ...defs, [cur]: cols.filter((_, idx) => idx !== i) }; commit(d); }
  function add() { if (!nl.trim()) return; const d = { ...defs, [cur]: [...cols, { l: nl.trim(), t: nt, req: false }] }; commit(d); setNl(''); setNt('Teks'); setOpen(false); }

  return (
    <VStack gap={5}>
      <PageHead title="Kelola Form & Kolom" desc="Tambah, ubah, atau hapus kolom pada tiap form tanpa menyentuh database. Perubahan langsung berlaku untuk Main Dealer." />
      <Banner status="info" container="section" collapsible={false} title="Khusus AHM" description="Hanya pengguna AHM yang dapat mengubah struktur form. Setiap perubahan tercatat & dapat ditinjau." />

      <Card padding={4}>
        <HStack gap={3} vAlign="end" wrap="wrap">
          <Selector label="Pilih form" options={Object.keys(FORM_NAMES).map((k) => ({ value: k, label: FORM_NAMES[k] }))} value={cur} onChange={(v) => v && setCur(v)} />
          <Button label="+ Tambah Kolom" variant="primary" onClick={() => setOpen(true)} />
        </HStack>
      </Card>

      <Section title={FORM_NAMES[cur]} subtitle={`${cols.length} kolom`}>
        <Table>
          <TableHeader><TableRow>
            <TableHeaderCell>Nama Kolom</TableHeaderCell><TableHeaderCell>Tipe</TableHeaderCell>
            <TableHeaderCell>Wajib</TableHeaderCell><TableHeaderCell> </TableHeaderCell>
          </TableRow></TableHeader>
          <TableBody>
            {cols.map((c, i) => (
              <TableRow key={i}>
                <TableCell><Text weight="semibold">{c.l}</Text></TableCell>
                <TableCell><Text type="supporting" color="secondary">{c.t}</Text></TableCell>
                <TableCell>
                  <HStack gap={1} vAlign="center">
                    <StatusDot variant={c.req ? 'success' : 'neutral'} label={c.req ? 'Wajib' : 'Opsional'} />
                    <Text type="supporting">{c.req ? 'Wajib' : 'Opsional'}</Text>
                  </HStack>
                </TableCell>
                <TableCell>
                  <HStack gap={1}>
                    <Button label={c.req ? 'Jadikan Opsional' : 'Jadikan Wajib'} size="sm" variant="ghost" onClick={() => toggleReq(i)} />
                    <Button label="Hapus" size="sm" variant="ghost" onClick={() => del(i)} />
                  </HStack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Dialog isOpen={open} onOpenChange={setOpen} width={440}>
        <DialogHeader title="Tambah Kolom Baru" onOpenChange={setOpen} />
        <VStack gap={3} padding={5}>
          <TextInput label="Nama kolom" isRequired value={nl} onChange={setNl} placeholder="cth. Nomor WhatsApp PIC" />
          <Selector label="Tipe kolom" options={TYPES} value={nt} onChange={(v) => v && setNt(v)} />
          <HStack gap={2} justify="end">
            <Button label="Batal" variant="ghost" onClick={() => setOpen(false)} />
            <Button label="Tambah Kolom" variant="primary" onClick={add} />
          </HStack>
        </VStack>
      </Dialog>
    </VStack>
  );
}
