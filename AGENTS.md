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

## Website architecture
- Keep the main navigation and Maison hierarchy in `src/content/site.ts` so desktop, mobile and footer destinations remain consistent.
- Preserve legacy page URLs through redirects; pre-launch product URLs redirect to Collections until real catalogue data is approved.
- Keep the homepage in the final brief’s section order; retain DEDA’s existing photography and typography.
- Newsletter submissions use a validated server function, private Cloud tables and atomic rate limits; never expose subscriber rows to anonymous readers.
- Use `pageHead` for content page metadata; keep individual article metadata in its route.
- Bridal enquiry: embed only a verified DEDA Fillout URL (`SITE.bridalFormUrl`). Until it is set, the Bridal page uses the native DEDA Bridal Enquiry form (brief section 4.2 fields). It and the Contact form use no database (client request): on submit they open the visitor's email app with a pre-written message to SITE.email (`src/lib/mailto.ts`).
- Do not publish sales policies, bridal timings, budgets or selected-creation claims without approved business information.
- Launch catalogue (brief sections 7–8): `CATALOGUE_LIVE` in `src/lib/launch.ts` switches Collections from the pre-launch page to the catalogue and activates product pages, bag and policy pages. While false, they are reachable only with `?preview=<PREVIEW_KEY>` and are noindexed. Product launch details live in `src/content/catalogue.ts`, policy text in `src/content/policies.ts`; `TBC` values show as drafts in preview and are hidden after launch.
