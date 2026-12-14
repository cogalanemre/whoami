# whoami (kişisel CV / portfolyo sitesi)

## Genel
- Repo: https://github.com/cogalanemre/whoami (PUBLIC, MIT lisans)
- Canlı adres: https://www.emrecogalan.com/en (ayrıca /tr)
- Son commit: 2025-06-05 (README güncellemesi). Ana branch `main`.
- Eski/benzer repo: `cogalanemre/cv` (public, son push 2025-04). Bu site o repodan değil, `whoami`'den yayınlanıyor.

## Deploy
- Vercel'de host ediliyor. Vercel GitHub entegrasyonu bağlı: `main`'e push Production, PR'lar Preview deploy oluşturuyor (GitHub deployments'ı `vercel[bot]` açıyor).
- Repoda `vercel.json` veya `.vercel/` yok; ayarlar Vercel dashboard'unda.
- Domain `emrecogalan.com`: registrar IHS Telekom, nameserver'lar `ns1/ns2.vercel-dns.com`, yani DNS de Vercel'de yönetiliyor.

## Teknoloji
- Next.js 15.5.x (App Router), React 19, TypeScript 5, MUI 5 + Emotion, Tailwind 3.
- `@vercel/speed-insights` ile performans ölçümü.
- Medium RSS (`rss-parser`) ile blog yazıları çekiliyor; `next.config.ts` Medium görsel domainlerine izin veriyor.
- Hem `next.config.ts` hem `next.config.mjs` var; hangisinin geçerli olduğu doğrulanmadı.

## Yapı
- `src/config/config.json`: site ayarları (varsayılan dil vb.)
- `src/config/resume.json`: CV içeriği (deneyim ve etiketleri, projeler, eğitim, tavsiyeler)
- `src/app/[lang]/`: dil bazlı sayfalar; `page.tsx` günde bir ISR ile yenilenir (`revalidate = 86400`), toplam deneyim ve Medium blog yazıları böylece deploy olmadan güncellenir; `src/middleware.ts` `/` isteğini varsayılan dile yönlendirir.
- `src/locales/{en,tr}`, `src/i18n/`: çeviri ve i18n altyapısı.

## Bilinen açık işler
- İletişim formu `/api/contact`'a POST ediyor ama endpoint yok (404). Kullanıcı en son ele alınacağını söyledi.
- Next'in içine gömülü `postcss` açığı yalnızca Next 16'ya geçince kapanıyor.

## Komutlar
- `npm install`, `npm run dev` (localhost:3000), `npm run build`, `npm run lint`
