import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {
  peminatanSchema,
  type PeminatanData,
  type PeminatanFormValues,
} from './peminatanSchema'

const pilihanKeahlian = ['HTML', 'CSS', 'JavaScript', 'React']

export default function PeminatanFormJS() {
  const [dataPendaftaran, setDataPendaftaran] =
    useState<PeminatanData | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<PeminatanFormValues, unknown, PeminatanData>({
    resolver: zodResolver(peminatanSchema),
    mode: 'onChange',
    defaultValues: {
      nama: '',
      jenisKelamin: undefined,
      divisi: undefined,
      keahlian: [],
      persetujuan: false,
    },
  })

  const onSubmit = (data: PeminatanData) => {
    console.log(data)
    setDataPendaftaran(data)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:py-14">
      <div className="mx-auto w-full max-w-xl">
        <header className="mb-7 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            ASAS Praktek XI
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Pendaftaran Divisi IT Santri
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Lengkapi data berikut untuk mendaftar peminatan.
          </p>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
          noValidate
        >
          <div>
            <label htmlFor="nama" className="mb-1.5 block text-sm font-medium">
              Nama Lengkap
            </label>
            <input
              id="nama"
              type="text"
              placeholder="Contoh: Budi Utomo"
              {...register('nama')}
              aria-invalid={Boolean(errors.nama)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.nama && (
              <p className="mt-1 text-xs text-red-500">{errors.nama.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="nis" className="mb-1.5 block text-sm font-medium">
              NIS
            </label>
            <input
              id="nis"
              type="number"
              placeholder="Masukkan NIS (minimal 100)"
              {...register('nis')}
              aria-invalid={Boolean(errors.nis)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.nis && (
              <p className="mt-1 text-xs text-red-500">{errors.nis.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="umur" className="mb-1.5 block text-sm font-medium">
              Umur
            </label>
            <input
              id="umur"
              type="number"
              placeholder="Umur 15–20 tahun"
              {...register('umur')}
              aria-invalid={Boolean(errors.umur)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.umur && (
              <p className="mt-1 text-xs text-red-500">{errors.umur.message}</p>
            )}
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">Jenis Kelamin</legend>
            <div className="flex gap-5">
              {(['Laki-laki', 'Perempuan'] as const).map((jenisKelamin) => (
                <label
                  key={jenisKelamin}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    value={jenisKelamin}
                    {...register('jenisKelamin')}
                    aria-invalid={Boolean(errors.jenisKelamin)}
                    className="size-4 border-slate-300 accent-blue-600"
                  />
                  {jenisKelamin}
                </label>
              ))}
            </div>
            {errors.jenisKelamin && (
              <p className="mt-1 text-xs text-red-500">
                {errors.jenisKelamin.message}
              </p>
            )}
          </fieldset>

          <div>
            <label htmlFor="divisi" className="mb-1.5 block text-sm font-medium">
              Pilihan Divisi
            </label>
            <select
              id="divisi"
              {...register('divisi')}
              aria-invalid={Boolean(errors.divisi)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">-- Pilih Divisi --</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="UIUX">UIUX</option>
            </select>
            {errors.divisi && (
              <p className="mt-1 text-xs text-red-500">
                {errors.divisi.message}
              </p>
            )}
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              Keahlian yang Dikuasai
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {pilihanKeahlian.map((keahlian) => (
                <label
                  key={keahlian}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <input
                    type="checkbox"
                    value={keahlian}
                    {...register('keahlian')}
                    className="size-4 rounded border-slate-300 accent-blue-600"
                  />
                  {keahlian}
                </label>
              ))}
            </div>
            {errors.keahlian && (
              <p className="mt-1 text-xs text-red-500">
                {errors.keahlian.message}
              </p>
            )}
          </fieldset>

          <div>
            <label className="flex items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                {...register('persetujuan')}
                className="mt-0.5 size-4 rounded border-slate-300 accent-blue-600"
              />
              <span>Saya menyetujui tata tertib divisi IT.</span>
            </label>
            {errors.persetujuan && (
              <p className="mt-1 text-xs text-red-500">
                {errors.persetujuan.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Kirim Pendaftaran
          </button>
        </form>

        {dataPendaftaran && (
          <section
            aria-live="polite"
            className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm sm:p-6"
          >
            <h2 className="text-lg font-bold text-emerald-800">
              Pendaftaran Berhasil!
            </h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="font-medium text-slate-600">Nama</dt>
              <dd>{dataPendaftaran.nama}</dd>
              <dt className="font-medium text-slate-600">NIS</dt>
              <dd>{dataPendaftaran.nis}</dd>
              <dt className="font-medium text-slate-600">Umur</dt>
              <dd>{dataPendaftaran.umur} tahun</dd>
              <dt className="font-medium text-slate-600">Jenis Kelamin</dt>
              <dd>{dataPendaftaran.jenisKelamin}</dd>
              <dt className="font-medium text-slate-600">Divisi</dt>
              <dd>{dataPendaftaran.divisi}</dd>
              <dt className="font-medium text-slate-600">Keahlian</dt>
              <dd>{dataPendaftaran.keahlian.join(', ')}</dd>
            </dl>
          </section>
        )}
      </div>
    </main>
  )
}
