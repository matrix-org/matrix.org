+++
title = "Nexum"

[extra]
thumbnail = "nexum.svg"
maintainer = "KikiZC"
maturity = "Beta"
website = "https://git.action-games.cz/kikizc/MatrixClient"
docs = "https://git.action-games.cz/kikizc/MatrixClient/src/branch/master/FEATURES.md"
matrix_room = "#nexum-community:action-games.cz"
repo = "https://git.action-games.cz/kikizc/MatrixClient"
licence = "AGPL-3.0-only"
# Screenshots are expected to be in the same folder
screenshots = ["nexum-screenshot.avif"]
featured = false

[extra.features.1stable]
e2ee = "supported"
spaces = "supported"
voip_1to1 = "supported"
threads = "supported"
sso = "supported"
voip_jitsi = "unsupported"
multi_account = "supported"
multi_language = "supported"
oauth = "unsupported"
invisible_crypto = "unknown"
image_packs = "supported"

[extra.features.2experimental]
voip_matrixrtc = "supported"
sliding_sync = "unsupported"

[extra.packages]
windows_installer = "https://git.action-games.cz/kikizc/MatrixClient/releases"
other_linux_link = "https://git.action-games.cz/kikizc/MatrixClient/releases"
+++

A native Matrix client for Linux, Windows and Android with a rearrangeable tiling layout, installable appearance bundles and a plugin API. Written in C# on .NET with Avalonia, on top of its own Matrix SDK.
