# Portfolio — RAJOSOA Tsiory Diary Luc

Portfolio futuriste en Next.js 16 + React Three Fiber, guidé par **NOVA**, un robot 3D original.

## Lancer

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Contenu

Tout le texte (profil, expériences, études, projets, langues…) est dans [`lib/data.ts`](lib/data.ts).
Les projets perso sont des exemples : remplace-les par les tiens.

## Formulaire de contact

Le formulaire utilise une Server Action ([`app/actions.ts`](app/actions.ts)) qui envoie un email via SMTP
à `rajosoatsiorydiary@gmail.com`. Copie `.env.example` en `.env.local` et renseigne :

- `SMTP_USER` : l'adresse Gmail qui envoie
- `SMTP_PASS` : un *mot de passe d'application* Google (pas ton mot de passe normal)

Sans ces variables, le formulaire ouvre la messagerie du visiteur avec le message pré-rempli.

## Le robot

- [`components/three/Robot.tsx`](components/three/Robot.tsx) : modèle procédural, suivi du curseur,
  clignement, humeurs, bulles de dialogue, position par section.
- Ajoute `data-mood="happy" | "curious" | "focus"` sur n'importe quel élément pour que NOVA réagisse au survol.
- Pour utiliser un modèle `.glb` à la place, place-le dans `public/` et charge-le avec `useGLTF` de `@react-three/drei`
  (vérifie que sa licence autorise l'usage).
