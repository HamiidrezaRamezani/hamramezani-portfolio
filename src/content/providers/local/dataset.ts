import type { Profile, Project, SocialPlatform } from "../../types";

export interface LocaleDataset {
  settings: { siteName: string; tagline: string; description: string; socialLabels: Record<SocialPlatform, string> };
  profile: Omit<Profile, "locale">;
  projects: Project[];
}
