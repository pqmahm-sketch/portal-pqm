import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { Selector } from '@astryxdesign/core/Selector';
import { FileInput } from '@astryxdesign/core/FileInput';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { MD_LIST } from '../data';
import { getSubs, addSub, nextId, type Sub } from '../store';
import { PageHead, Section, StatusTag } from '../ui';

export function AmoreBanding({ user }: { user: { name: string; org: string } }) {
  const [f, setF] = useState<Record<string, any>>({ md: user.org });
  const [bukti, setBukti] = useState<File[]>([]);
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const [tick, setTick] = useState(0);
  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));

  const REQ: Array<[string, string]> = [['ahassNo', 'No. AHASS'], ['ahassNama', 'Nama AHASS'], ['claim', 'No. Claim'], ['rangka', 'No. Rangka'], ['alasan', 'Alasan Banding']];
  function record(status: string): Sub {
    return { id: nextId('BND'), type: 'banding', md: user.org, status, tgl: new Date().toISOString().slice(0, 10), ahassNo: f.ahassNo || '', ahassNama: f.ahassNama || '', claim: f.claim || '', rangka: f.rangka || '', alasan: f.alasan || '', hasil: '-' };
  }
  function reset() { setF({ md: user.org }); setBukti([]); }
  function onDraft() { const r = addSub(record('draft')); setNotice({ status: 'success', title: 'Draft tersimpan', description: `${r.id} disimpan sebagai draft.` }); reset(); setTick((t) => t + 1); }
  function onSend() {
    const miss = REQ.filter(([k]) => !f[k]).map(([, l]) => l);
    if (miss.length) { setNotice({ status: 'error', title: `Lengkapi ${miss.length} kolom wajib`, description: miss.join(', ') }); return; }
    const r = addSub(record('diajukan')); setNotice({ status: 'success', title: 'Banding terkirim', description: `${r.id} dikirim ke AHM.` }); reset(); setTick((t) => t + 1);
  }

  const bnd = getSubs().filter((s) => s.type === 'banding' && s.md === user.org);
  void tick;

  return (
    <VStack gap={5}>
      <PageHead title="Banding Penilaian Video LCR" desc="Ajukan banding atas hasil penilaian video treatment LCR yang menurut Anda belum sesuai." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}

      <Section title="Form Banding">
        <Grid columns={{ minWidth: 220 }} gap={3}>
          <Selector label="Main Dealer" options={MD_LIST} value={f.md} onChange={(v) => upd('md', v)} />
          <TextInput label="No. AHASS" isRequired value={f.ahassNo || ''} onChange={(v) => upd('ahassNo', v)} placeholder="00137" />
          <TextInput label="Nama AHASS" isRequired value={f.ahassNama || ''} onChange={(v) => upd('ahassNama', v)} placeholder="Indako Makmur" />
          <TextInput label="No. Claim" isRequired value={f.claim || ''} onChange={(v) => upd('claim', v)} placeholder="CLM-2026-xxxxx" />
          <TextInput label="No. Rangka" isRequired value={f.rangka || ''} onChange={(v) => upd('rangka', v)} placeholder="MH1…" />
        </Grid>
        <TextArea label="Alasan Pengajuan Banding" isRequired rows={3} value={f.alasan || ''} onChange={(v) => upd('alasan', v)} placeholder="Jelaskan alasan banding & rujukan SOP yang relevan…" />
        <FileInput label="Bukti Pendukung (JPEG/JPG/PNG, maks 10 MB, boleh >1)" isMultiple accept=".jpg,.jpeg,.png" maxSize={10 * 1024 * 1024} value={bukti} onChange={(files) => setBukti((files as File[]) || [])} />
      </Section>

      <HStack gap={2} justify="end" wrap="wrap">
        <Button label="Simpan Draft" variant="secondary" onClick={onDraft} />
        <Button label="Kirim Banding" variant="primary" onClick={onSend} />
      </HStack>

      <VStack gap={2}>
        <PageHead title="Riwayat Banding" />
        {bnd.length === 0 ? <Card padding={4}><Text color="secondary">Belum ada banding.</Text></Card> : (
          <Table>
            <TableHeader><TableRow>
              <TableHeaderCell>No. ID Banding</TableHeaderCell><TableHeaderCell>Tanggal Pengajuan</TableHeaderCell>
              <TableHeaderCell>No. AHASS</TableHeaderCell><TableHeaderCell>Nama AHASS</TableHeaderCell>
              <TableHeaderCell>No. Claim</TableHeaderCell><TableHeaderCell>No. Rangka</TableHeaderCell>
              <TableHeaderCell>Status Banding</TableHeaderCell><TableHeaderCell>Hasil Banding</TableHeaderCell>
            </TableRow></TableHeader>
            <TableBody>
              {bnd.slice().reverse().map((s) => (
                <TableRow key={s.id}>
                  <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
                  <TableCell>{s.tgl}</TableCell>
                  <TableCell>{String(s.ahassNo)}</TableCell>
                  <TableCell>{String(s.ahassNama)}</TableCell>
                  <TableCell>{String(s.claim)}</TableCell>
                  <TableCell>{String(s.rangka)}</TableCell>
                  <TableCell><StatusTag status={s.status} /></TableCell>
                  <TableCell>{s.hasil && s.hasil !== '-' ? <Text weight="bold">{String(s.hasil)}</Text> : <Text color="secondary">—</Text>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </VStack>
    </VStack>
  );
}
