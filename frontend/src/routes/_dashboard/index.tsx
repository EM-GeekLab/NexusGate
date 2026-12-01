import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

import { AppErrorComponent } from '@/components/app/app-error'
import { OverviewPage } from '@/pages/overview'

export const overviewSearchSchema = z.object({
  range: z.enum(['1m', '5m', '10m', '30m', '1h', '4h', '12h']).catch('1h').default('1h'),
  view: z.string().catch('builtin').default('builtin'), // 'builtin' or dashboard id
})

export type OverviewSearchSchema = z.infer<typeof overviewSearchSchema>

export const Route = createFileRoute('/_dashboard/')({
  component: OverviewPage,
  errorComponent: AppErrorComponent,
  validateSearch: overviewSearchSchema,
})
