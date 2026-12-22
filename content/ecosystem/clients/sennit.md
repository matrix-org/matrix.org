+++
title = "Sennit"

[extra]
thumbnail = "sennit.png"
maintainer = "Eric Trenkel"
maturity = "Beta"
website = "https://sennit.app"
docs = ""
matrix_room = "#sennit:matrix.aachen.dev"
repo = "https://github.com/bostrot/sennit"
licence = "AGPL-3.0-only"
screenshots = []
featured = false

[extra.features.1stable]
e2ee = "supported"
spaces = "unsupported"
voip_1to1 = "supported"
threads = "partial"
sso = "supported"
voip_jitsi = "unsupported"
multi_account = "unsupported"
multi_language = "supported"
oauth = "supported"
invisible_crypto = "partial"
image_packs = "partial"

[extra.features.2experimental]
voip_matrixrtc = "unsupported"
sliding_sync = "unsupported"

[extra.packages]
windows_installer = "https://github.com/bostrot/sennit/releases/latest"
macos_installer = "https://github.com/bostrot/sennit#install"
google_play_store.app_id = "com.bostrot.weft"
apple_app_store = { app_id = "id6804951341", org = "sennit-messenger" }
other_linux_link = "https://github.com/bostrot/sennit/releases/latest"
+++

A client for people who use mautrix bridges a lot: the same person on several networks becomes one conversation, and bridge logins run inside the app.
