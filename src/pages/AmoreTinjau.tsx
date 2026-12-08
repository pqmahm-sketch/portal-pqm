import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { Selector } from '@astryxdesign/core/Selector';
import { PROC_OPTIONS, BANDING_RESULT } from '../data';
import { getSubs, updateSub } from '../store';
import { PageHead, Section } from '../ui';

export function AmoreTinjau() {
  const bandings = getSubs().filter((s) => s.type === 'banding');
  const [id, setId] = useState<string | null>(bandings[0]?.id ?? null);
  const [f, setF] = useState<Record<string, any>>({ flinkote: 'Sesuai', regulator: 'Sesuai', timer: 'Sesuai', markingSelang: 'Sesuai', markingFrame: 'Sesuai', hasil: 'Diterima' });
  const [notice, setNotice] = useState<{ status: 'success' | 'error'; title: string; description?: string } | null>(null);
  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));
  const sel = bandings.find((b) => b.id === id);

  const options = bandings.map((b) => ({ value: b.id, label: `${b.id} — ${b.claim} · ${b.ahassNama}` }));

  function onSend() {
    if (!id || !sel) { setNotice({ status: 'error', title: 'Pilih banding', description: 'Pilih No. ID Banding terlebih dahulu.' }); return; }
    const status = f.hasil === 'Ditolak' ? 'ditolak' : 'diterima';
    updateSub(id, { status, hasil: f.hasil, tinjau: { ...f } });
    setNotice({ status: 'success', title: 'Hasil tinjauan terkirim', description: `${id} → Hasil: ${f.hasil}. Tersambung ke banding Main Dealer.` });
  }

  return (
    <VStack gap={5}>
      <PageHead title="Tinjau Ulang Banding" desc="Lakukan tinjau ulang proses treatment LCR atas banding yang diajukan. Hasil tinjauan tersambung ke status banding Main Dealer." />
      {notice ? <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} /> : null}

      <Section title="Form Tinjau Ulang">
        <Grid columns={{ minWidth: 220 }} gap={3}>
          <Selector label="No. ID Banding" options={options} value={id} onChange={(v) => setId(v)} placeholder="Pilih banding" />
          <TextInput label="No. AHASS" value={String(sel?.ahassNo ?? '')} onChange={() => {}} isDisabled />
          <TextInput label="Nama AHASS" value={String(sel?.ahassNama ?? '')} onChange={() => {}} isDisabled />
          <TextInput label="No. Claim" value={String(sel?.claim ?? '')} onChange={() => {}} isDisabled />
          <TextInput label="No. Rangka" value={String(sel?.rangka ?? '')} onChange={() => {}} isDisabled />
          <Selector label="Proses Aplikasi Flinkote" options={PROC_OPTIONS} value={f.flinkote} onChange={(v) => upd('flinkote', v)} />
          <Selector label="Proses Setting Regulator" options={PROC_OPTIONS} value={f.regulator} onChange={(v) => upd('regulator', v)} />
          <Selector label="Proses Timer" options={PROC_OPTIONS} value={f.timer} onChange={(v) => upd('timer', v)} />
          <Selector label="Marking Garis Pada Selang" options={PROC_OPTIONS} value={f.markingSelang} onChange={(v) => upd('markingSelang', v)} />
          <Selector label="Proses Marking Frame Body" options={PROC_OPTIONS} value={f.markingFrame} onChange={(v) => upd('markingFrame', v)} />
          <Selector label="Hasil Banding" isRequired options={BANDING_RESULT} value={f.hasil} onChange={(v) => upd('hasil', v)} />
        </Grid>
        <TextArea label="Catatan" rows={3} value={f.catatan || ''} onChange={(v) => upd('catatan', v)} placeholder="Catatan hasil tinjauan…" />
      </Section>

      <HStack justify="end">
        <Button label="Kirim Hasil Tinjauan" variant="primary" onClick={onSend} />
      </HStack>
    </VStack>
  );
}
