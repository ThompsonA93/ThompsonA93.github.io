export type RepoSourceKey = 'personal' | 'LatentWare' | 'Lohnknechte' | 'Vocalis-OG';

export interface OrgMetadata {
  key: RepoSourceKey;
  label: string;
  githubUrl: string;
  tagline: string;
}

export interface ProjectRepo {
  name: string;
  fullName: string;
  owner: string;
  source: RepoSourceKey;
  sourceLabel: string;
  description: string;
  url: string;
  pushedAt: string;
  pushedTimestamp: number;
  language: string;
  topics: string[];
  stars: number;
  archived: boolean;
  isCodelab: boolean;
}

interface GitHubApiRepo {
  name: string;
  full_name: string;
  owner: { login: string };
  description: string | null;
  html_url: string;
  pushed_at: string;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  archived: boolean;
}

export const REPO_SOURCES: OrgMetadata[] = [
  {
    key: 'personal',
    label: 'Personal',
    githubUrl: 'https://github.com/ThompsonA93',
    tagline: 'Individual engineering projects, systems experiments, and university codelabs.',
  },
  {
    key: 'Lohnknechte',
    label: 'Lohnknechte',
    githubUrl: 'https://github.com/Lohnknechte',
    tagline: 'Collaborative game & software engineering cohort maintained with apprentices.',
  },
  {
    key: 'LatentWare',
    label: 'LatentWare',
    githubUrl: 'https://github.com/LatentWare',
    tagline: 'Independent software R&D and early-stage product prototypes.',
  },
  {
    key: 'Vocalis-OG',
    label: 'Vocalis-OG',
    githubUrl: 'https://github.com/Vocalis-OG',
    tagline: 'Collaborative app development collective built with peers.',
  },
];

const EXCLUDED_REPOS = new Set(['ThompsonA93', 'ThompsonA93.github.io', '.github']);

async function fetchEndpointRepos(
  endpoint: string,
  source: OrgMetadata,
  headers: Record<string, string>
): Promise<{ repos: ProjectRepo[]; warning?: string }> {
  try {
    const response = await fetch(endpoint, { headers });
    if (!response.ok) {
      return {
        repos: [],
        warning: `${source.label}: GitHub API returned ${response.status}`,
      };
    }

    const raw = (await response.json()) as GitHubApiRepo[];
    const repos: ProjectRepo[] = raw
      .filter((repo) => !EXCLUDED_REPOS.has(repo.name))
      .map((repo) => {
        const pushedDate = new Date(repo.pushed_at);
        return {
          name: repo.name,
          fullName: repo.full_name,
          owner: repo.owner?.login || source.label,
          source: source.key,
          sourceLabel: source.label,
          description: repo.description?.trim() || 'No description available.',
          url: repo.html_url,
          pushedAt: Number.isNaN(pushedDate.getTime())
            ? 'Unknown'
            : pushedDate.toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
              }),
          pushedTimestamp: Number.isNaN(pushedDate.getTime()) ? 0 : pushedDate.getTime(),
          language: repo.language || 'N/A',
          topics: Array.isArray(repo.topics) ? repo.topics : [],
          stars: repo.stargazers_count ?? 0,
          archived: Boolean(repo.archived),
          isCodelab: repo.name.toLowerCase().includes('codelab'),
        };
      });

    return { repos };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    return { repos: [], warning: `${source.label}: ${msg}` };
  }
}

export async function getAllProjects(username = 'ThompsonA93'): Promise<{
  repos: ProjectRepo[];
  sources: OrgMetadata[];
  warnings: string[];
}> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'thomas-auer-portfolio-build',
  };

  const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const requests = REPO_SOURCES.map((source) => {
    const url =
      source.key === 'personal'
        ? `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`
        : `https://api.github.com/orgs/${encodeURIComponent(source.key)}/repos?per_page=100&sort=pushed`;
    return fetchEndpointRepos(url, source, headers);
  });

  const results = await Promise.all(requests);
  const warnings = results.flatMap((r) => (r.warning ? [r.warning] : []));

  // Deduplicate by fullName in case any repo appears twice
  const seen = new Set<string>();
  const repos = results
    .flatMap((r) => r.repos)
    .filter((repo) => {
      if (seen.has(repo.fullName)) return false;
      seen.add(repo.fullName);
      return true;
    })
    .sort((a, b) => b.pushedTimestamp - a.pushedTimestamp);

  return { repos, sources: REPO_SOURCES, warnings };
}