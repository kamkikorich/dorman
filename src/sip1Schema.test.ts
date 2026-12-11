import { describe, expect, it } from 'vitest';
import { sip1DefaultValues, sip1Schema, type Sip1FormValues } from './sip1Schema';

function validSip1Form(): Sip1FormValues {
  return {
    ...sip1DefaultValues,
    registrationNumber: 'A123456789',
    companyName: 'SYARIKAT CONTOH SDN BHD',
    correspondenceAddress: 'LOT 1 JALAN CONTOH KUALA LUMPUR',
    a2: {
      poskod: '50480',
      negeri: 'WILAYAH PERSEKUTUAN',
      petiSurat: '',
      begBerkunci: '',
      wdt: '',
    },
    contact: {
      phone: '0312345678',
      mobilePhone: '',
      mobilePhoneAlternative: '',
      fax: '',
      email: '',
    },
    business: {
      type: 'PEMBUATAN',
      entity: {
        ...sip1DefaultValues.business.entity,
        sendirianBerhad: true,
      },
      other: '',
    },
    payment: {
      portalPerkeso: true,
      internetBanking: false,
      cd: false,
      monthlyContributionForm: false,
    },
    confirmation: {
      signature: '',
      name: 'AHMAD BIN ALI',
      kppn: 'KPPN123456',
      position: 'PENGARAH',
      date: '11022026',
    },
  };
}

describe('sip1Schema', () => {
  it('accepts a valid SIP 1 form', () => {
    expect(sip1Schema.safeParse(validSip1Form()).success).toBe(true);
  });

  it('requires at least one telephone contact', () => {
    const data = validSip1Form();
    data.contact.phone = '';

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'contact.phone')).toBe(true);
  });

  it('rejects more than one main business entity', () => {
    const data = validSip1Form();
    data.business.entity.berhad = true;

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.message === 'Pilih satu entiti perniagaan sahaja')).toBe(true);
  });

  it('requires one registration status when tuanpunyaan tunggal is selected', () => {
    const data = validSip1Form();
    data.business.entity.sendirianBerhad = false;
    data.business.entity.tuanpunyaanTunggal = true;

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'business.entity.tuanBerdaftarSsm')).toBe(true);
  });

  it('accepts one perkongsian registration status as the entity selection', () => {
    const data = validSip1Form();
    data.business.entity.sendirianBerhad = false;
    data.business.entity.perkongsianBerdaftarSsm = true;

    expect(sip1Schema.safeParse(data).success).toBe(true);
  });

  it('requires at least one payment method', () => {
    const data = validSip1Form();
    data.payment.portalPerkeso = false;

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'payment.portalPerkeso')).toBe(true);
  });

  it('requires complete A3 details when any A3 field is filled', () => {
    const data = validSip1Form();
    data.businessAddress = 'LOT 2 JALAN USAHA';

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'a3.poskod')).toBe(true);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'a3.negeri')).toBe(true);
  });

  it('rejects an invalid confirmation date', () => {
    const data = validSip1Form();
    data.confirmation.date = '31022026';

    const result = sip1Schema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'confirmation.date')).toBe(true);
  });
});
