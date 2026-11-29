import { ResourceArticle, resourceMetadata, resourceParams } from '@/components/resources/ResourceArticle'
import '../../resources.css'

// Only entries in the registry exist; any other path here is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return resourceParams('guides')
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return resourceMetadata('guides', params.slug)
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  return <ResourceArticle section="insights" slug={params.slug} />
}
