# HORS-CADRE — Page de vente

Site vitrine d'une seule page pour **HORS-CADRE**, romance française contemporaine d'Anne Zillman (ebook Kindle, 169 pages).

> Un milliardaire corse. Une peintre qui a deux règles. Et un ado de quinze ans qui les a toutes lues.

La page présente le livre, ses personnages et ses décors, des extraits d'avis de lecteurs et une FAQ. Elle renvoie vers la fiche Amazon Kindle pour l'achat et l'extrait gratuit.

## Stack

Site **100 % statique**, sans dépendance ni étape de build :

- **HTML5** : une seule page (`index.html`)
- **CSS3** : `css/style.css`
- **JavaScript** natif : `js/main.js` (accordéon de la FAQ, une seule question ouverte à la fois)
- **Google Fonts** : Cormorant Garamond et Inter

## Structure

```
PageHorsCadre/
├── index.html        # Page de vente
├── css/
│   └── style.css     # Styles
├── js/
│   └── main.js       # Comportements (FAQ)
└── img/              # Couverture, portrait de l'autrice, décors
```

## Lancer le site en local

Pas d'installation nécessaire : ouvrez `index.html` dans un navigateur.

Pour un serveur local (recommandé, afin que les chemins se comportent comme en production) :

```bash
# avec Python
python -m http.server 8000

# ou avec Node.js
npx serve .
```

Puis rendez-vous sur <http://localhost:8000>.

## Mise en ligne

Le site peut être hébergé tel quel sur n'importe quel hébergeur de fichiers statiques : GitHub Pages, Netlify, Vercel, OVH…

## Liens

- Livre sur Amazon.fr : <https://www.amazon.fr/dp/B0HKHTYF67> (ASIN B0HKHTYF67)

## Droits

© Anne Zillman. Tous droits réservés : textes, couverture et images ne sont pas réutilisables sans autorisation.
