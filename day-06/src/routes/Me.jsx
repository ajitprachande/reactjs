import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/Me')({
    component: Profile,
})

function Profile() {
    return (
        <div>
            <h1>Hello developers.</h1>
        </div>
    )
}