import { GitHubActivity } from "@/components/ui/github-activity";

const USERNAME = "ayushpatil0810";

export function GithubActivity() {
  return (
    <section className="home-section" aria-labelledby="github-heading">
      <div className="section-heading">
        <h2 id="github-heading">GitHub activity</h2>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="section-link"
        >
          @{USERNAME}
        </a>
      </div>
      <GitHubActivity
        username={USERNAME}
        showMonths
        cellSize={10}
        accent="#267653"
        className="w-full rounded-none border-0 bg-transparent px-0 py-1"
        style={{ width: "100%" }}
      />
    </section>
  );
}
