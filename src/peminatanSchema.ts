import { z } from 'zod'

export const peminatanSchema = z.object({
  nama: z.string().min(3, 'Nama santri minimal 3 karakter.'),
  nis: z.coerce.number().min(100, 'NIS minimal bernilai 100.'),
  umur: z.coerce
    .number()
    .min(15, 'Umur minimal 15 tahun.')
    .max(20, 'Umur maksimal 20 tahun.'),
  jenisKelamin: z.enum(['Laki-laki', 'Perempuan'], {
    error: 'Silakan pilih jenis kelamin.',
  }),
  divisi: z.enum(['Frontend', 'Backend', 'UIUX'], {
    error: 'Silakan pilih salah satu divisi.',
  }),
  keahlian: z
    .array(z.string())
    .min(1, 'Pilih minimal satu keahlian.'),
  persetujuan: z.boolean().refine((val) => val === true, {
    message: 'Persetujuan tata tertib wajib dicentang.',
  }),
})

export type PeminatanFormValues = z.input<typeof peminatanSchema>
export type PeminatanData = z.output<typeof peminatanSchema>
