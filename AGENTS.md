<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Projects live in src/lib/projects.ts: the home shows up to 6 square grayscale-to-color covers in 3 columns, title and year revealed only on hover (captions below on touch screens) (ProjectsSection), each opening /projetos/$slug (compact header + facts, images grouped by format, lightbox, next project); /projetos lists all with category filters. Thumbnails keep their own bento section and page. No project carousels. Only owner-made work; third-party photos stay out.
- Project previews accept optional image and Behance URLs; do not enable navigation until a real destination is supplied, to avoid fabricated project links.
- Shared project carousels animate two identical full sequences as one track, not individual slide recycling, to keep the loop seamless; duplicate links remain clickable but outside keyboard navigation.
- Store owner-supplied logo cases in src/lib/logo-projects.ts and render /logos/$slug with an explicit pending state until copy and imagery arrive; keep this project carousel independent of the static client grid.
- Keep the thumbnail milestone in src/lib/thumbnail-stats.ts and animate toward that fixed value once on visibility, respecting reduced motion; never imply live analytics.
- Serve uploaded portfolio documents through imported Lovable Assets pointers, to keep large documents out of the repository.
- Keep ordered companies and influencers separately in src/lib/clients.ts and render each with the static ClientShowcase grid; the owner rejected every animated/scroll-driven client presentation — never reintroduce one.
- Keep recruiter document access in About with an entry link in the hero; document buttons become links only when real uploaded asset pointers exist, to avoid invented resumes and broken downloads.
- Journalism texts live in src/lib/articles.ts and render on /jornalismo and /jornalismo/$slug, hosted on-site instead of linking out; add only texts the user supplies.
- Isolate the journalism title's typing loop in NoticiosoTitle, reserving its full width and honoring reduced motion to prevent layout shifts and repeated screen-reader announcements.
- Keep interface translations in src/lib/translations.ts and share language through LanguageProvider; initialize browser preferences after hydration and journalism bodies have faithful English versions in src/lib/articles-en/ (same structure, images and links as the original; a test enforces it), always shown with the asterisked automatic-translation notice.
