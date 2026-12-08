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
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { MD_LIST } from '../data';
import { getSubs, addSub, nextId, type Sub } from '../store';
import { PageHead, Section, StatusTag } from '../ui';

export function AmoreSampling({ user }: { user: { name: string; org: string } }) {
  const [f, setF] = useState<Record<string, any>>({ md: user.org });
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const [tick, setTick] = useState(0);
  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));

  const REQ: Array<[string, string]> = [['ahassNo', 'No. AHASS'], ['ahassNama', 'Nama AHASS'], ['claim', 'No. Claim']];
  function record(status: string): Sub {
    return { id: nextId('SMP'), type: 'sampling', md: user.org, status, tgl: new Date().toISOString().slice(0, 10), ahassNo: f.ahassNo || '', ahassNama: f.ahassNama || '', claim: f.claim || '', rangka: f.rangka || '', tglEntry: f.tglEntry || '', tglReject: f.tglReject || '', tglSampling: f.tglSampling || '' };
  }
  function reset() { setF({ md: user.org }); }
  function onDraft() { const r = addSub(record('draft')); setNotice({ status: 'success', title: 'Draft tersimpan', description: `${r.id} disimpan sebagai draft.` }); reset(); setTick((t) => t + 1); }
  function onSend() {
    const miss = REQ.filter(([k]) => !f[k]).map(([, l]) => l);
    if (miss.length) { setNotice({ status: 'error', title: `Lengkapi ${miss.length} kolom wajib`, description: miss.join(', ') }); return; }
    const r = addSub(record('diproses')); setNotice({ status: 'success', title: 'Pengajuan terkirim', description: `${r.id} dikirim ke AHM.` }); reset(); setTick((t) => t + 1);
  }

  const smp = getSubs().filter((s) => s.type === 'sampling' && s.md === user.org);
  void tick;

  return (
    <VStack gap={5}>
      <PageHead title="Sampling Ulang Video LCR" desc="Ajukan permintaan sampling ulang video treatment LCR kepada AHM." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}

      <Section title="Form Sampling Ulang">
        <Grid columns={{ minWidth: 220 }} gap={3}>
          <Selector label="Main Dealer" options={MD_LIST} value={f.md} onChange={(v) => upd('md', v)} />
          <TextInput label="No. AHASS" isRequired value={f.ahassNo || ''} onChange={(v) => upd('ahassNo', v)} placeholder="00286" />
          <TextInput label="Nama AHASS" isRequired value={f.ahassNama || ''} onChange={(v) => upd('ahassNama', v)} placeholder="Sungai Mas" />
          <TextInput label="No. Claim" isRequired value={f.claim || ''} onChange={(v) => upd('claim', v)} placeholder="CLM-2026-xxxxx" />
          <DateInput label="Tanggal Entry" value={f.tglEntry || undefined} onChange={(v) => upd('tglEntry', v || '')} />
          <DateInput label="Tanggal Rejected MD" value={f.tglReject || undefined} onChange={(v) => upd('tglReject', v || '')} />
          <DateInput label="Tanggal Sampling AHM" value={f.tglSampling || undefined} onChange={(v) => upd('tglSampling', v || '')} />
        </Grid>
      </Section>

      <HStack gap={2} justify="end" wrap="wrap">
        <Button label="Simpan Draft" variant="secondary" onClick={onDraft} />
        <Button label="Ajukan Sampling Ulang" variant="primary" onClick={onSend} />
      </HStack>

      <VStack gap={2}>
        <PageHead title="Riwayat Sampling Ulang" />
        {smp.length === 0 ? <Card padding={4}><Text color="secondary">Belum ada pengajuan.</Text></Card> : (
          <Table>
            <TableHeader><TableRow>
              <TableHeaderCell>No. ID Sampling Ulang</TableHeaderCell><TableHeaderCell>Tanggal Pengajuan</TableHeaderCell>
              <TableHeaderCell>No. AHASS</TableHeaderCell><TableHeaderCell>Nama AHASS</TableHeaderCell>
              <TableHeaderCell>No. Claim</TableHeaderCell><TableHeaderCell>No. Rangka</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow></TableHeader>
            <TableBody>
              {smp.slice().reverse().map((s) => (
                <TableRow key={s.id}>
                  <TableCell><Text weight="semibold">{s.id}</Text></TableCell>
                  <TableCell>{s.tgl}</TableCell>
                  <TableCell>{String(s.ahassNo)}</TableCell>
                  <TableCell>{String(s.ahassNama)}</TableCell>
                  <TableCell>{String(s.claim)}</TableCell>
                  <TableCell>{String(s.rangka || '-')}</TableCell>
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
