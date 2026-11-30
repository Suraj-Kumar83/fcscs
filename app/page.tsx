
import AboutSection from "@/components/sections/AboutSection";
import ClassesSection from "@/components/sections/ClassesSection";
import ContactSection from "@/components/sections/ContactSection";
import EligibilitySection from "@/components/sections/EligibilitySection";
import FacultySection from "@/components/sections/FacultySection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import SelectionProcedure from "@/components/sections/SelectionProcedure";
import VisionMissionSection from "@/components/sections/VisionMissionSection";

export default function Home() {
  return (
    <>
      <AboutSection />
      <LeadershipSection />
      <VisionMissionSection />
      <ClassesSection/>
      <SelectionProcedure/>
      <EligibilitySection/>
      <FacultySection/>
      <ContactSection/>
    </>
  );
}
