# Installation locale

Prévoir Node.js 24 et npm. Exécuter les commandes depuis une copie propre du dépôt de l'application. L'exemple utilise une nouvelle base `data/mind_maps.db` et ne restaure aucune donnée existante.

## PowerShell (Windows)

```powershell
npm ci
npm run build:ui
New-Item -ItemType Directory -Force data | Out-Null
$env:MAP_DB_PATH = Join-Path (Get-Location) 'data\mind_maps.db'
$env:TURSO_DATABASE_URL = ''
$env:TURSO_AUTH_TOKEN = ''
$env:JWT_SECRET = [Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
$env:HOST = '127.0.0.1'
$env:PORT = '3000'
$securePassword = Read-Host 'Mot de passe du premier compte' -AsSecureString
$passwordForStdin = [System.Net.NetworkCredential]::new('', $securePassword).Password
try {
    $passwordForStdin | node scripts/create-user.js alice --password-stdin 'Alice' admin
} finally {
    Remove-Variable securePassword, passwordForStdin
}
npm start
```

## Bash (macOS ou Linux)

```bash
npm ci
npm run build:ui
mkdir -p data
export MAP_DB_PATH="$PWD/data/mind_maps.db"
export TURSO_DATABASE_URL=''
export TURSO_AUTH_TOKEN=''
export JWT_SECRET="$(node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))")"
export HOST='127.0.0.1'
export PORT='3000'
read -rs -p 'Mot de passe du premier compte : ' passwordForStdin
printf '\n'
printf '%s\n' "$passwordForStdin" | node scripts/create-user.js alice --password-stdin 'Alice' admin
unset passwordForStdin
npm start
```

Remplacer `alice` et `Alice` par le nom de connexion et le nom affiché souhaités. Le mot de passe est transmis à la commande par l'entrée standard. Ouvrir `http://127.0.0.1:3000/` et se connecter. La route `/api/health` doit annoncer `database: connected` et `auth: enabled`.

Conserver `MAP_DB_PATH` et **la même valeur privée** de `JWT_SECRET` pour les prochains démarrages. Les variables de l'exemple ne durent que pendant la session du terminal. `HOST=127.0.0.1` limite l'écoute à la machine locale ; le port peut être changé si nécessaire.

Avant une sauvegarde, arrêter le serveur et copier le fichier SQLite **et** le dossier `uploads/`. Les fichiers audio et images ne sont pas inclus dans la base. `MAP_UPLOADS_PATH` peut choisir un autre dossier ; dans ce cas, sauvegarder ce dossier à la place. Une copie neuve ne récupère aucune donnée d'une autre machine tant que ces deux éléments n'y sont pas restaurés. Cette installation ne suppose aucun compte Turso.
