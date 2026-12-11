# موقع الصقر للسباكة: العاشر من رمضان

صفحة واحدة معمولة بـ Next.js، وبتتبني كملفات HTML جاهزة (Static Export)، فمش محتاجة سيرفر.

## الأوامر

```bash
npm run dev       # تشغيل أثناء التطوير على http://localhost:3000
npm run build     # بناء الموقع في فولدر out/
npm run preview   # تجربة النسخة النهائية من out/ على http://localhost:4173
```

## تعدّلي إيه وفين

| الملف | فيه إيه |
|---|---|
| `src/data/site.ts` | الاسم والتليفون والواتساب والخبرة والمدن، و**رابط الموقع (`url`)** |
| `src/data/services.ts` | الخدمات وأسئلتها |
| `src/data/images.ts` | الصور ومقاساتها ووصفها (`alt`) |
| `public/images/` | ملفات الصور نفسها |
| `src/app/page.tsx` | ترتيب أقسام الصفحة والنصوص العامة |
| `src/app/globals.css` | ألوان الموقع |

## قبل الأرشفة

1. ارفعي الموقع (Vercel أو Cloudflare Pages)، وفي الحالتين: Build command `npm run build` و Output directory `out`.
2. حطي الرابط اللي هتاخديه في `url` جوه `src/data/site.ts`، وارفعي تاني.
3. ضيفي الموقع في Google Search Console (نوع **URL prefix**)، وابعتي `sitemap.xml`.

> ملحوظة: `scripts/fix-windows-export.mjs` بيصلّح مشكلة في Next.js على ويندوز بس، ومش بيأثر على أي نظام تاني.
