import { WelcomeCard } from './WelcomeCard'

/** `waiting` keeps the space while the envelope's card is still flying into it. */
export function InvitationIntro({ waiting }: { waiting: boolean }) {
  return (
    <section id="welcome" className={`px-4 pb-4 pt-6 text-center${waiting ? ' invisible' : ''}`}>
      <WelcomeCard />
    </section>
  )
}
