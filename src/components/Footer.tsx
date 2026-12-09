import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <ul className="flex gap-6">
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a></li>
          <li><a href={withBasePath(profile.cv)} download className="hover:text-ink">CV</a></li>
        </ul>
      </div>
    </footer>
  );
}
