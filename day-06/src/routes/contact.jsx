import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  return (
    <div>
      <h1>Contact us through Mob No:</h1>
      <h1>+91 9999999999</h1>

    </div>
  )
}
