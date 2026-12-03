import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('reads seeded YATA programs, stories, team members, and site settings via Local API', async () => {
    const [programs, stories, teamMembers, siteSettings] = await Promise.all([
      payload.find({ collection: 'programs', sort: 'sortOrder' }),
      payload.find({ collection: 'stories', where: { status: { equals: 'published' } } }),
      payload.find({ collection: 'team-members', sort: 'sortOrder' }),
      payload.findGlobal({ slug: 'site-settings' }),
    ])

    expect(programs.totalDocs).toBeGreaterThanOrEqual(5)
    expect(stories.totalDocs).toBeGreaterThanOrEqual(1)
    expect(teamMembers.totalDocs).toBeGreaterThanOrEqual(4)
    expect(siteSettings.contactEmail).toBeTruthy()
  })

  it('enforces access control on contact-submissions when overrideAccess is false', async () => {
    await expect(
      payload.find({
        collection: 'contact-submissions',
        overrideAccess: false,
      })
    ).rejects.toThrow()
  })
})
