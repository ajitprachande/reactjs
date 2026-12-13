import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return(
      <div className="p-2">
    <h1>What you want to know!</h1>
    <h1>About...</h1>
  </div>
  )
}