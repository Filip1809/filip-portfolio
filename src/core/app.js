export function initCore(root) {
  root.innerHTML = `
    <main class="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16">
      <p class="text-sm font-medium tracking-wide uppercase text-teal-700">
        Det levende værksted
      </p>
      <h1 class="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
        Filip Damsgaard Johannesen
      </h1>
      <p class="mt-4 max-w-xl text-base text-zinc-600">
        Grundopsætningen med Vite og Tailwind CSS er klar. I næste fase bygger vi værkstedets skelet og kobler projekterne på.
      </p>
    </main>
  `;
}
