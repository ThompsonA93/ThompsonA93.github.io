import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from 'vite';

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
  language: string | null;
  topics: string[];
  stars: number;
  archived: boolean;
  isCodelab: boolean;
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
const CACHE_DIR = join(process.cwd(), '.cache');
const CACHE_FILE = join(CACHE_DIR, 'github-projects.json');

interface GraphQLRepoNode {
  name: string;
  nameWithOwner: string;
  owner: { login: string };
  description: string | null;
  url: string;
  pushedAt: string;
  stargazerCount: number;
  isArchived: boolean;
  primaryLanguage: { name: string } | null;
  repositoryTopics: {
    nodes: { topic: { name: string } }[];
  };
}

interface GraphQLResponse {
  data?: {
    personal?: { repositories: { nodes: GraphQLRepoNode[] } };
    lohnknechte?: { repositories: { nodes: GraphQLRepoNode[] } };
    latentware?: { repositories: { nodes: GraphQLRepoNode[] } };
    vocalis?: { repositories: { nodes: GraphQLRepoNode[] } };
  };
  errors?: { message: string }[];
}

interface RestApiRepo {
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

function resolveGitHubToken(): string {
  const mode = process.env.NODE_ENV || 'development';
  const env = loadEnv(mode, process.cwd(), '');
  const candidate =
    env.GH_FETCH_TOKEN ||
    env.GITHUB_TOKEN ||
    process.env.GH_FETCH_TOKEN ||
    process.env.GITHUB_TOKEN ||
    import.meta.env.GH_FETCH_TOKEN ||
    import.meta.env.GITHUB_TOKEN ||
    '';
  return typeof candidate === 'string' ? candidate.trim() : '';
}

function formatDate(iso: string): { label: string; timestamp: number } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { label: 'Unknown', timestamp: 0 };
  return {
    label: d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: '2-digit' }),
    timestamp: d.getTime(),
  };
}

function deduplicateAndSort(items: ProjectRepo[]): ProjectRepo[] {
  const seen = new Set<string>();
  return items
    .filter((r) => {
      if (seen.has(r.fullName)) return false;
      seen.add(r.fullName);
      return true;
    })
    .sort((a, b) => b.pushedTimestamp - a.pushedTimestamp);
}

function readCachedRepos(): ProjectRepo[] {
  try {
    if (!existsSync(CACHE_FILE)) return [];
    const raw = JSON.parse(readFileSync(CACHE_FILE, 'utf-8')) as { repos?: ProjectRepo[] };
    return Array.isArray(raw.repos) ? raw.repos : [];
  } catch {
    return [];
  }
}

function writeCachedRepos(repos: ProjectRepo[]): void {
  try {
    mkdirSync(CACHE_DIR, { recursive: true });
    writeFileSync(
      CACHE_FILE,
      JSON.stringify({ updatedAt: new Date().toISOString(), repos }, null, 2),
      'utf-8'
    );
  } catch {
    // Ignore cache write errors on read-only filesystems
  }
}

function mapGraphQLNodes(nodes: GraphQLRepoNode[], source: OrgMetadata): ProjectRepo[] {
  return nodes
    .filter((repo) => !EXCLUDED_REPOS.has(repo.name))
    .map((repo) => {
      const { label, timestamp } = formatDate(repo.pushedAt);
      return {
        name: repo.name,
        fullName: repo.nameWithOwner,
        owner: repo.owner?.login || source.label,
        source: source.key,
        sourceLabel: source.label,
        description: repo.description?.trim() || 'No description available.',
        url: repo.url,
        pushedAt: label,
        pushedTimestamp: timestamp,
        language: repo.primaryLanguage?.name || null,
        topics: (repo.repositoryTopics?.nodes || []).map((t) => t.topic.name),
        stars: repo.stargazerCount ?? 0,
        archived: Boolean(repo.isArchived),
        isCodelab: repo.name.toLowerCase().includes('codelab'),
      };
    });
}

async function fetchViaGraphQL(
  username: string,
  token: string
): Promise<{ repos: ProjectRepo[]; warnings: string[] }> {
  const query = `
    fragment RepoFields on Repository {
      name
      nameWithOwner
      owner { login }
      description
      url
      pushedAt
      stargazerCount
      isArchived
      primaryLanguage { name }
      repositoryTopics(first: 8) {
        nodes {
          topic { name }
        }
      }
    }

    query PortfolioRepos($username: String!) {
      personal: user(login: $username) {
        repositories(first: 100, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes { ...RepoFields }
        }
      }
      lohnknechte: organization(login: "Lohnknechte") {
        repositories(first: 100, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes { ...RepoFields }
        }
      }
      latentware: organization(login: "LatentWare") {
        repositories(first: 100, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes { ...RepoFields }
        }
      }
      vocalis: organization(login: "Vocalis-OG") {
        repositories(first: 100, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes { ...RepoFields }
        }
      }
    }
  `;

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'thomas-auer-portfolio-build',
    },
    body: JSON.stringify({ query, variables: { username } }),
  });

  if (!response.ok) {
    return {
      repos: [],
      warnings: [`GitHub GraphQL returned ${response.status} (${response.statusText})`],
    };
  }

  const payload = (await response.json()) as GraphQLResponse;
  const warnings = (payload.errors || []).map((e) => e.message);

  const sourceMap: Record<RepoSourceKey, OrgMetadata> = Object.fromEntries(
    REPO_SOURCES.map((s) => [s.key, s])
  ) as Record<RepoSourceKey, OrgMetadata>;

  const combined = [
    ...mapGraphQLNodes(payload.data?.personal?.repositories?.nodes || [], sourceMap.personal),
    ...mapGraphQLNodes(payload.data?.lohnknechte?.repositories?.nodes || [], sourceMap.Lohnknechte),
    ...mapGraphQLNodes(payload.data?.latentware?.repositories?.nodes || [], sourceMap.LatentWare),
    ...mapGraphQLNodes(payload.data?.vocalis?.repositories?.nodes || [], sourceMap['Vocalis-OG']),
  ];

  return { repos: deduplicateAndSort(combined), warnings };
}

async function fetchViaFallbackRest(username: string): Promise<{ repos: ProjectRepo[]; warnings: string[] }> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'thomas-auer-portfolio-build',
  };

  const results = await Promise.all(
    REPO_SOURCES.map(async (source) => {
      const url =
        source.key === 'personal'
          ? `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`
          : `https://api.github.com/orgs/${encodeURIComponent(source.key)}/repos?per_page=100&sort=pushed`;

      try {
        const res = await fetch(url, { headers });
        if (!res.ok) {
          return { repos: [], warning: `${source.label}: GitHub REST returned ${res.status}` };
        }
        const raw = (await res.json()) as RestApiRepo[];
        const repos: ProjectRepo[] = raw
          .filter((r) => !EXCLUDED_REPOS.has(r.name))
          .map((r) => {
            const { label, timestamp } = formatDate(r.pushed_at);
            return {
              name: r.name,
              fullName: r.full_name,
              owner: r.owner?.login || source.label,
              source: source.key,
              sourceLabel: source.label,
              description: r.description?.trim() || 'No description available.',
              url: r.html_url,
              pushedAt: label,
              pushedTimestamp: timestamp,
              language: r.language || null,
              topics: Array.isArray(r.topics) ? r.topics : [],
              stars: r.stargazers_count ?? 0,
              archived: Boolean(r.archived),
              isCodelab: r.name.toLowerCase().includes('codelab'),
            };
          });
        return { repos };
      } catch (err) {
        return {
          repos: [],
          warning: `${source.label}: ${err instanceof Error ? err.message : 'Network error'}`,
        };
      }
    })
  );

  const combined = results.flatMap((r) => r.repos);
  const warnings = results.flatMap((r) => (r.warning ? [r.warning] : []));
  return { repos: deduplicateAndSort(combined), warnings };
}

export async function getAllProjects(username = 'ThompsonA93'): Promise<{
  repos: ProjectRepo[];
  sources: OrgMetadata[];
  warnings: string[];
}> {
  const token = resolveGitHubToken();

  const { repos, warnings } =
    token.length > 0
      ? await fetchViaGraphQL(username, token)
      : await fetchViaFallbackRest(username);

  if (repos.length > 0) {
    writeCachedRepos(repos);
    return { repos, sources: REPO_SOURCES, warnings };
  }

  const cached = readCachedRepos();
  if (cached.length > 0) {
    return {
      repos: cached,
      sources: REPO_SOURCES,
      warnings: [...warnings, 'Serving cached repository snapshot'],
    };
  }

  return { repos: [], sources: REPO_SOURCES, warnings };
}