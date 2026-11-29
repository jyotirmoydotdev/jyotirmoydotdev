import React, { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Capitalize } from '@/lib/misc'

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const slug = (await params).slug
    return {
        title: Capitalize(slug),
        openGraph: {
            title: Capitalize(slug),
            url: `https://jyotirmoy.dev/practice/${slug}`,
        },
        twitter: {
            card: "summary_large_image",
            site: "@jyotirmoydotdev",
            creator: "@jyotirmoydotdev",
            title: Capitalize(slug),
        },
        alternates:{
            canonical: `https://jyotirmoy.dev/practice/${slug}`
        }
    }
}

const Layout = ({children}:{children:ReactNode}) => {
    return (
      <div>
          {children}
      </div>
    )
  }

export default Layout