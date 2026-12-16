# Universitários 2027 · Responsáveis

Painel do círculo: agenda de cada responsável, lembretes, calendário 2027, ficha de cada data, contato por WhatsApp e cards do Canva.

O site é estático (GitHub Pages) e guarda os dados no Firebase Firestore. O acesso é só pelo link secreto: `https://<usuario>.github.io/<repositorio>/?k=<CHAVE>`. Sem a chave, o site não mostra nada e o banco não deixa ler.

## Configurar (uma vez, ~10 min)

1. **Firebase**: em https://console.firebase.google.com crie um projeto (pode desligar o Analytics).
2. **Firestore**: menu *Build > Firestore Database > Criar banco*, modo produção, região `southamerica-east1` (São Paulo).
3. **Regras**: na aba *Regras* do Firestore, cole o conteúdo de `firestore.rules` e publique.
4. **App da Web**: em *Configurações do projeto > Seus apps*, adicione um app da Web (ícone `</>`), copie o `firebaseConfig` e cole em `config.js`.
5. **GitHub Pages**: no repositório, *Settings > Pages > Branch: main / (root) > Save*. No plano gratuito do GitHub, o Pages exige repositório público; os dados e a chave não ficam no código.
6. Abra o link com a chave, clique em **Importar dados iniciais** (pode escolher o arquivo de contatos com WhatsApp, que **não** deve ir para o GitHub).

## Arquivos

- `index.html`: o site inteiro.
- `config.js`: configuração do Firebase (é pública por natureza; a proteção vem das regras + chave).
- `firestore.rules`: regras do banco.
- `seed.json`: atividades, pessoas (sem telefone) e link do Canva para a primeira importação.

Para trocar a chave (se o link vazar): use outra chave no link e importe de novo; a antiga deixa de ser usada.
