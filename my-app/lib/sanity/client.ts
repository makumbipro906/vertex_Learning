import 'server-only'
import {createClient} from 'next-sanity'

const apiVersion = '2026-12-15'

function requiredEnvironmentValue(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required server environment variable: ${name}`)
  }
  return value
}

export function getSanityClient() {
  return createClient({
    projectId: requiredEnvironmentValue('SANITY_PROJECT_ID'),
    dataset: requiredEnvironmentValue('SANITY_DATASET'),
    apiVersion,
    useCdn: true,
    perspective: 'published',
    token: requiredEnvironmentValue('SANITY_API_READ_TOKEN'),
  })
}
