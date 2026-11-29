// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

function Page() {
  return (
    <div className="flex justify-center items-center h-full dark:bg-grid-small-white/[0.2] bg-grid-small-black/[0.2] text-xl">
      Coming Soon...
    </div>
  )
}

export default Page
