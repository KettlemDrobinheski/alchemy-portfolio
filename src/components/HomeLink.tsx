export function HomeLink({ label = 'Voltar ao início' }: { label?: string }) {
  return (
    <a className="projects-page-back" href="#inicio" aria-label={label} title={label}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor"
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 17 16 3l13 14M6 14v15h20V14M23 10V5h4v9M4 29h24M6 19h20M11 19l-5 7m15-7 5 7" />
        <path d="M13 29v-5a3 3 0 0 1 6 0v5M16 10v6m-3-3h6" />
      </svg>
    </a>
  )
}
