import { EXPECTATION_LABEL, SUPPORT_LABEL, SUPPORT_STYLES, TESTIMONIAL_QUESTIONS, TIMEZONES } from '../../../../assessment/questions'

export const dynamic = 'force-dynamic'

const CODE = /^[a-z0-9]{6,12}$/

/** The client's pre-assessment page. The page itself holds nothing private; the script loads the client's own data from the code. */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  if (!CODE.test(code)) return new Response('Not found', { status: 404 })

  const content = { timezones: TIMEZONES, supportStyles: SUPPORT_STYLES, supportLabel: SUPPORT_LABEL, expectationLabel: EXPECTATION_LABEL, testimonialQuestions: TESTIMONIAL_QUESTIONS }
  // Escape "<" so the JSON cannot close the script tag early.
  const data = JSON.stringify(content).replace(/</g, '\\u003c')
  // Changes with every deploy, so browsers never keep an old script.
  const v = (process.env.VERCEL_GIT_COMMIT_SHA || 'dev').slice(0, 12)
  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Pre-assessment | Sunil Tolani</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/pre-assessment.css?v=${v}">
</head>
<body>
<main id="app" data-code="${code}" class="pa">
  <p class="pa-loading">Memuat…</p>
</main>
<footer class="pa-foot">Layanan ini adalah coaching dan hipnoterapi non-klinis untuk pengembangan diri. Layanan ini bukan pengganti psikoterapi, perawatan medis, konsultasi hukum, atau nasihat keuangan. Apabila Anda berada dalam kondisi darurat atau merasa tidak aman, segera hubungi layanan darurat setempat atau tenaga kesehatan terdekat.</footer>
<script type="application/json" id="pa-content">${data}</script>
<script src="/pre-assessment.js?v=${v}" defer></script>
</body>
</html>`

  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  })
}
