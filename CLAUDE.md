# Conventions du portail (site-maths)

Communication en français. GitHub Pages publie `main` : toute fusion met le
site sous les yeux des élèves (`.github/workflows/deploy.yml`).

## Mise en ligne

- Le travail se fait sur une branche `claude/…`, puis passe par une pull
  request. Jamais de poussée directe sur `main`.
- **Turquet autorise Claude à fusionner lui-même ses pull requests, sans
  attendre de feu vert**, dès que la modification a été réellement exécutée
  (la page ouverte dans un navigateur si elle change) et qu'aucun contrôle
  n'est rouge. Claude vérifie ensuite que la publication a réussi.
- **La fusion se lance seule, dans sa propre commande**, sous cette forme
  exacte, celle qu'autorise `.claude/settings.json` :
  `gh api -X PUT repos/turquet78/site-maths/pulls/N/merge -f merge_method=squash`
  — sans `cd`, ni `;`, ni `&&`, ni boucle. L'envoi de la branche et
  l'ouverture de la PR se lancent aussi chacun dans leur propre commande.
- Si la fusion est refusée ou reste sans réponse, Claude ne cherche pas un
  autre chemin : il dit que la PR est prête et attend l'accord de Turquet.

## Les sujets de maths étonnantes

L'accueil n'a plus qu'une porte vers eux (décision de Turquet, janvier 2027).
Un nouveau sujet s'ajoute dans `maths-etonnantes.html`, **jamais sur
l'accueil** : une ligne `<li data-p="nom-de-la-page">`, avec un
dessin du problème, `decor/vignettes/nom-de-la-page.svg` (160 × 160). Sa page a
pour retour `← Maths étonnantes`, charge `decor/letchis.js` et met chaque question dans une
`<section id="…">`. Le premier message qui commence par « Bravo » dans une
section rapporte un letchi : n'écrire « Bravo » que pour une vraie réussite.
