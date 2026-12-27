#!/usr/bin/env bash

# The front page needs these before zola runs. Needs Python 3.11 or newer.
python3 contrib/generate_region_maps.py || exit 1

if [ "$CF_PAGES_BRANCH" == "main" ]; then
  # build production using base_url from the site config.toml
  zola build
elif [ "$CF_PAGES_BRANCH" == "staging" ]; then
  # build staging using CF_STAGING_URL env
  zola build --base-url $CF_STAGING_URL
else
  # build using the default cf pages env url
  zola build --base-url $CF_PAGES_URL
fi
