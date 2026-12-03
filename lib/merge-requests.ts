import snapshot from "./merge-requests.snapshot.json";

const API_URL =
  "https://gitlab.com/api/v4/projects/gitlab-org%2Fgitlab-runner/merge_requests" +
  "?author_username=abdulmoizx97&scope=all&state=all&per_page=100";

type GitLabMergeRequest = {
  iid: number;
  title: string;
  state: string;
  draft: boolean;
  merged_at: string | null;
  web_url: string;
};

export type MergeRequest = {
  id: number;
  summary: string;
  url: string;
  mergedAt: string | null;
};

// Plain-language summaries. A merge request missing here falls back to its GitLab title.
const summaries: Record<number, string> = {
  8020: "Stop Runner CI variables from overriding downstream release pipelines",
  7900: "Let a failed stable release job resume and add only its missing links",
  7897: "Retry the missing service image test after a Docker Hub connection reset",
  7891: "Move the feature flags docs generator into Mage",
  7853: "Keep a failed wiki update from failing the stable release pipeline",
  7847: "Use the job’s own PATH for helper commands, including on Windows",
  8041: "Test that a request slot is released before the job executes",
  8032: "Report container startup and secret setup mistakes as configuration errors",
  8019: "Check Job Router connectivity when a runner boots",
  8018: "Publish nested test fixture images before integration jobs use them",
  8017: "Honor the POSIX escaping flag in concrete jobs",
  7965: "Suspend Docker Autoscaler jobs without state storage",
  7893: "Report terminal redirects during Vault secret reads as dependency failures",
};

function cleanTitle(title: string) {
  const text = title
    .replace(/^\w+(\([^)]*\))?:\s*/, "")
    .replace(/\s*\(closes [^)]*\)\s*$/i, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

async function fetchMergeRequests(): Promise<GitLabMergeRequest[]> {
  try {
    const response = await fetch(API_URL, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`GitLab responded with ${response.status}`);
    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("GitLab returned no merge requests");
    }
    return data as GitLabMergeRequest[];
  } catch (error) {
    console.warn("Using the saved merge request snapshot:", error);
    return snapshot;
  }
}

export async function getMergeRequests() {
  const all = await fetchMergeRequests();
  const toMergeRequest = (item: GitLabMergeRequest): MergeRequest => ({
    id: item.iid,
    summary: summaries[item.iid] ?? cleanTitle(item.title),
    url: item.web_url,
    mergedAt: item.merged_at,
  });

  return {
    merged: all
      .filter((item) => item.state === "merged")
      .sort((a, b) => (b.merged_at ?? "").localeCompare(a.merged_at ?? ""))
      .map(toMergeRequest),
    open: all
      .filter((item) => item.state === "opened" && !item.draft)
      .sort((a, b) => b.iid - a.iid)
      .map(toMergeRequest),
  };
}
