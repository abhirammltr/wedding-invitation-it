import { NavBar } from "./components/navigation/NavBar";
import { RocketTrail } from "./components/animations/RocketTrail";
import { OpeningSection } from "./components/opening/OpeningSection";
import { InvitationSection } from "./components/invitation/InvitationSection";
import { CoupleMomentsSection } from "./components/couple-moments/CoupleMomentsSection";
import { TicketSection } from "./components/ticket/TicketSection";
import { CountdownSection } from "./components/countdown/CountdownSection";
import { RSVPSection } from "./components/rsvp/RSVPSection";
import { ClosingSection } from "./components/closing/ClosingSection";

function App() {
  return (
    <>
      <NavBar />
      <RocketTrail />
      <main>
        <OpeningSection />
        <InvitationSection />
        <CoupleMomentsSection />
        <TicketSection />
        <CountdownSection />
        <RSVPSection />
        <ClosingSection />
      </main>
    </>
  );
}

export default App;
