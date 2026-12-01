#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0
# SPDX-FileCopyrightText: 2026 The Matrix.org Foundation C.I.C.

"""
Draw the country outlines of the front page deployment teaser, one SVG for each
region in content/ecosystem/deployments/regions.toml, from the public domain
Natural Earth countries. The site build runs this, the output is not committed.

Usage, from the repository root:
    python3 contrib/generate_region_maps.py
"""

import hashlib
import json
import sys
import tomllib
import urllib.request
from pathlib import Path

MAP_SOURCE = (
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/"
    "geojson/ne_50m_admin_0_countries.geojson"
)
MAP_SOURCE_SHA256 = "3e458fc036ad0a66411f2c1e6cac49c5d7bfb81cb1123bc513b22511a2b7fdeb"
REGIONS = Path("content/ecosystem/deployments/regions.toml")
OUTPUT = Path("static/assets/frontpage")
LICENSE = "SPDX-FileCopyrightText: Natural Earth\nSPDX-License-Identifier: CC0-1.0\n"


def outer_rings(countries: dict):
    for feature in countries["features"]:
        geometry = feature["geometry"]
        polygons = geometry["coordinates"]
        if geometry["type"] == "Polygon":
            polygons = [polygons]
        for polygon in polygons:
            yield polygon[0]


def draw(region: dict, countries: dict) -> str:
    """
    x is the longitude times the scale and y the negated latitude, which is what
    templates/index.html places the dots with.
    """
    west, east, south, north = (
        region[key] for key in ("west", "east", "south", "north")
    )
    scale = region["scale"]
    width, height = (east - west) * scale, north - south
    # Detail below this is not visible at teaser size.
    tolerance = height / 120

    paths = []
    for ring in outer_rings(countries):
        lons, lats = [p[0] for p in ring], [p[1] for p in ring]
        if (
            max(lons) < west
            or min(lons) > east
            or max(lats) < south
            or min(lats) > north
        ):
            continue
        points: list[tuple[float, float]] = []
        for lon, lat in ring:
            x, y = lon * scale, -lat
            if (
                not points
                or abs(x - points[-1][0]) + abs(y - points[-1][1]) > tolerance
            ):
                points.append((x, y))
        if len(points) > 2:
            paths.append("M" + " ".join(f"{x:.1f},{y:.1f}" for x, y in points) + "Z")

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{west * scale:g} {-north:g} {width:g} {height:g}">'
        f'<path fill="#e4e4e4" stroke="#fff" stroke-width="{height / 300:g}" d="{"".join(paths)}"/></svg>\n'
    )


def download() -> dict:
    with urllib.request.urlopen(MAP_SOURCE, timeout=60) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != MAP_SOURCE_SHA256:
        sys.exit(f"Unexpected content at {MAP_SOURCE}")
    return json.loads(data)


def main() -> None:
    countries = download()
    for region in tomllib.loads(REGIONS.read_text(encoding="utf-8"))["regions"]:
        target = OUTPUT / f"map-{region['id']}.svg"
        target.write_text(draw(region, countries), encoding="utf-8")
        target.with_name(target.name + ".license").write_text(LICENSE, encoding="utf-8")
        print(f"Wrote {target}")


if __name__ == "__main__":
    main()
