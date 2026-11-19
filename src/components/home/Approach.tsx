import type { Profile } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Section } from "./Section";
import { PinnedSteps } from "./PinnedSteps";

export function Approach({ profile, t }: { profile: Profile; t: Messages }) {
  const a = profile.approach;
  return (
    <Section id="approach" className="!pb-0">
      <div className="container-site">
        <SectionHeader id="approach-title" eyebrow={a.eyebrow} title={a.title} lead={a.lead} badge={a.sample ? <SampleBadge label={t.common.sample} title={t.common.sampleTitle} /> : undefined} />
        <PinnedSteps steps={a.steps} title={a.title} />
      </div>
    </Section>
  );
}
