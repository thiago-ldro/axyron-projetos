# Portfólio AXYRON

Portfólio público em Next.js e TypeScript, com galeria em `/projetos`, páginas individuais e administração protegida em `/admin`.

## Desenvolvimento

Execute `npm ci` e `npm run dev`. Sem conexão com o Supabase, o desenvolvimento local apresenta o catálogo inicial; autenticação e alterações precisam de um projeto conectado.

## Produção

Copie os nomes de variáveis em `.env.example` para o ambiente de publicação. Use a URL do Supabase e uma chave publicável. Defina `NEXT_PUBLIC_AXYRON_SITE_URL` como o endereço público do portfólio. Quando o número comercial for confirmado, use `NEXT_PUBLIC_AXYRON_WHATSAPP` em formato internacional. A variável `NEXT_PUBLIC_AXYRON_INSTITUTIONAL_URL` permite incluir o endereço institucional oficial no menu.

Em um novo ambiente, aplique a migração de `supabase/migrations` e depois execute `supabase/seed.sql` para cadastrar os sete projetos iniciais. O arquivo de seed pode ser regenerado com `node scripts/seed.mjs`. A publicação de alterações pelo painel dispensa compilação.

## Administração

Convide a pessoa responsável pelo Supabase Auth e configure o redirecionamento apropriado para a confirmação e criação de senha. Depois de conferir o UUID do usuário, conceda acesso com `insert into public.portfolio_admins (user_id) values ('UUID_DO_USUARIO');`. Mantenha o cadastro público desativado. As permissões de edição e de leitura das métricas são aplicadas pelo banco e o armazenamento de mídias fica privado. Os cliques registram somente o projeto, o tipo de ação e a data.

## Capturas

O catálogo inicial inclui capturas desktop 1440 × 900, mobile 390 × 844 e página completa em WebP dos seis sites públicos. A página completa tem 1100 px de largura para reduzir o peso. SorrisoKids Family usa um cartão de acesso restrito até que as imagens sejam cadastradas no painel.
