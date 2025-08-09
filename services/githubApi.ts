export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  created_at: string;
  html_url: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

class GitHubApiService {
  private baseUrl = 'https://api.github.com';

  async searchRepositories(page: number = 1): Promise<GitHubSearchResponse> {
    // Calculate date 10 days ago from current date
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
    const dateString = tenDaysAgo.toISOString().split('T')[0];

    const url = `${this.baseUrl}/search/repositories?q=created:>${dateString}&sort=stars&order=desc&page=${page}&per_page=30`;

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
      }

      const data: GitHubSearchResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching repositories:', error);
      throw error;
    }
  }
}

export const githubApi = new GitHubApiService();
