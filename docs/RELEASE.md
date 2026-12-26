# Release and verification

1. Verify every catalog entry maps to one source module and one umbrella export.
2. Run the static source checks and full six-group Chromium matrix.
3. Run the development dependency audit.
4. Produce 84 individual archives and one umbrella archive, install them offline and compare distributed source bytes against the repository.
5. Produce a checksum manifest and verify the generated archives before creating an immutable GitHub release.
6. Publish the matching versioned archives to GitHub Packages and verify SHA-512 registry integrity against each local archive. Existing mismatched versions must not be overwritten.
7. Check Pages deployment and live gallery, and report the actual verified release status.

GitHub Packages scope: `@brajesh31-dev`. The workflows do not publish or stage npmjs packages. No customer credential is embedded in source, archives, or config.
