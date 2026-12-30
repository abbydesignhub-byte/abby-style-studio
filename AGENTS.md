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

- Customer support uses `src/components/support` for admin screens, `support.functions.ts` for directly declared authenticated/token-verified server functions, and `support.logic.ts` for shared tested rules; direct declarations let TanStack register every endpoint.
- Support AI inference uses the server-only Lovable AI Gateway SDK with generated model contracts, preserving the existing model and requiring completed responses before saving replies.
