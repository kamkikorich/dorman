import { z } from 'zod';
import { isValidCompactDate } from './schema';

const requiredText = (label: string) => z.string().trim().min(1, `${label} diperlukan`);
const optionalDigits = (maxLength: number, label: string) =>
  z
    .string()
    .regex(new RegExp(`^\\d{0,${maxLength}}$`), `${label} mesti mengandungi digit sahaja`)
    .max(maxLength, `${label} tidak boleh melebihi ${maxLength} digit`);
const optionalDigitRange = (minLength: number, maxLength: number, label: string) =>
  z
    .string()
    .refine(
      (value) => value === '' || new RegExp(`^\\d{${minLength},${maxLength}}$`).test(value),
      `${label} mesti mengandungi ${minLength} hingga ${maxLength} digit`,
    );

export const sip1Schema = z
  .object({
    registrationNumber: z
      .string()
      .trim()
      .min(1, 'Nombor pendaftaran atau nombor pengenalan diri majikan diperlukan')
      .max(20, 'Nombor pendaftaran tidak boleh melebihi 20 aksara'),
    companyName: requiredText('Nama perusahaan').max(50, 'Nama perusahaan tidak boleh melebihi 50 aksara'),
    correspondenceAddress: requiredText('Alamat surat-menyurat').max(
      114,
      'Alamat surat-menyurat tidak boleh melebihi 114 aksara',
    ),
    a2: z.object({
      poskod: z.string().regex(/^\d{5}$/, 'Poskod alamat surat-menyurat mesti mengandungi 5 digit'),
      negeri: requiredText('Negeri alamat surat-menyurat').max(20, 'Negeri tidak boleh melebihi 20 aksara'),
      petiSurat: optionalDigits(6, 'Peti Surat alamat surat-menyurat'),
      begBerkunci: optionalDigits(5, 'No. Beg Berkunci alamat surat-menyurat'),
      wdt: optionalDigits(5, 'WDT alamat surat-menyurat'),
    }),
    businessAddress: z.string().max(117, 'Alamat perusahaan tidak boleh melebihi 117 aksara'),
    a3: z.object({
      poskod: optionalDigits(5, 'Poskod alamat perusahaan'),
      negeri: z.string().max(20, 'Negeri alamat perusahaan tidak boleh melebihi 20 aksara'),
      petiSurat: optionalDigits(6, 'Peti Surat alamat perusahaan'),
      begBerkunci: optionalDigits(5, 'No. Beg Berkunci alamat perusahaan'),
      wdt: optionalDigits(5, 'WDT alamat perusahaan'),
    }),
    contact: z.object({
      phone: optionalDigitRange(9, 13, 'No. telefon'),
      mobilePhone: optionalDigitRange(10, 11, 'No. telefon bimbit'),
      mobilePhoneAlternative: optionalDigitRange(10, 12, 'No. telefon bimbit kedua'),
      fax: optionalDigitRange(9, 13, 'No. faks'),
      email: z
        .string()
        .refine((value) => value.trim() === '' || z.email().safeParse(value.trim()).success, 'Alamat e-mel tidak sah'),
    }),
    business: z.object({
      type: requiredText('Jenis perusahaan').max(120, 'Jenis perusahaan tidak boleh melebihi 120 aksara'),
      entity: z.object({
        sendirianBerhad: z.boolean(),
        berhad: z.boolean(),
        perkongsianLiabilitiTerhad: z.boolean(),
        tuanpunyaanTunggal: z.boolean(),
        tuanBerdaftarSsm: z.boolean(),
        tuanBerdaftarAgensiLain: z.boolean(),
        tuanTidakBerdaftar: z.boolean(),
        perkongsianBerdaftarSsm: z.boolean(),
        perkongsianBerdaftarAgensiLain: z.boolean(),
        perkongsianTidakBerdaftar: z.boolean(),
      }),
      other: z.string().max(120, 'Lain-lain jenis perusahaan tidak boleh melebihi 120 aksara'),
    }),
    payment: z.object({
      portalPerkeso: z.boolean(),
      internetBanking: z.boolean(),
      cd: z.boolean(),
      monthlyContributionForm: z.boolean(),
    }),
    confirmation: z.object({
      signature: z.string().max(180, 'Tandatangan terlalu panjang'),
      name: requiredText('Nama majikan atau nama wakil majikan'),
      kppn: requiredText('No. KPPN'),
      position: requiredText('Jawatan'),
      date: z.string().refine(isValidCompactDate, 'Tarikh mesti tarikh sah dalam format HHBBTTTT'),
    }),
  })
  .superRefine((value, context) => {
    const hasA3Value = Boolean(
      value.businessAddress.trim() ||
        value.a3.poskod ||
        value.a3.negeri.trim() ||
        value.a3.petiSurat ||
        value.a3.begBerkunci ||
        value.a3.wdt,
    );

    if (hasA3Value) {
      if (!value.businessAddress.trim()) {
        context.addIssue({
          code: 'custom',
          path: ['businessAddress'],
          message: 'Alamat perusahaan diperlukan jika maklumat A3 diisi',
        });
      }
      if (!/^\d{5}$/.test(value.a3.poskod)) {
        context.addIssue({
          code: 'custom',
          path: ['a3', 'poskod'],
          message: 'Poskod alamat perusahaan mesti mengandungi 5 digit',
        });
      }
      if (!value.a3.negeri.trim()) {
        context.addIssue({
          code: 'custom',
          path: ['a3', 'negeri'],
          message: 'Negeri alamat perusahaan diperlukan',
        });
      }
    }

    if (!value.contact.phone && !value.contact.mobilePhone) {
      context.addIssue({
        code: 'custom',
        path: ['contact', 'phone'],
        message: 'Isi sekurang-kurangnya no. telefon atau no. telefon bimbit',
      });
    }

    const entity = value.business.entity;
    const perkongsianStatuses = [
      entity.perkongsianBerdaftarSsm,
      entity.perkongsianBerdaftarAgensiLain,
      entity.perkongsianTidakBerdaftar,
    ].filter(Boolean).length;
    const perkongsianSelected = perkongsianStatuses > 0;
    const mainSelections = [
      entity.sendirianBerhad,
      entity.berhad,
      entity.perkongsianLiabilitiTerhad,
      entity.tuanpunyaanTunggal,
      perkongsianSelected,
    ].filter(Boolean).length;

    if (mainSelections === 0) {
      context.addIssue({
        code: 'custom',
        path: ['business', 'entity', 'sendirianBerhad'],
        message: 'Sila pilih satu entiti perniagaan',
      });
    }
    if (mainSelections > 1) {
      context.addIssue({
        code: 'custom',
        path: ['business', 'entity', 'sendirianBerhad'],
        message: 'Pilih satu entiti perniagaan sahaja',
      });
    }

    const tuanStatuses = [
      entity.tuanBerdaftarSsm,
      entity.tuanBerdaftarAgensiLain,
      entity.tuanTidakBerdaftar,
    ].filter(Boolean).length;
    if (entity.tuanpunyaanTunggal && tuanStatuses !== 1) {
      context.addIssue({
        code: 'custom',
        path: ['business', 'entity', 'tuanBerdaftarSsm'],
        message: 'Pilih satu status pendaftaran untuk tuanpunyaan tunggal',
      });
    }
    if (!entity.tuanpunyaanTunggal && tuanStatuses > 0) {
      context.addIssue({
        code: 'custom',
        path: ['business', 'entity', 'tuanBerdaftarSsm'],
        message: 'Status tuanpunyaan tunggal hanya boleh dipilih jika entiti tersebut dipilih',
      });
    }

    if (perkongsianSelected && perkongsianStatuses !== 1) {
      context.addIssue({
        code: 'custom',
        path: ['business', 'entity', 'perkongsianBerdaftarSsm'],
        message: 'Pilih satu status pendaftaran untuk perkongsian sahaja',
      });
    }

    if (!Object.values(value.payment).some(Boolean)) {
      context.addIssue({
        code: 'custom',
        path: ['payment', 'portalPerkeso'],
        message: 'Sila pilih sekurang-kurangnya satu kaedah bayaran caruman',
      });
    }
  });

export type Sip1FormValues = z.infer<typeof sip1Schema>;

export const sip1DefaultValues: Sip1FormValues = {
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
  contact: {
    phone: '',
    mobilePhone: '',
    mobilePhoneAlternative: '',
    fax: '',
    email: '',
  },
  business: {
    type: '',
    entity: {
      sendirianBerhad: false,
      berhad: false,
      perkongsianLiabilitiTerhad: false,
      tuanpunyaanTunggal: false,
      tuanBerdaftarSsm: false,
      tuanBerdaftarAgensiLain: false,
      tuanTidakBerdaftar: false,
      perkongsianBerdaftarSsm: false,
      perkongsianBerdaftarAgensiLain: false,
      perkongsianTidakBerdaftar: false,
    },
    other: '',
  },
  payment: {
    portalPerkeso: false,
    internetBanking: false,
    cd: false,
    monthlyContributionForm: false,
  },
  confirmation: {
    signature: '',
    name: '',
    kppn: '',
    position: '',
    date: '',
  },
};
