#!/usr/bin/env bash
# Auditoria de worktrees, só de leitura. Classifica cada worktree por tamanho,
# estado de merge, trabalho sem commit, estado no remoto e no PR, e a conversa
# mais recente que mexeu nele. Imprime uma tabela ordenada por tamanho, com um
# grupo sugerido. Nunca apaga nada: apagar é um passo do playbook, com o usuário.
#
# Uso: worktree-audit.sh [-b|--base <ref>] [repositório]
#   O repositório padrão é o atual.
#   -b define a ref que a coluna MERGED compara (por exemplo origin/integration).
#   Sem -b, a base é origin/HEAD, depois origin/main, depois origin/master.
#   origin/HEAD é a branch padrão do remoto, que pode não ser a branch em que os
#   PRs entram. Passe -b quando forem diferentes.
#
# Precisa de: git, jq e rg. O estado dos PRs usa o gh, se ele estiver disponível.
set -u

base=""
while [ $# -gt 0 ]; do
	case "$1" in
	-b|--base) [ $# -ge 2 ] || { echo "erro: $1 precisa de uma ref" >&2; exit 2; }; base="$2"; shift 2 ;;
	-h|--help) sed -n '2,/^set -u/p' "$0" | sed '$d; s/^# \{0,1\}//'; exit 0 ;;
	-*) echo "erro: opção desconhecida: $1" >&2; exit 2 ;;
	*) break ;;
	esac
done

for dep in jq rg; do
	command -v "$dep" >/dev/null 2>&1 || { echo "erro: falta o comando $dep" >&2; exit 1; }
done

repo="${1:-$(git rev-parse --show-toplevel 2>/dev/null)}"
[ -z "$repo" ] && { echo "fora de um repositório git; passe o caminho" >&2; exit 1; }
cd "$repo" || exit 1
git rev-parse --git-dir >/dev/null 2>&1 || { echo "erro: não é um repositório git: $repo" >&2; exit 1; }

# O worktree principal é a primeira entrada. Os outros são candidatos.
main_wt=$(git worktree list --porcelain | awk '/^worktree /{print $2; exit}')

if [ -z "$base" ]; then
	for cand in "$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null)" origin/main origin/master; do
		[ -n "$cand" ] && git rev-parse --verify --quiet "$cand^{commit}" >/dev/null && { base="$cand"; break; }
	done
	[ -z "$base" ] && { echo "erro: sem ref de base (faltam origin/HEAD, origin/main e origin/master); passe -b <ref>" >&2; exit 1; }
	echo "aviso: sem -b; MERGED compara com $base" >&2
fi

# A base decide a checagem de merge. O fetch é só uma tentativa e roda antes da
# checagem, porque -b pode citar uma branch que ainda não foi baixada.
case "$base" in
origin/*) git fetch origin "+refs/heads/${base#origin/}:refs/remotes/$base" --quiet 2>/dev/null \
	|| echo "aviso: não deu para baixar $base; a coluna MERGED pode estar velha" >&2 ;;
esac
git rev-parse --verify --quiet "$base^{commit}" >/dev/null 2>&1 || { echo "erro: ref de base não encontrada: $base" >&2; exit 1; }

# O stat e o date do GNU e os do macOS usam flags diferentes. Escolhe uma vez.
if stat -c %Y / >/dev/null 2>&1; then
	stat_fmt=(-c '%Y %n'); fmt_day() { date -d "@$1" '+%Y-%m-%d'; }
else
	stat_fmt=(-f '%m %N'); fmt_day() { date -r "$1" '+%Y-%m-%d'; }
fi

# Estado do PR por branch, buscado uma vez pelo gh como [{number, state, head}].
# Fica vazio quando o gh não consegue ler os PRs.
prs=$(mktemp)
if raw=$(gh pr list --author "@me" --state all --limit 1000 \
	--json number,state,headRefName 2>/dev/null); then
	printf '%s' "$raw" | jq '[.[] | {number, state: (.state | ascii_downcase), head: .headRefName}]' > "$prs" 2>/dev/null
fi
[ -s "$prs" ] || echo "[]" > "$prs"

# Pastas das conversas: ~/.claude/projects/<slug>. O slug é o caminho em que a
# conversa foi aberta, com tudo que não é letra ou número trocado por "-". Uma
# conversa pode nascer em qualquer worktree e mexer em outro, como faz a que
# inicia workers. Por isso a busca passa pelas pastas de todos eles.
transcripts=()
while IFS= read -r path; do
	dir="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects/$(printf '%s' "$path" | sed 's#[^A-Za-z0-9]#-#g')"
	[ -d "$dir" ] && transcripts+=("$dir")
done < <(git worktree list --porcelain | sed -n 's/^worktree //p')
now=$(date +%s)

echo "# base: $base"
printf "SIZE\tAGE\tMERGED\tDIRTY\tREMOTE\tPR\tLAST_CHAT\tBUCKET\tWORKTREE\n"

git worktree list --porcelain | awk '/^worktree /{print $2}' | while read -r wt; do
	[ "$wt" = "$main_wt" ] && continue

	size=$(du -sh "$wt" 2>/dev/null | awk '{print $1}')
	head=$(git -C "$wt" rev-parse HEAD 2>/dev/null)
	head_ts=$(git -C "$wt" log -1 --format='%ct' HEAD 2>/dev/null || echo 0)
	age=$([ "$head_ts" -gt 0 ] 2>/dev/null && echo "$(( (now - head_ts) / 86400 ))d" || echo "?")

	# Uma branch que entrou por squash não é ancestral da base. Nesse caso o
	# sinal de verdade é o estado do PR.
	git merge-base --is-ancestor "$head" "$base" 2>/dev/null && merged=YES || merged=no

	# Separa trabalho de verdade (edições rastreadas) de rascunho não rastreado.
	porcelain=$(git -C "$wt" status --porcelain 2>/dev/null)
	if [ -z "$porcelain" ]; then dirty=clean
	elif printf '%s\n' "$porcelain" | grep -qv '^??'; then
		dirty="wip:$(printf '%s\n' "$porcelain" | grep -cv '^??')"
	else dirty="scratch:$(printf '%s\n' "$porcelain" | grep -c '^??')"; fi

	branch=$(git -C "$wt" symbolic-ref --quiet --short HEAD 2>/dev/null || echo "")
	if [ -z "$branch" ]; then remote=detached
	elif git -C "$wt" show-ref --verify --quiet "refs/remotes/origin/$branch"; then
		[ "$(git -C "$wt" rev-parse "origin/$branch" 2>/dev/null)" = "$head" ] \
			&& remote=pushed \
			|| remote="ahead$(git -C "$wt" rev-list --count "origin/$branch..HEAD" 2>/dev/null)"
	else remote=no-remote; fi

	pr=$([ -n "$branch" ] && jq -r --arg b "$branch" \
		'.[] | select(.head==$b) | "#\(.number)/\(.state)"' "$prs" 2>/dev/null | head -1)
	[ -z "$pr" ] && pr="-"

	# Conversa mais recente que mexeu neste worktree. O caminho precisa vir
	# seguido de "/" ou de aspas, para "app-1" não casar com "app-12".
	last="-"; last_ts=0
	if [ "${#transcripts[@]}" -gt 0 ]; then
		f=$(rg -l -e "${wt}/" -e "${wt}\"" "${transcripts[@]}" 2>/dev/null \
			| xargs stat "${stat_fmt[@]}" 2>/dev/null | sort -rn | head -1)
		if [ -n "$f" ]; then last_ts=$(echo "$f" | awk '{print $1}')
			last=$(fmt_day "$last_ts" 2>/dev/null); fi
	fi
	recent=$([ "$last_ts" -gt 0 ] 2>/dev/null && [ $(( (now - last_ts) / 86400 )) -le 4 ] && echo yes || echo no)

	case "$dirty" in wip:*) bucket=hold-wip ;; *)
		case "$pr" in */open|*/draft) bucket=hold-open-pr ;; *)
			if [ "$recent" = yes ]; then bucket=verify-recent-chat
			elif [ "$merged" = YES ] || [ "$pr" != "-" ]; then bucket=safe
			else bucket=review; fi ;;
		esac ;;
	esac

	printf "%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n" \
		"$size" "$age" "$merged" "$dirty" "$remote" "$pr" "$last" "$bucket" "$wt"
done | sort -t$'\t' -k1,1 -rh

rm -f "$prs"
