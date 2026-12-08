import { useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Card } from '@astryxdesign/core/Card';
import { Banner } from '@astryxdesign/core/Banner';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { DateInput } from '@astryxdesign/core/DateInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { Selector } from '@astryxdesign/core/Selector';
import { FileInput } from '@astryxdesign/core/FileInput';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell } from '@astryxdesign/core/Table';
import { MD_LIST, TYPE_MOTOR, RANKS, SERVIS_TYPES } from '../data';
import { getSubs, addSub, updateSub, nextId, type Sub } from '../store';

type ServisRow = { tipe: string; tgl: string; ahass: string; km: number | null; keluhan: string };
type Notice = { status: 'success' | 'error' | 'warning'; title: string; description?: string } | null;

const REQUIRED: Array<[string, string]> = [
  ['tipe', 'Type Motor'], ['rangka', 'No. Rangka'], ['mesin', 'No. Mesin'], ['km', 'KM'],
  ['nopol', 'No. Polisi'], ['partNo', 'No. Part'], ['namaPart', 'Nama Part'], ['symptom', 'Symptom'], ['rank', 'Rank'],
  ['ahassNo', 'No. AHASS'], ['ahassNama', 'Nama AHASS'], ['konsumen', 'Nama Konsumen'], ['telpKons', 'No. Telp Konsumen'],
  ['tglBeli', 'Tgl. Pembelian'], ['tglKejadian', 'Tgl. Kejadian'], ['tglAhass', 'Tgl. AHASS Terima Info'], ['tglMd', 'Tgl. MD Terima Info'],
  ['kerja', 'Pekerjaan'], ['kota', 'Kota'], ['alamat', 'Alamat'],
  ['kronologi', 'Kronologis Kejadian'], ['analisaAhass', 'Analisa AHASS'], ['analisaMd', 'Analisa Main Dealer'],
];

const PHOTO_SLOTS = [
  'Foto Tampak Depan', 'Foto Tampak Belakang', 'Foto Tampak Kanan', 'Foto Tampak Kiri',
  'Foto Part Bermasalah', 'Foto Nomor Rangka', 'Foto Nomor Mesin', 'Foto Tempat Kejadian', 'Foto Analisa Main Dealer',
];

export function LkhInput({ user }: { user: { name: string; org: string } }) {
  const empty: Record<string, any> = { md: user.org };
  const [f, setF] = useState<Record<string, any>>({ ...empty });
  const [servis, setServis] = useState<ServisRow[]>([{ tipe: 'KPB 1', tgl: '', ahass: '', km: null, keluhan: '' }]);
  const [photos, setPhotos] = useState<Record<string, File[]>>({});
  const [notice, setNotice] = useState<Notice>(null);
  const [tick, setTick] = useState(0);

  const upd = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));
  const updServis = (i: number, k: keyof ServisRow, v: any) =>
    setServis((rows) => rows.map((r, idx) => (idx === i ? { ...r, [k]: v } : r)));
  const addRow = () => setServis((r) => [...r, { tipe: 'KPB 1', tgl: '', ahass: '', km: null, keluhan: '' }]);
  const delRow = (i: number) => setServis((r) => (r.length > 1 ? r.filter((_, idx) => idx !== i) : r));

  function makeRecord(status: string): Sub {
    const judul = [f.tipe, f.symptom || f.namaPart].filter(Boolean).join(' – ') || 'Laporan kualitas';
    return {
      id: nextId('LKHMD'), type: 'lkh', md: user.org, status,
      tgl: f.tglBuat || new Date().toISOString().slice(0, 10),
      judul, rangka: f.rangka || '', mesin: f.mesin || '', tipe: f.tipe || '', partNo: f.partNo || '',
      namaPart: f.namaPart || '', rank: f.rank || '', ahassNo: f.ahassNo || '', ahassNama: f.ahassNama || '',
      symptom: f.symptom || '', servis, nilai: null,
    };
  }

  function reset() {
    setF({ ...empty });
    setServis([{ tipe: 'KPB 1', tgl: '', ahass: '', km: null, keluhan: '' }]);
    setPhotos({});
  }

  function onDraft() {
    const rec = makeRecord('draft');
    addSub(rec);
    setNotice({ status: 'success', title: 'Draft tersimpan', description: `Laporan ${rec.id} disimpan sebagai draft dan masih bisa diedit.` });
    reset();
    setTick((t) => t + 1);
    window.scrollTo(0, 0);
  }

  function onSend() {
    const missing = REQUIRED.filter(([k]) => {
      const v = f[k];
      return v === undefined || v === null || v === '';
    }).map(([, label]) => label);
    if (missing.length) {
      setNotice({ status: 'error', title: `Lengkapi ${missing.length} kolom wajib`, description: missing.slice(0, 6).join(', ') + (missing.length > 6 ? ', …' : '') });
      window.scrollTo(0, 0);
      return;
    }
    const rec = makeRecord('terkirim');
    addSub(rec);
    setNotice({ status: 'success', title: 'Laporan terkirim', description: `Laporan ${rec.id} telah dikirim ke AHM untuk diperiksa & dinilai.` });
    reset();
    setTick((t) => t + 1);
    window.scrollTo(0, 0);
  }

  const T = (name: string, label: string, opts: { req?: boolean; type?: any; ph?: string } = {}) => (
    <TextInput label={label} value={f[name] || ''} onChange={(v) => upd(name, v)} isRequired={opts.req} type={opts.type} placeholder={opts.ph} />
  );
  const D = (name: string, label: string) => (
    <DateInput label={label} isRequired value={f[name] || undefined} onChange={(v) => upd(name, v || '')} />
  );
  const A = (name: string, label: string, req = true) => (
    <TextArea label={label} value={f[name] || ''} onChange={(v) => upd(name, v)} isRequired={req} rows={3} placeholder={`${label}…`} />
  );

  const drafts = getSubs().filter((s) => s.type === 'lkh' && s.status === 'draft' && s.md === user.org);
  void tick; // re-read drafts after save

  return (
    <VStack gap={5}>
      <VStack gap={1}>
        <Heading level={3}>Input Laporan Kualitas Honda Main Dealer</Heading>
        <Text color="secondary">
          Lengkapi laporan sesuai formulir LKH MD. Kolom bertanda <Text color="accent">*</Text> wajib diisi.
          Simpan sebagai draft untuk dilanjutkan, atau kirim ke AHM untuk diperiksa.
        </Text>
      </VStack>

      {notice ? (
        <Banner status={notice.status} container="section" collapsible={false} title={notice.title} description={notice.description} isDismissable onDismiss={() => setNotice(null)} />
      ) : null}

      <Card padding={5}>
        <VStack gap={4}>
          <Heading level={4}>Data Unit Motor</Heading>
          <Grid columns={{ minWidth: 220 }} gap={3}>
            <Selector label="Type Motor" isRequired options={TYPE_MOTOR} value={f.tipe || null} onChange={(v) => upd('tipe', v)} placeholder="Pilih tipe" />
            {T('rangka', 'No. Rangka', { req: true, ph: 'MH1…' })}
            {T('mesin', 'No. Mesin', { req: true, ph: 'JF…' })}
            <NumberInput label="KM" isRequired min={0} value={f.km ?? null} onChange={(v) => upd('km', v)} placeholder="0" />
            {T('nopol', 'No. Polisi', { req: true, ph: 'B 1234 XX' })}
            {T('partNo', 'No. Part', { req: true, ph: '06455-K1A-N01' })}
            {T('namaPart', 'Nama Part', { req: true, ph: 'Pad Set, FR.' })}
            {T('symptom', 'Symptom', { req: true, ph: 'Keausan tidak wajar' })}
            <Selector label="Rank" isRequired options={RANKS} value={f.rank || null} onChange={(v) => upd('rank', v)} placeholder="Pilih rank" />
          </Grid>
        </VStack>
      </Card>

      <Card padding={5}>
        <VStack gap={4}>
          <Heading level={4}>Informasi Konsumen &amp; AHASS</Heading>
          <Grid columns={{ minWidth: 220 }} gap={3}>
            {T('ahassNo', 'No. AHASS', { req: true, ph: '00137' })}
            {T('ahassNama', 'Nama AHASS', { req: true, ph: 'Indako Makmur' })}
            {T('konsumen', 'Nama Konsumen', { req: true })}
            {T('telpKons', 'No. Telp Konsumen', { req: true, type: 'tel', ph: '08xx' })}
            {D('tglBeli', 'Tgl. Pembelian')}
            {D('tglKejadian', 'Tgl. Kejadian')}
            {D('tglAhass', 'Tgl. AHASS Terima Info')}
            {D('tglMd', 'Tgl. MD Terima Info')}
            {T('kerja', 'Pekerjaan', { req: true })}
            {T('kota', 'Kota', { req: true })}
            {T('alamat', 'Alamat', { req: true })}
          </Grid>
        </VStack>
      </Card>

      <Card padding={5}>
        <VStack gap={4}>
          <Heading level={4}>Kronologis, Riwayat &amp; Analisa</Heading>
          {A('kronologi', 'Kronologis Kejadian')}
          <VStack gap={2}>
            <Text type="label" color="secondary">Riwayat Servis <Text color="accent">*</Text></Text>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Tipe Servis</TableHeaderCell>
                  <TableHeaderCell>Tanggal</TableHeaderCell>
                  <TableHeaderCell>Nama AHASS</TableHeaderCell>
                  <TableHeaderCell>KM</TableHeaderCell>
                  <TableHeaderCell>Keluhan</TableHeaderCell>
                  <TableHeaderCell> </TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {servis.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell><Selector label="Tipe Servis" isLabelHidden size="sm" options={SERVIS_TYPES} value={r.tipe} onChange={(v) => updServis(i, 'tipe', v || 'KPB 1')} /></TableCell>
                    <TableCell><DateInput label="Tanggal" isLabelHidden size="sm" value={r.tgl || undefined} onChange={(v) => updServis(i, 'tgl', v || '')} /></TableCell>
                    <TableCell><TextInput label="Nama AHASS" isLabelHidden size="sm" value={r.ahass} onChange={(v) => updServis(i, 'ahass', v)} placeholder="Nama AHASS" /></TableCell>
                    <TableCell><NumberInput label="KM" isLabelHidden size="sm" min={0} value={r.km} onChange={(v) => updServis(i, 'km', v)} placeholder="KM" /></TableCell>
                    <TableCell><TextInput label="Keluhan" isLabelHidden size="sm" value={r.keluhan} onChange={(v) => updServis(i, 'keluhan', v)} placeholder="Keluhan" /></TableCell>
                    <TableCell><Button label="Hapus" size="sm" variant="ghost" onClick={() => delRow(i)} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <HStack>
              <Button label="+ Tambah Baris" size="sm" variant="secondary" onClick={addRow} />
            </HStack>
          </VStack>
          {A('analisaAhass', 'Analisa AHASS')}
          {A('analisaMd', 'Analisa Main Dealer')}
          <TextArea label="Catatan" value={f.catatan || ''} onChange={(v) => upd('catatan', v)} rows={2} placeholder="Catatan tambahan (opsional)" />
        </VStack>
      </Card>

      <Card padding={5}>
        <VStack gap={4}>
          <Heading level={4}>Lampiran Foto</Heading>
          <Text type="supporting" color="secondary">Setiap lampiran menerima JPG, JPEG, PNG (maks 10 MB) dan boleh lebih dari satu foto.</Text>
          <Grid columns={{ minWidth: 220 }} gap={3}>
            {PHOTO_SLOTS.map((slot) => (
              <FileInput
                key={slot}
                label={slot}
                isMultiple
                accept=".jpg,.jpeg,.png"
                maxSize={10 * 1024 * 1024}
                value={photos[slot] || null}
                onChange={(files) => setPhotos((p) => ({ ...p, [slot]: (files as File[]) || [] }))}
              />
            ))}
          </Grid>
        </VStack>
      </Card>

      <HStack gap={2} justify="end" wrap="wrap">
        <Button label="Simpan sebagai Draft" variant="secondary" onClick={onDraft} />
        <Button label="Kirim ke AHM" variant="primary" onClick={onSend} />
      </HStack>

      <VStack gap={2}>
        <HStack gap={2} vAlign="center">
          <Heading level={4}>Draft Laporan</Heading>
          <Badge variant="yellow" label={String(drafts.length)} />
        </HStack>
        {drafts.length === 0 ? (
          <Card padding={4}><Text color="secondary">Belum ada draft tersimpan.</Text></Card>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>No. LKH MD</TableHeaderCell>
                <TableHeaderCell>Judul Laporan</TableHeaderCell>
                <TableHeaderCell>No. Rangka</TableHeaderCell>
                <TableHeaderCell>No. AHASS</TableHeaderCell>
                <TableHeaderCell>Nama AHASS</TableHeaderCell>
                <TableHeaderCell>Tanggal</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell> </TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drafts.slice().reverse().map((d) => (
                <TableRow key={d.id}>
                  <TableCell><Text weight="semibold">{d.id}</Text></TableCell>
                  <TableCell>{String(d.judul || '-')}</TableCell>
                  <TableCell>{String(d.rangka || '-')}</TableCell>
                  <TableCell>{String(d.ahassNo || '-')}</TableCell>
                  <TableCell>{String(d.ahassNama || '-')}</TableCell>
                  <TableCell>{d.tgl}</TableCell>
                  <TableCell><Badge variant="yellow" label="Draft" /></TableCell>
                  <TableCell>
                    <Button label="Kirim" size="sm" variant="secondary" onClick={() => { updateSub(d.id, { status: 'terkirim' }); setNotice({ status: 'success', title: 'Draft dikirim', description: `${d.id} telah dikirim ke AHM.` }); setTick((t) => t + 1); }} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </VStack>
    </VStack>
  );
}
