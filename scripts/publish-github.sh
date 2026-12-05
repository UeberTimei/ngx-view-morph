#!/usr/bin/env bash
# Runs after release.sh has published to npm: attaches the built tarball to the GitHub Release
# and mirrors the package to GitHub Packages, which fills the "Packages" block on the repo page.
set -euo pipefail

name=$(node -p "require('./projects/ngx-view-morph/package.json').name")
version=$(node -p "require('./projects/ngx-view-morph/package.json').version")
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

npm pack ./dist/ngx-view-morph --pack-destination "$work"
gh release upload "$name@$version" "$work/$name-$version.tgz" --clobber

# GitHub Packages only accepts names scoped to the repository owner, in lowercase.
owner=$(echo "$GITHUB_REPOSITORY_OWNER" | tr '[:upper:]' '[:lower:]')
cp -R dist/ngx-view-morph "$work/package"
(cd "$work/package" && npm pkg set "name=@$owner/$name")

echo "//npm.pkg.github.com/:_authToken=$GH_TOKEN" >"$work/npmrc"
npm publish "$work/package" --userconfig "$work/npmrc" --registry https://npm.pkg.github.com
