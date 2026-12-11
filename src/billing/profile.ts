import type { GlobalConfig } from 'payload'

import { admins } from '../access/roles'

/** Who quotations and invoices come from, and the bank account printed at the bottom of every invoice. */
export const BillingProfile: GlobalConfig = {
  slug: 'billing-profile',
  label: 'Profil invoice',
  admin: {
    hideAPIURL: true,
    group: 'Klien',
    description: 'Data pengirim dan rekening yang tercetak di penawaran dan invoice. Hanya admin yang bisa melihat ini.',
  },
  access: { read: admins, update: admins },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Pengirim',
          fields: [
            { name: 'personalName', type: 'text', label: 'Nama', required: true, defaultValue: 'Sunil Tolani' },
            { name: 'personalAddress', type: 'textarea', label: 'Alamat' },
            { name: 'personalEmail', type: 'email', label: 'Email', admin: { description: 'Juga dipakai untuk pemberitahuan pre-assessment, dan sebagai kontak di perjanjian.' } },
            { name: 'personalPhone', type: 'text', label: 'WhatsApp / telepon' },
            { name: 'npwp', type: 'text', label: 'NPWP (opsional)' },
          ],
        },
        {
          label: 'Rekening',
          description: 'Tercetak di bagian bawah setiap invoice. Satu invoice bisa memakai rekening lain lewat isian Rekening di invoice itu.',
          fields: [
            { name: 'bankName', type: 'text', label: 'Bank' },
            { name: 'bankBranch', type: 'text', label: 'Cabang' },
            { name: 'accountName', type: 'text', label: 'Atas nama' },
            { name: 'accountNumber', type: 'text', label: 'Nomor rekening' },
          ],
        },
        {
          label: 'Syarat',
          description: 'Syarat bawaan yang tercetak di setiap penawaran dan invoice. Satu dokumen bisa memakai syaratnya sendiri.',
          fields: [
            { name: 'defaultTermsId', type: 'textarea', label: 'Syarat bawaan (Bahasa Indonesia)' },
            { name: 'defaultTermsEn', type: 'textarea', label: 'Syarat bawaan (English)' },
          ],
        },
      ],
    },
  ],
}
