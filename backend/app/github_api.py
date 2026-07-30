import requests


def extract_username(github_url: str):
    if not github_url:
        return None

    github_url = github_url.strip()

    if github_url.endswith("/"):
        github_url = github_url[:-1]

    if "github.com/" in github_url:
        return github_url.split("github.com/")[-1]

    return github_url


def get_github_profile(github_url: str):
    username = extract_username(github_url)

    if not username:
        return None

    url = f"https://api.github.com/users/{username}"

    response = requests.get(url)

    if response.status_code != 200:
        return None

    data = response.json()

    return {
        "name": data.get("name"),
        "bio": data.get("bio"),
        "public_repos": data.get("public_repos"),
        "followers": data.get("followers"),
        "following": data.get("following"),
        "location": data.get("location"),
        "blog": data.get("blog"),
    }