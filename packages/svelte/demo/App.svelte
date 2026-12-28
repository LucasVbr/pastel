<script lang="ts">
  import {Badge, Button, Card, Field, type Size} from '../src/lib/index.ts';

  const sizes: Size[] = ['sm', 'md', 'lg'];
  let title = $state('Pastel');
</script>

<main>
  <h1>Pastel pour Svelte</h1>

  <section>
    <h2>Boutons</h2>
    <div class="row">
      <Button variant="primary">Enregistrer</Button>
      <Button variant="outline">Annuler</Button>
      <Button href="https://github.com/LucasVbr/pastel">Voir le code</Button>
      <Button variant="outline" disabled>Désactivé</Button>
    </div>
  </section>

  <section>
    <h2>Champ</h2>
    <Field label="Titre du projet" bind:value={title} />
    <p class="muted">Aperçu : {title}</p>
  </section>

  <section>
    <h2>Tailles</h2>
    {#each sizes as size (size)}
      <div class="row sizes">
        <div class="grow"><Field label="Recherche ({size})" {size} placeholder={size} /></div>
        <Button variant="primary" {size}>Chercher</Button>
      </div>
    {/each}
  </section>

  <section>
    <h2>États</h2>
    <div class="row">
      <Badge tone="success">Publié</Badge>
      <Badge tone="warning">Brouillon</Badge>
      <Badge tone="danger">Erreur</Badge>
      <Badge tone="info">Info</Badge>
    </div>
  </section>

  <section>
    <h2>Carte</h2>
    <Card>{title}</Card>
  </section>
</main>

<style>
  :global(body) {
    margin: 0;
    background: var(--pastel-background);
    color: var(--pastel-ink);
    font: var(--pastel-text-base) / 1.5 var(--pastel-font-sans);
  }
  main {
    max-width: 40rem;
    margin: auto;
    padding: var(--pastel-space-8) var(--pastel-space-4);
    display: grid;
    gap: var(--pastel-space-8);
  }
  h1 {
    font-size: var(--pastel-text-2xl);
    margin: 0;
  }
  h2 {
    font-size: var(--pastel-text-lg);
    margin: 0 0 var(--pastel-space-3);
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: var(--pastel-space-2);
  }
  .sizes {
    flex-wrap: nowrap;
    margin-bottom: var(--pastel-space-3);
  }
  .grow {
    flex: 1;
  }
  .muted {
    color: var(--pastel-ink-muted);
    font-size: var(--pastel-text-sm);
  }
</style>
