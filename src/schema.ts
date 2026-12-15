import { z } from 'zod';

const optionalDigits = (maxLength: number, label: string) =>
  z
    .string()
    .regex(new RegExp(`^\\d{0,${maxLength}}$`), `${label} mesti mengandungi digit sahaja`)
    .max(maxLength, `${label} tidak boleh melebihi ${maxLength} digit`);


const optionalEmployerCode = z
  .string()
  .regex(/^[A-Z0-9]{0,20}$/, 'Nombor Kod Majikan mesti mengandungi huruf atau nombor sahaja')
  .max(20, 'Nombor Kod Majikan tidak boleh melebihi 20 aksara');

const optionalExactDigits = (length: number, label: string) =>
  z
    .string()
    .refine((value) => value === '' || new RegExp(`^\\d{${length}}$`).test(value), `${label} mesti kosong atau mengandungi ${length} digit`);

function isValidIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

const optionalIsoDate = (label: string) =>
  z.string().refine((value) => value === '' || isValidIsoDate(value), `${label} mesti tarikh sah`);

export function isValidCompactDate(value: string) {
  if (!/^\d{8}$/.test(value)) return false;
  const day = Number(value.slice(0, 2));
  const month = Number(value.slice(2, 4));
  const year = Number(value.slice(4, 8));
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export const borang1ASchema = z.object({
  employerCode: optionalEmployerCode,
  registrationNumber: z.string().max(20, 'Nombor pendaftaran tidak boleh melebihi 20 aksara'),
  companyName: z.string().max(50, 'Nama perusahaan tidak boleh melebihi 50 aksara'),
  correspondenceAddress: z.string().max(117, 'Alamat surat-menyurat tidak boleh melebihi 117 aksara'),
  a2: z.object({
    poskod: optionalExactDigits(5, 'Poskod alamat surat-menyurat'),
    negeri: z.string().max(20, 'Negeri tidak boleh melebihi 20 aksara'),
    petiSurat: optionalDigits(6, 'Peti Surat alamat surat-menyurat'),
    begBerkunci: optionalDigits(5, 'No. Beg Berkunci alamat surat-menyurat'),
    wdt: optionalDigits(5, 'WDT alamat surat-menyurat'),
  }),
  businessAddress: z.string().max(117, 'Alamat perusahaan tidak boleh melebihi 117 aksara'),
  a3: z.object({
    poskod: optionalExactDigits(5, 'Poskod alamat perusahaan'),
    negeri: z.string().max(20, 'Negeri alamat perusahaan tidak boleh melebihi 20 aksara'),
    petiSurat: optionalDigits(6, 'Peti Surat alamat perusahaan'),
    begBerkunci: optionalDigits(5, 'No. Beg Berkunci alamat perusahaan'),
    wdt: optionalDigits(5, 'WDT alamat perusahaan'),
  }),
  cessation: z.object({
    type: z.string(),
    temporaryStart: optionalIsoDate('Tarikh mula tutup sementara'),
    temporaryEnd: optionalIsoDate('Tarikh tamat tutup sementara'),
    permanentDate: optionalIsoDate('Tarikh tamat perusahaan'),
  }),
  confirmation: z.object({
    signatureConsent: z.boolean(),
    signature: z.string(),
    name: z.string().max(160, 'Nama pengesah terlalu panjang'),
    date: optionalIsoDate('Tarikh pengesahan'),
    kppn: z.string().max(80, 'No. KPPN terlalu panjang'),
    position: z.string().max(100, 'Jawatan terlalu panjang'),
    phone: z.string().regex(/^([+0-9()\-\s]{0,30})$/, 'No. telefon tidak sah'),
    fax: z.string().regex(/^([+0-9()\-\s]{0,30})$/, 'No. faks tidak sah'),
    email: z
      .string()
      .refine((value) => value.trim() === '' || z.email().safeParse(value.trim()).success, 'Alamat e-mel tidak sah'),
  }),
});

export type Borang1AFormValues = z.infer<typeof borang1ASchema>;

export const borang1ADefaultValues: Borang1AFormValues = {
  employerCode: '',
  registrationNumber: '',
  companyName: '',
  correspondenceAddress: '',
  a2: {
    poskod: '',
    negeri: '',
    petiSurat: '',
    begBerkunci: '',
    wdt: '',
  },
  businessAddress: '',
  a3: {
    poskod: '',
    negeri: '',
    petiSurat: '',
    begBerkunci: '',
    wdt: '',
  },
  cessation: {
    type: '',
    temporaryStart: '',
    temporaryEnd: '',
    permanentDate: '',
  },
  confirmation: {
    signatureConsent: false,
    signature: '',
    name: '',
    date: '',
    kppn: '',
    position: '',
    phone: '',
    fax: '',
    email: '',
  },
};
