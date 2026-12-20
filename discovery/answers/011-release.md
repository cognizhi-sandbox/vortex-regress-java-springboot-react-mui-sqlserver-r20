# Answer 11: Release and rollout

**Question.** How is the product released? Proposed: built as a Docker image, run with Docker Compose, delivered through GitHub Actions; previews use the mock sign-in provider and staging uses Microsoft Entra ID; the whole product ships as one release with both features. Anything else, such as a go-live date or a data migration?

**Answer.** One release of both features through GitHub Actions and Docker Compose, previews on the mock provider, staging on Entra ID, no data migration (new product).

**Answered by.** the autopilot policy (no person read it)

## Facts

- release.delivery: GitHub Actions, Docker image, Docker Compose
- release.shape: one release, both features
- release.migration: none
