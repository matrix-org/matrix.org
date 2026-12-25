+++
date = "2026-12-24T18:00:00+00:00"
title = "What if I told you Matrix can be 100% metadata private?"
path = "/blog/2026/12/24/metadata-private-matrix"

[taxonomies]
author = ["Matthew Hodgson"]
category = ["General", "Holiday Special"]
+++

## The 2026 Matrix Holiday Special

TL;DR: [Yes Virginia](https://en.wikipedia.org/wiki/Yes,_Virginia,_there_is_a_Santa_Claus), you *can* have (alpha-grade) 100% metadata private Matrix for Christmas, and if you scroll down you’ll find lots of mad science demos with mixnets, oblivious functions, new experimental clients, Matrix-powered E2EE DMs for ATProto & ActivityPub, cats & dogs living together and so much more. But first, let's recap on the past year.

<!-- more -->

### Introduction

2026 has been a very busy year.

We've seen enormous uptake of Matrix across governments - tracking around 65 different
national-scale deployments across Europe and beyond. In a world where countries increasingly value
the ability to communicate without operational dependencies on any centralised service (and where
the centralised services [keep going down](https://en.wikipedia.org/wiki/2026_Microsoft_outage)),
there has been a *lot* of interest in switching to Matrix.

In the protocol itself, this has meant lots of work happening behind the scenes.  The big news is
that all four pillars of Matrix 2.0 have at last passed final comment period in the spec: Sliding
Sync, Next Gen Auth (OIDC), Invisible Crypto and now MatrixRTC have been approved for merge - and
OIDC (MSC3861) and Invisible Crypto (MSC4153) have even been merged and released!  All that remains
now is to finish updating the actual specification doc before we can at last cut a 2.0 release.  In
future, we will not be making the mistake of preannouncing major-version updates which depend on
four massive unrelated projects all landing!

MatrixRTC has been the real bête noire of the spec process - requiring entirely new primitives to be
added to Matrix in order to provide reliable VoIP signalling: [Sticky
Events](https://github.com/matrix-org/matrix-spec-proposals/pull/4354) to provide
guaranteed-delivery timeline events which 'stick' to the end of your timeline, and [Delayed
events](https://github.com/matrix-org/matrix-spec-proposals/pull/4140) to ensure that clients can
schedule events to clean up after themselves and avoid stuck call memberships.  

However, we've got there in the end and MatrixRTC is now here as the world's first ever standardised
multi-party, end-to-end encrypted, federated VoIP protocol (as far as we know!).  The VoIP team at
Element working on MatrixRTC has been frantically juggling with application work in Element Call
too, but now that the MSCs have all been approved we should expect to see the actual spec PRs
coming shortly in the new year.  We also teased the prospect of a new MatrixRTC transport as an alternative to LiveKit called Cascade - providing Matrix-native cascading conferencing in a shape which could one day land in the Matrix spec itself!

Meanwhile, there's also been huge amounts of work around security, accelerated further by huge
amounts of LLM-driven vulnerability analysis.  Last week there was a large end-of-year critical
security roll-up update for
[matrix-rust-sdk-crypto](https://github.com/matrix-org/matrix-rust-sdk/releases/tag/matrix-sdk-crypto-0.20.1),
[matrix-rust-sdk](https://github.com/matrix-org/matrix-rust-sdk/releases/tag/matrix-sdk-0.20.1),
[matrix-js-sdk](https://github.com/matrix-org/matrix-js-sdk/releases/tag/v45.4.0)
and many other projects: **if you haven't updated your matrix-rust-sdk or matrix-js-sdk apps
recently, please do so NOW**.  Also, given the current security climate, please get into the habit
of installing updates as soon as they're available - **you should pretty much assume that all
future updates include important security updates** given the volume of ongoing automated security
research.

We've also seen a massive shift in the landscape around encryption, with the post-quantum encryption
timetable being urgently accelerated by the discovery of [weaknesses in elliptic curve
cryptography](https://ecdlp.live/) as used by much of the internet today.  The cryptography team at
Element who maintain vodozemac and matrix-rust-sdk-crypto for The Matrix.org Foundation has shifted
focus to working on PQXDH as a priority given the developments - and meanwhile we've also started
planning for armageddon scenarios if public key encryption were to fail entirely (more on this
below!)

This year has also involved a lot of work on
[Project Hydra](https://matrix.org/blog/2025/08/project-hydra-improving-state-res/) -
the initiative to improve Matrix's core federation protocol.  We've made good progress on Phase 2:
implementing State DAGs ([MSC4242](https://github.com/matrix-org/matrix-spec-proposals/pull/4354))
to ensure that state is maximally consistent between servers - and doing initial implementations of
Member Keys ([MSC4430](https://github.com/matrix-org/matrix-spec-proposals/pull/4430)) to decouple
matrix IDs from DNS, improving GDPR compliance, metadata privacy and paving the way to account
portability (which we gave a [sneak preview](https://youtu.be/U5LRRNgvTZE?t=1082) of in the conference keynote!)

For a full catch-up as of October, we recommend snuggling up comfortably with a hot chocolate and (re)watch the keynote from The Matrix Conference.

{{ youtube_player(video_id="U5LRRNgvTZE", noscript_text="The Matrix Conference keynote") }}

Meanwhile on the Foundation side, there is still a lot of work happening to ensure it can continue
to play its roles of guardian of the standard, catalyst of the ecosystem, promoter of the project
and provider of Trust & Safety tooling. 

From an ecosystem perspective, the current geopolitical situation has really unlocked the adoption
of Matrix which today is the backbone of public sector's communication across Europe and the poster
child of the success stories for European digital sovereignty. Sweden's eSam collaboration working
group was the latest organisation [recommending Matrix for all communication across the Swedish
government](https://matrix.org/blog/2026/12/swedens-esam-recommends-matrix/) a few weeks ago. We've
also reached the turning point where the network effect is kicking in: after several years of
deploying their own networks, public sector organisations are now starting to leverage Matrix as an
open standard to interoperate with one another (see [the interoperability
demo](https://media.ccc.de/v/matrix-conference-2026-102388-bridging-private-federations-across-borders)
between France, Sweden, NATO, the European Commission and Schleswig Holstein at The Matrix
Conference).

However funding the team to allow the Foundation to play its role is still a sore point: despite the
growing adoption within the public sector, beyond the French Interministerial Directorate for
Digital Affairs (DINUM) and Gematik (the German healthcare interoperability agency), none of the government organisations using it for its independence actually help the
Foundation remain independent by supporting it as a member, so there is still a lot of education to
be made on [how to build a digitally sovereign
world](https://media.ccc.de/v/matrix-conference-2026-105092-sustainable-digital-sovereignty).  The key point is that the Foundation ensures Matrix remains vendor-neutral, a prerequisite to digital sovereignty - and the Foundation gives all organisations a venue to collaborate, either around the spec, or to meet in person, share progress, and work on what's next.  Without the Foundation, we risk divergence and incompatibility down the line, undermining interoperable digital sovereignty for everyone.

Meanwhile more and more organisations are building and selling Matrix, making for exciting [This
Week In Matrix weekly updates](https://matrix.org/category/this-week-in-matrix/), and the Governing
Board continues to contribute via the support of a growing number of [Working
Groups](https://matrix.org/foundation/working-groups/).

Here's the full Foundation and Governing Board update from The Matrix Conference:

{{ youtube_player(video_id="3iGwHaqc1g0", noscript_text="Foundation and Governing Board update") }}

<br/><br/>

And last but not least, here's me & Amandine squeezing in a slightly exhausted Christmas Special Matrix Live this morning :)

{{ youtube_player(video_id="zN8bN8hnXxE", noscript_text="Watch the video") }}

Now, we could go and dig into 2026 in lots more detail - but given we have [The Matrix
Conference](https://conference.matrix.org) these days to deep dive into the past year’s progress,
we thought we’d do something a little different for the rest of this year’s blog post, and talk
about the Ghost of Christmas Yet To Come... 🎄👻🎄

What follows is the follow-up to my [Next Gen Matrix talk](https://engineering.element.io/posts/metadata-mls-and-p2p-in-matrix) from The Matrix Conference. Ideally this would be a series of about 10 blog posts, but I don’t have time for that, so here goes…

### The Metadata Problem

When we first announced E2EE for Matrix back in 2015, [a lot of my talk](https://matrix.org/~matthew/2015-06-26%20Matrix%20Jardin%20Entropique.pdf) was actually about metadata. I guess we anticipated that the main criticism of Matrix’s E2EE might be that while it encrypts the data, it doesn’t help solve metadata privacy \- and so we made the talk about that.  Fast forward 11 years, and in my free time over the course of 2026 I’ve been experimenting with solving this at last. You might think of this as extreme commitment to the bit, extreme stubbornness, or patiently executing an elaborate multidecade masterplan; take your pick. Anyway, buckle up for the ride…

<blockquote>
To be clear: this work has been done firmly wearing my Matrix project lead hat - in the past all of the work here would be published on github.com/matrix-org, much as the original E2EE experiments were.  But given we want to avoid matrix-org becoming a dumping ground for experiments, I've published on github.com/element-hq for want of a better home.
</blockquote>

Once upon a time you may recall that the front page of matrix.org led with an animated diagram of how Matrix works (now relegated to the [concepts page](https://matrix.org/docs/matrix-concepts/elements-of-matrix/)):

<link rel="stylesheet" href="/blog/2026/12/mxflow.css">
<script src="/blog/2026/12/mxflow.js" defer></script>

<figure class="mxflow" data-variant="classic"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

As you can see, the way things work is that each client encrypts its messages individually and sends them to the server, which arranges them into a directed acyclic graph (DAG) per room and forwards them on their way to other servers, which authorise the messages based on the state of their copy of the rooms, resolves any merge conflicts with the new state of the room (via “state resolution”) and relays them onto their clients.

This gives you the Matrix we know and love today: fully decentralised, end-to-end encrypted, zero-trust environment between the servers; no server has to trust any other server; access control is decentralised (via state resolution); fully resilient to network partitions.

However, it also has some problems:

* State events (i.e. key-value updates like room names & room memberships) aren’t encrypted end-to-end, as the servers need to read them in order to perform state resolution.  
* While the actual message data is end-to-end encrypted, the metadata typically isn’t: the server can see who’s talking in which room, who’s in the room, when they talk and what devices a user has, as well as state events, typing notifs, reactions, edits.  
* The membership of the room is determined by the server, so a malicious server could try to visibly manipulate the membership of a room (or try to add a malicious device, although device verification exists to stop this).  
* The history accumulates on the server, which may be good for Discord/Teams/Slack style collaboration scenarios, but not so great for private messaging scenarios like Signal.

Now, this isn’t quite as bad as it sounds given Matrix is decentralised, so your metadata doesn’t get exposed to one big centralised metadata-hoovering entity like Meta or Google (or a network observer analysing the traffic in and out of Signal). Moreover, if attackers don’t know that your server exists, or if your server isn’t even on the internet, then your metadata is as private as your database. (That said, it’s worth noting that if a user on a remote server participates in a room, their server gets a copy of the room too \- so even if your own server is off the grid, the conversation metadata does get exposed to the servers of the people you talk to. This is particularly bad if you speak to users on a big server like matrix.org, which risks becoming a defacto centre of the network).  
   
However, we can do better.  As a starting point, we can incrementally improve the current protocol \- e.g. constraining client membership ([MSC3917](https://github.com/matrix-org/matrix-spec-proposals/pull/3917)), encrypting state events via Olm/Megolm ([MSC3414](https://github.com/matrix-org/matrix-spec-proposals/pull/3414)), or expiring history from the server.  In fact, MSC3917 is pretty good for stopping rogue admins from adding malicious users into rooms, and we are way overdue finishing it off (sadly it got lost in the Matrix funding wobble of 2023\) \- meanwhile you have to keep an eye on your memberlist to check that unexpected users don’t join.

But what if we could solve all of this in one fell swoop?  It may sound obvious, but one way to stop metadata accumulating on the server is not to expose it to the server in the first place, and instead hide it so that it only exists on the client, much as Signal does.  In practice, this means moving the normal Matrix room DAG to the client, but otherwise leaving it working entirely as it does today with decentralised access control, state resolution, and zero centralisation.

Alternatively, you could try to hard-lock Matrix to use centralised MLS ([RFC 9420](https://www.rfc-editor.org/info/rfc9420/): Messaging Layer Security) for end-to-end encryption and to define room membership as BWI and Famedly are proposing in [MSC4256](https://github.com/matrix-org/matrix-spec-proposals/pull/4256), removing the concept of Matrix room membership, access control and state resolution entirely \- and then trying to obfuscate metadata on the server-stored DAG.  The spec core team doesn’t believe that this is a good direction because you lose cryptographic agility if you make the protocol hard-coded to MLS (e.g. you’re stuck if public key encryption breaks); you lose decentralisation given each room has to have a central point for making state & membership changes; you lose decentralised access control; you lose the ability to skip E2EE on secure low bandwidth links; and you have to jump through significant hoops to hide metadata on the server while still storing DAGs on the server. It removes the key thing that defines Matrix: equal ownership of every conversation with no centralised points of control or failure.  In short, it’s not clear that the resulting protocol would be Matrix at all.

So, what if we move the normal Matrix DAG to the client? There are two ways of doing that: run a full homeserver in the client (Neutrino), or encrypt rooms rather than messages in the client (Tachyon).

### Neutrino

[Neutrino](https://github.com/element-hq/neutrino) is the current project for running a very lightweight minimal Rust homeserver alongside your Matrix client, embedded within the same app.  This is effectively a continuation of the original [P2P Matrix](https://arewep2pyet.com/) project from 2020-2023, which got paused after it lost funding in 2023 \- but Element is now funded to work on it again for the greater glory of Matrix by the Dutch Government, whose support is enormously appreciated.  Neutrino as it stands today targets trusted networks and implements a subset of Matrix, but the architecture is sound and looks like this \- routing traffic by default over bluetooth low energy using [Iroh](https://www.iroh.computer/):

<figure class="mxflow" data-variant="neutrino"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

Neutrino has many benefits \- not least that it forces us to ensure that Matrix state resolution is robust in the most partitioned and obnoxious of network environments: P2P.  This overlaps directly with the remaining work on Hydra to improve state resolution; at any given point Neutrino implements only the latest and greatest room version (and generally acts as a real life guinea pig for Hydra Phase 2 state DAGs and member key development, in turn informing what happens on Synapse and beyond).  Neutrino also solves the metadata problem neatly in that pure P2P has no servers \- and no servers means nowhere for metadata to be exposed\!

However, there is one big hole right now, which is that it needs a way to relay messages when the destination client is offline.  (It also has the problem that each client currently has to fan out all the messages to all the clients participating in a room).  Given we want Neutrino to be real-world usable sooner than later, we’re thinking of solving this for now by keeping things simple and stupid: if we can’t talk to a peer directly, we instead send the PDU to our server, which can then relay it on to the destination clientside server if/when it next sees it.  In future, with member keys ([MSC4430](https://github.com/matrix-org/matrix-spec-proposals/pull/4430)) implemented, we could conceivably multihome the user’s account between their client-side Neutrino and their normal server-side Matrix server so they get best of worlds \- albeit at the expense of exposing metadata to the server again.

You can hear more about Neutrino and P2P Matrix in the [Next Gen Matrix talk](https://youtu.be/GvQS2JoFu4Q?t=1114) from The Matrix Conference \- or watch it [get launched live at DWebCamp](https://dwebcamp.org/videos/peer-to-peer-matrix-a-new-hope/) back in June.  Adventurous Android users can also play with Element X Neutrino ([source](https://github.com/element-hq/element-x-android-neutrino), [26.10.1-r111+neutrino.0.10.0 APK](https://drive.google.com/file/d/115knm_N5oUsvEVjqmDz47kHnhnKvvSdK/view?usp=drive_link)).

However, Neutrino isn’t the main focus of this post.  Instead, I’d like to tell you the tale of Tachyon.

### Tachyon

**Disclaimer**: what follows is pretty much science fiction; the result of sketching out ideas and iterating on them with Claude.  None of this is production code, and none of it should be used anywhere near production.  That said, this is roughly the 4th iteration of refining the implementations, which is why I’ve chosen to publish the code and share the ideas more broadly for comment at this point.  While the work has been done with my Matrix project lead hat on in my own time, it doesn’t necessarily represent the views of the Spec Core Team (although I’ve run the work past the SCT and nobody has pushed back yet :D). As such I’m publishing the work as a proposal on github.com/element-hq for now, rather than anointing it as an official Matrix.org Foundation project of some kind on github.com/matrix-org.

Much like earlier experiments in P2P Matrix, the code here is intended for experimentation rather than production use and comes with no guarantees whatsoever about security, whether it works or has even been tested, or that it will be maintained in any way in future \- although assuming this gets positive feedback, I’d hope that we’ll find a way to build this out for real and add it to Matrix properly.  The chances are very high that I won’t have bandwidth to accept any contributions to these experimental projects.  Finally, I should mention that even if a lot of the code and proto-MSCs are heavily AI-assisted, this post is all lovingly hand-written by yours truly.

Much as neutrinos are incredibly small and speedy particles that actually exist (and can be detected via [insanely](https://www-sk.icrr.u-tokyo.ac.jp/en/sk/) [cool](https://icecube.wisc.edu/) [underground](https://www.lngs.infn.it/en/lvd/) observatories) … tachyons are entirely hypothetical particles which are so small and speedy that they can travel faster than the speed of light, do amazing things, and are (for now) total science fiction.  Therefore it seemed like an appropriate codename to steal for sci-fi experiments in metadata-protecting Matrix.  (As an aside, when folks thought they had discovered tachyons a few years ago they turned out to be [neutrinos all along](https://www.livescience.com/18603-error-faster-light-neutrinos.html) plus a loose fiber connector; make of that what you will.)

Meanwhile, back in the real world of Matrix, the idea of Tachyon is: what if your Matrix client itself owned the room DAG rather than your Matrix server \- and clients worked by encrypting the room rather than the messages in the room?  Practically speaking, it looks like this:

<figure class="mxflow" data-variant="tachyon"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

Now, the key properties here are that:

* The client talks to the server over normal Matrix, via to-device messages. There are no server changes required at all.  
* The rooms exist **only** on the clients, inside the client SDK.  The server literally doesn’t know what rooms exist any more \- all it can see is devices sending messages to sets of other devices.  
* The rooms are normal Matrix rooms, benefiting from the last 12 years of tuning Matrix events, DAGs and state resolution.  
* The end-to-end encryption layer is pluggable without hardcoding it into Matrix: you can skip it entirely (please don’t\!) or use whatever the current best practice E2EE layer is \- be that Olm/Megolm, MLS, DMLS, OTR, mixnets, Enigma machines or more.

I’ve been experimenting with this approach within matrix-rust-sdk in a fork at [https\://github.com/element-hq/matrix-rust-sdk-tachyon](https://github.com/element-hq/matrix-rust-sdk-tachyon). matrix-rust-sdk conveniently already has an [EventCache](https://github.com/matrix-org/matrix-rust-sdk/issues/3280) storage abstraction which stores rooms clientside \- but was built for rendering timelines rather than storing DAGs.  How hard could it be to make it store the DAGs too?

#### Photon

The answer to this is **photon** (with huge apologies to any particle physicists reading; the codenames of the various layers from this point on get increasingly arbitrary).  Photon is the core experimental layer which lets the Rust SDK track the room and state DAGs, synchronise them over to-device messages, and inject them into the timeline API.  It does this by adding three tables alongside the existing `events` table:

* `photon_events`, which tracks the ‘federation’ data for a given event (its `prev_events` for the room DAG; its `prev_state_events` for its MSC4242 State DAG; is it accepted/soft-failed/rejected; etc).   
* `photon_state`, a [temporal state table](https://docs.google.com/presentation/d/1pKtLl4vCV3-8xz8crvxWL1GLAZtpeQovGBpakqAiugI) which caches the rooms’ state at any given point in time.  
* `photon_rooms`, the current event and state extremities for each room.

Then, it hooks into the to-device path in order to intercept inbound `org.matrix.experimental.photon.v1.encrypted` messages, which are (by default) simply Megolm payloads but sent over to-device.  The megolm keys are shared over Olm as normal `m.room_key`.  Then, the decrypted to-device event either contains a PDU (`photon.v1.event`), EDU (`photon.v1.ephemeral`).  Alternatively you could receive a 1:1 (Olm-encrypted) invite (`photon.v1.invite`) or a get\_missing\_events “repair” (`photon.v1.sync`) request. Clients also gossip their forward DAG extremities every 60s or so via `photon.v1.sync`. In practice you can think of this as an almost direct mapping to the normal federation Server-Server API and if/when it makes it into Matrix proper I’d expect the to-device msgs to be renamed to map directly onto the SS HTTP API equivalents and their semantics.

Because each sent message sends the same ciphertext to all the recipient devices, the current to-device API is a bit suboptimal given you have to repeat the ciphertext to each user.  So, photon introduces an optional enhancement (that should be its own MSC) to let the server temporarily [cache and reuse](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/photon/MSC.md#server-extension-shared-to-device-content) the recipient list.

Finally, Photon vendors Neutrino’s state resolution implementation verbatim and uses it to maintain the room DAGs, and injects the virtual rooms that it decrypts as if it had been received via sliding sync, and thence into the room list and room timeline.  It also implements member keys (MSC4430), using sender of form @\<member key\>:key.invalid, signing the events via the member key.  The block diagram looks like this:

<pre style="font-size: 0.8em; line-height: 1.3;">
  <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs#L1120">to-device (Megolm)</a>      <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs#L605">Room::send</a> / send queue
          |                        |
          v                        v
    +------------------- <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs">photon/mod.rs</a> ---------------------+
    |  <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs#L1385">receive</a>, <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs#L1469">park</a>, <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/repair.rs">repair</a>       <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/mod.rs#L710">build on extremities</a>     |
    +---------------------------+---------------------------+
                                | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/store.rs#L58">with_dag</a>(room, f)   (<a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/store.rs">store.rs</a>)
                                v
    +--------------- <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L227">RoomDag</a> (<a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs">dag.rs</a>) ----------------------+
    | in-memory working set: nodes (&lt;=<a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L75">4096</a>), by_time,       |
    | extremities, state_after (heads only), open rows      |
    |                                                       |
    | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L559">accept</a>(pdu):                                          |
    |   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/state_res.rs#L721">state_at_heads</a>(prev_state_events) --+               |
    |   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/auth_events.rs#L99">calculate_auth_events</a>               |  <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/tree/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/">photon/</a>      |
    |   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/auth_rules.rs#L69">check_auth_rules</a> (<a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L641">state before</a>)     |  <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/tree/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/">neutrino/</a>    |
    |   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/neutrino/auth_rules.rs#L69">check_auth_rules</a> (<a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L701">current state</a>) ---+  (vendored)   |
    |   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L829">place()</a> -&gt; time, <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L863">splice()</a> -&gt; state rows             |
    |                 ^ <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L284">impl StateProvider for RoomDag</a>:     |
    |                   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L285">get_event</a> / <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L295">auth_chain</a> / <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L327">state_after</a>|
    +------+----------------------------------+-------------+
     <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L100">Need::X</a> | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/store.rs#L186">fill()</a>        <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L1366">take_changes()</a>   | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/dag.rs#L1353">fresh_live()</a>
     (load,  v retry)        <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk-sqlite/src/event_cache_store.rs#L2176">photon_save</a>      v
    +--- <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk-base/src/event_cache/store/traits.rs#L236">event cache store</a> (one txn) ---+   <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/inject.rs">inject.rs</a>: synthetic sliding
    | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk-sqlite/migrations/event_cache_store/022_photon.sql#L8">photon_events</a>  links, verdicts,   |   sync response
    |                time               |     |
    | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk-sqlite/migrations/event_cache_store/022_photon.sql#L26">photon_state</a>   temporal state     |     +-&gt; <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/inject.rs#L153">process_sliding_sync</a>
    | <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk-sqlite/migrations/event_cache_store/022_photon.sql#L43">photon_rooms</a>   extremities etc    |     |     -&gt; state store, RoomInfo
    | events         event JSON  &lt;------+-----+-&gt; <a href="https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/860aaf591782949b4e925538cf2c5b6edcf9a821/crates/matrix-sdk/src/photon/inject.rs#L175">event_cache.handle_room_updates</a>
    | linked_chunks  timeline positions |           -&gt; events + linked chunks
    +-----------------------------------+           -&gt; timeline
</pre>

You can think of it as the brain of a homeserver (Neutrino) wedged unceremoniously into matrix-rust-sdk’s event cache, without needing to worry about implementing any CS APIs, and simply encrypting the DAG over Megolm.  As another way to help orientate and compare what’s going on relative to normal Matrix and Neutrino, here’s an updated version of the periodic table from the Next Gen Matrix talk from the Matrix Conference (with the yet-to-come stuff greyed out):  
{{ figure(
    img="/blog/img/2026-12-24-periodic-table.avif"
    caption=""
    alt="Periodic table of next-gen Matrix encryption, showing which layers live on the client and which on the server. Today: events and Megolm on the client, the event DAG and state resolution on the server. Neutrino: everything on the client, with an optional relay server. Tachyon's Photon: events, DAG, state resolution and Megolm on the client, with the server only storing and forwarding to-device messages. Fermion, Boson, Hadron and Axion are greyed out as later Tachyon dialects"
) }}

A draft of Photon as a stack of claude-generated PRs can be found here…

* [PR \#3](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/3): design of photon rooms, and a draft MSC  
* [PR \#4](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/4): photon DAG storage in the event cache stores  
* [PR \#5](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/5): photon event format, member ids and signing  
* [PR \#6](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/6): vendor neutrino's auth rules and state resolution  
* [PR \#7](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/7): the photon room DAG  
* [PR \#8](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/8): store-backed photon DAGs, injection into the SDK, and room creation  
* [PR \#9](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/9): send events in photon rooms  
* [PR \#10](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/10): receive photon events; invite, join, leave  
* [PR \#11](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/11): repair photon rooms between devices  
* [PR \#12](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/12): typing notices and read receipts in photon rooms  
* [PR \#13](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/13): expose photon rooms over the FFI, and run its tests in CI  
* [Synapse PR \#20690](https://github.com/element-hq/synapse/pull/20690): the server side, shared-content `/sendToDevice` with recipient set deltas

…alongside a generated [design doc](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/photon/DESIGN.md) and [proto-MSC](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/photon/MSC.md).

#### Fermion

The next layer of the stack exercises the E2EE plugability by switching out the end-to-end encryption from using Olm/Megolm to using vanilla RFC 9420 MLS.

The reason for experimenting with MLS here is:

* MLS provides better post-compromise security than Olm/Megolm, as if a device gets removed from the group, the group secret changes for all participants or they can’t participate at all (whereas in Olm/Megolm you have to rely on each sender correctly updating its megolm session)  
* In theory MLS can scale to larger group sizes better.  
* MLS gets a lot of security attention as an IETF RFC, e.g. with formally verified implementations  
* For instance, BSI (Germany’s cybersecurity agency) effectively mandates it for VS-NfD (“RESTRICTED”) classification communication.

However, MLS comes with some disadvantages:

* Vanilla RFC 9420 MLS requires a logically centralised sequencing function (a “delivery service”) in order to function. I tried to [push back on this](https://mailarchive.ietf.org/arch/msg/mls/MnLJkbJ_Mwe8Oz0Ll6delGJLPz4/) back when MLS was first introduced at IETF 101, but the working group concluded that decentralisation was a complication which could be figured out later.  
* Bandwidth requirements are significant, especially with PQ ciphers \- for instance, the total traffic on the server of joining a room with 1000 devices is around 55MB when using X-Wing (hybrid ML-KEM-768 \+ X25519).  This could be improved with things like [Slim MLS](https://datatracker.ietf.org/doc/draft-robert-mls-slim/).  
* There are scenarios where the MLS tree can end up with holes in it, reducing the performance benefits.  
* It’s complicated, especially when you decentralise it\!

Eitherway, what better place to give MLS a try than in Tachyon.  So, with Fermion, we encrypt the photon-style messages over vanilla MLS instead (using OpenMLS), encrypting each message to every device in the room.  Control of the room’s user membership is determined entirely by the Matrix state DAG \- same as any other Matrix room, and so uses normal Matrix state resolution to implement joins/parts/kicks/invites and power level access control. The MLS group membership is then driven by the Matrix room membership: members deterministically issue MLS commits to keep the devices in sync with the users in the room.  Users advertise the devices they have by including a hash of their device keys on each message they send, so that participants can rapidly pick up stale device lists and add them to the group (assuming the devices are verified).  Invites work by sending the invitee a bundle of state out of band (by Olm, for expedience) so that they can immediately show an invite and then join the room later even if everyone else is offline.

Fermion requires a centralised sequencing function whenever there is an MLS commit (i.e. the group membership changes or is refreshed) \- and for this, we add a basic ‘arbiter’ server API which adjudicates the canonical sequence of MLS commits in a room.  The arbiter runs on a single server (by default, the one where the room’s creator lives, although can be overridden via a `org.matrix.experimental.fermion.v1.arbiter` state event in the room). Every time a device sends a MLS commit (which are normal Matrix timeline events of type `org.matrix.experimental.fermion.v1.commit`, encrypted over MLS), it first POSTs to /rooms/{hash of roomId}/commits on its server with the details of the commit: the new epoch, the previous epoch, and an encrypted copy of the commit in the case of vanilla MLS. This means the arbiter acts as an encrypted log, ensuring that malicious clients can’t block the arbiter by presenting the hash of a fictitious commit; instead they have to provide the actual commit (which, if spurious, will just get discarded by clients). The arbiter responds with a signed ruling of the current (‘tip’) epoch.  If the committer doesn’t recognise the tip, it GETs the log to replay the commits in the canonical order in order to catch up to the tip, and then retries.  In all honesty, the Fermion arbiter needs a lot more work \- e.g. to avoid being DoSed with large or garbage commits.  However, it does the job of illustrating how one can sequence commits without requiring a full MLS delivery service (and so exposing metadata of the room to the server).

Fermion’s PRs are:

* [PR \#14](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/14): design of MLS for photon rooms (covers both fermion and boson)  
* [PR \#15](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/15): MLS provider, store, leaf credential and KeyPackages (fermion 1/3)  
* [PR \#16](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/16): room traffic as MLS application messages (fermion 2/3)  
* [PR \#17](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/17): keep the MLS group in step with room membership (fermion 3/3)

#### Boson

Boson then extends Fermion to Decentralized MLS: relaxing the requirement for a centralised sequencing function by instead consciously letting MLS groups fork by issuing concurrent commits (due to network partitions or races) \- forming a DAG of epochs.  For this, we use [a fork](https://github.com/element-hq/openmls-dmls) of the DMLS branch of OpenMLS from Phoenix R\&D. The main novelty of DMLS over our old Decentralised MLS work from [https\://arewemlsyet.com/](https://arewemlsyet.com/) is that it uses puncturable PRFs to ensure that the init\_secret of a given epoch cannot be derived more than once from the parent epoch \- thus providing forward secrecy between epochs even while holding old epochs around.  By default, it also holds old message keys around for an hour in case of out-of-order delivery from a source (although given to-device messages should be ordered, this is unnecessary).

If a client sees that a fork has happened \- i.e. it’s ended up with two conflicting MLS partitions due to receiving multiple commits, then the expectation is that the client who authored the commit with the lowest epoch ID will send a commit to resolve the fork, determining which of the partitions will be the live one going forwards (optionally using the Fermion arbiter to determine the canonical ordering, or failing that picking the one with the lowest epoch ID).  If the resolving client is offline, then the others step in deterministically to send the commit.

To stop a member who was removed or demoted from acting as if from before the change, each DMLS commit ‘seals’ the state DAG's extremities (as an MLS group context extension). When a DMLS fork resolves, the winning branch’s seal is the reference point: state from the other branch still merges by state resolution, except events whose sender had lost the right to send them at the sealed state, which are void. Combined with the arbiter, whose rulings fix which commit wins, this gives membership and power levels a form of [ERA finality](https://dl.acm.org/doi/10.1145/3806077.3806691) to the state DAG.

Boson can still operate in non-forked ‘vanilla\_mls’ mode (albeit using DMLS’s line protocol), but then if the arbiter is unavailable to rule on the commit ordering, commits (e.g. membership events changes) will fail.

Boson’s PRs are…

* [PR \#18](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/18): follow the room's commits and refuse the invalid ones (boson 1/5)  
* [PR \#19](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/19): an arbiter orders commits; forks resolve by its rulings (boson 2/5)  
* [PR \#20](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/20): announce MLS epoch extremities in the heads exchange (boson 3/5)  
* [PR \#21](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/21): seal room state to the commit order (boson 4/5)  
* [PR \#22](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/22): rooms whose arbiter sequences a vanilla MLS group (boson 5/5)  
* [Synapse PR \#20691](https://github.com/element-hq/synapse/pull/20691): the server side, an arbiter that orders the MLS commits of device-kept rooms

…and includes generated docs for [design](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/boson/DESIGN.md), [proto-MSC](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/boson/MSC.md) and [known issues](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/boson/KNOWN_ISSUES.md).

#### Hadron

Hadron is then when it gets good \- or at least better.  Hadron takes the basic premise of Boson (tunnelling Matrix rooms over DMLS) and hardens it based on smoke testing, load testing (1000 users per room), automated audit, building a threat model and invariants, and then analysing the model via formal methods (Tamarin) and formally asserting some of the core properties of fermion via StateRight.

The changes are:

* Support logging in on a new device if nobody else is online.  
  * This works by storing the encrypted state DAG of the room in account\_data, so that at least a fresh login can see what rooms the user is in and participate going forwards.  
* Switch to encrypting per-user rather than per-device.  
  * To support logging in when nobody else is online, you have to join the MLS groups via external commits, which cannot be protected via puncturable PRFs.  Therefore an attacker with access to ciphertext who captures a device which still holds the epoch an external commit joined from (its external\_secret) can decrypt all traffic from that external commit until the device's next commit.  
  * Therefore to minimise blast radius, we form the user’s devices into its own DMLS group.  These share the leaf key of the room’s MLS tree, which now encrypts per user.  
    * One could also choose to disallow logging in when you don’t have another device online, and eliminate external commits entirely.  
  * This significantly improves privacy, given other users can no longer see what devices a user has.  
  * This also improves scalability, given you only have to commit to your device group when you sign in on a new device (rather than having to commit to every room you’re in) \- and the room DMLS groups now only include users, rather than all of their devices.  
  * Every time the user changes their device DMLS group, the new device creates a private leaf key for participation in the room DAG, signed by the previous one to form a chain or ‘line’ of keys. To stop removed devices getting back into the room, a ‘witness’ API on the server can stop backdating by signing which happened first.  
* Use X-Wing KEM for post-quantum encryption.  
  * **N.B. Tachyon is *not* Matrix’s immediate answer to post-quantum encryption: instead our plan is to finish [PQXDH](https://github.com/matrix-org/vodozemac/pull/120) as rapidly as possible.**  However, for obvious reasons it feels worthwhile to make Tachyon PQC from the outset.  
* Add a semi-static “inbox key” (`io.element.hadron.inbox`) which each user advertises on their membership event for use by ‘housekeeping’ traffic rather than Olm (e.g. `photon.v1.sync` traffic).  The key rotates every week.

The map of the hardening activity is shown below \- [Tamarin symbolic models](https://github.com/element-hq/matrix-rust-sdk-tachyon/tree/matthew/tachyon/docs/hadron/formal) being used to prove the coherency of the model as extracted from the code (inevitably incomplete, but better than nothing in that it caught a lot of issues), especially around the per-user MLS groups, and StateRight being used to verify the actual code around the Room DAG.

{{ figure(
    img="/blog/img/2026-12-24-formal-methods.avif"
    caption=""
    alt="Map of the Tachyon stack by layer (Hadron, Boson, Fermion, Photon, libraries, servers), outlining which components are covered by Tamarin proofs and which by Stateright models of the real code, with the rest covered only by integration tests and smoke runs"
) }}

The most important tool ended up being chaos testing: smoke-testing the SDK by running a bunch of clients (headless [aurora](https://github.com/element-hq/aurora) running matrix-rust-sdk in WASM, in this instance) against a bunch of servers while all sharing a room, and while deterministically but randomly sending messages and performing operations as rapidly as possible… while also intermittently deterministically partitioning the servers from each other by firewalling their traffic.  By looping on repeatedly torturing the DAG like this with different random seeds and sizings, and fixing bugs until all clients converge on the same room DAG, all sorts of interesting edge cases surfaced and got solved.

The smoketest generates realtime interactive animated sequence diagrams showing which clients and servers did what.  Originally this was a conventional linear sequence diagram, but for any non-trivial size of test I found it really hard to get an overview of what was going on and whether things were working, due to having to scroll up and down constantly.  So I switched to using polar coordinates, which makes it much easier to get an overview (while also looking miles prettier).  The hyperbolic grey lines show causality \- if you hover over them you’ll see they show the journey of each operation from being queued on a given client to actually being executed and then finally executing its side-effects on the other clients.  This particular run showed 3 synapses, each with 3 [aurora-tachyons](https://github.com/element-hq/aurora/tree/matthew/tachyon) connected (in hadron mode), each doing 60 random operations over the course of the test… while the big red arcs show the synapses being partitioned from the rest of the network at points during the run.  (If you’re looking for the code: the smoke-test is messy in the extreme, even by these standards, and I haven’t published yet).

<iframe src="/blog/img/smoke-20261221-031556.svg" loading="lazy" title="Interactive polar sequence diagram of a Tachyon smoketest run" style="width: 100%; aspect-ratio: 2168 / 1528; border: 0;"></iframe>

*Hover over (or tap) the lines to trace each operation, or [open the diagram full-size](/blog/img/smoke-20261221-031556.svg).*

Finally, while we’re at it, here’s what the load-tests showed on X-Wing \+ DMLS as a post-quantum cipher (ignore the RAM usage, given the test rig was simulating 1000 clients):

{{ figure(
    img="/blog/img/2026-12-24-scale-1000-pq.avif"
    caption=""
    alt="Four charts from the Hadron X-Wing load test growing one room to 1,002 members. CPU time to add one member rises linearly to about 4.2s for the inviter and 1.2s for the joiner. Bytes on the wire to add one member reach about 14MB uploaded and 70MB delivered across all recipients. Peak process memory reaches about 3.1GB while one client's stores on disk stay near 0.1GB. At 1,002 members, an invite or heads round uploads about 10MB while each member receives around 10KB"
) }}

Hadron’s PRs are:

* [PR \#23](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/23): hadron design, invariants and threat model  
* [PR \#24](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/24): join a room's MLS group by external commit (hadron 1/8)  
* [PR \#25](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/25): save rooms sealed in account data for new devices (hadron 2/8)  
* [PR \#26](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/26): one MLS leaf per user, bound to the master key (hadron 3/8)  
* [PR \#27](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/27): seal control traffic to a user's inbox key (hadron 4/8)  
* [PR \#28](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/28): hand the shared leaf between a user's devices (hadron 5/8)  
* [PR \#29](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/29): change the leaf's key and order moves by a witness (hadron 6/8)  
* [PR \#30](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/30): recover the shared leaf with the succession key (hadron 7/8)  
* [PR \#31](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/31): hadron scale test and a post-quantum (X-Wing) ciphersuite (hadron 8/8)  
* [Synapse PR \#20692](https://github.com/element-hq/synapse/pull/20692): the server side, any-device one-time key claims and a session witness endpoint

…which includes docs for the [design](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/DESIGN.md), [per-user MLS groups](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/VIRTUAL_CLIENTS.md), [stated invariants](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/INVARIANTS.md), [threat model](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/THREAT_MODEL.md), [proto-MSC](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/MSC.md) and [known issues](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/KNOWN_ISSUES.md).

And then subsequent follow ups based on the formal verification:

* [PR \#37](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/37): judge a commit by a pure function of its facts, and let a mend stand  
* [PR \#38](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/38): rename the "said" leaf to "named leaf", and check which key chain wrapped the saved-rooms key  
* [PR \#39](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/39): ignore a late Welcome for an old epoch, and validate every leaf of a tree received on joining  
* [PR \#40](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/40): treat the MLS tree as a copy of the room state  
* [PR \#41](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/41): store the room's seal in the MLS group context  
* [PR \#42](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/42): check a device's leaf against the master key in the room state  
* [PR \#43](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/43): keep the fork back-off until the room has stayed unforked  
* [PR \#44](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/44): make one shared leaf per user the only mode  
* [PR \#45](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/45): let users who all recovered separately find each other again  
* [PR \#46](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/46): make a newly added device pick up its rooms immediately  
* [PR \#57](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/57): fixes for refused branches, the seal, recovery, key packages, and what reaches the server  
* [PR \#70](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/70): send a message asked for again by the group's ratchet only  
* [PR \#73](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/73): make the succession key when recovering an account that has none  
* [PR \#74](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/74): an invite one device accepts is joined on the user's other devices

Stateright model checks:

* [PR \#36](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/36): model-check the room DAG and its seal against the implementation  
* [PR \#47](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/47): model-check how members judge commits  
* [PR \#48](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/48): model-check fork resolution, replayed Welcomes and ticket joins  
* [PR \#49](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/49): model-check the group's membership against the room's

Tamarin models:

* [PR \#50](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/50): Tamarin models of the leaf key chain, fork choice and the device group  
* [PR \#51](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/51): Tamarin models of saved rooms, event authorship and group entry  
* [PR \#52](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/52): composed Tamarin model (1/3), rules and supporting lemmas  
* [PR \#53](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/53): composed Tamarin model (2/3), how keys leak and messages are read  
* [PR \#54](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/54): composed Tamarin model (3/3), rest of the attack table, and docs

#### So, after all that, does it work?

Well, it works enough to get some confidence that there might be a valid idea buried here somewhere :)

During development, I’ve been experimenting with a playground called [cyclotron](https://github.com/element-hq/cyclotron) as a quick way of poking at a set of clients using a given dialect of the protocol.  A bit like the smoke test, it works by spinning up a bunch of synapses in docker and then talking to them via a bunch of different web clients \- in this instance, 4 stripped-down aurora instances sitting side by side in the same browser tab.  In order to help you see what’s going on, it intercepts all the network traffic via a trivial HTTPS proxy and shows you it in realtime like a poor man’s Wireshark.  It also lets you partition the servers, similar to the smoketest.  Meanwhile, it also lets you spelunk into the Matrix DAG, DMLS tree(s), DMLS epoch DAG for each server to see what’s happening.

Here’s a quick demo showing alice (on two devices), bob & charlie in a hadron room in their tachyon parallel world…

{{ youtube_player(video_id="PrPheUJuOM0", noscript_text="Cyclotron demo") }}

If you are feeling incredibly foolhardy and adventurous, you can try running it yourself; spin up a VM, and then…

`git clone https://github.com/element-hq/cyclotron`  
`cd cyclotron`  
`docker compose up`

…and head over to [http\://localhost:8580](http://localhost:8580) to have a play.  Only hadron has been tested recently (you may get lucky on the other dialects, although frankly hadron’s the only one worth experimenting with in practice).  You may also spot “lepton” in there, which is yet another protocol dialect I haven’t bothered mentioning \- this is simply client-side state resolution in rust-sdk for existing Matrix rooms, and a topic for a different day.

#### Okay, but what about real clients?

The beauty of doing this all in matrix-rust-sdk, with the server changes all being optional (to-device recipient lists, fermion/boson arbiter and the hadron witness arbiter) is that any client using rust-sdk can swap to the hadron branch and give it a whirl \- **although please use a test account** to avoid any risks of mangling your normal encryption state (4S) and clogging up with lots of weird account\_data and to\_device message traffic.

However, before letting you at some test clients, there’s one more thing…

The core idea of Tachyon is that the server simply becomes a naive store-and-forward queue.  What if the destination device is currently online though?  Do we even need to store-and-forward it?  In fact, **do we need the server at all?**

So, while Tachyon is not trying to compete with Neutrino and the P2P Matrix initiative, it feels like we’re missing a trick not to also support sending the payloads directly to the other client if it’s online \- thereby eliminating any metadata on the server whatsoever (given the server won’t even see the data\!).  So, it’s easy enough to [add in another transport](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/58) to rust-sdk to send the to-device [directly to device](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/63) via [Iroh](https://www.iroh.computer/):

<figure class="mxflow" data-variant="tachyon-iroh"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

So, with that in mind, here are some Tachyon test builds running on [matrix-rust-sdk-tachyon](https://github.com/element-hq/matrix-rust-sdk-tachyon):

* [Element Tachyon iOS on Testflight](https://testflight.apple.com/join/ExUTSxb1) ([source](https://github.com/element-hq/element-x-ios/tree/matthew/tachyon))  
* [Element Tachyon Android APK](https://drive.google.com/file/d/1L4d33XaSMUb6gRLwwkqOMtdqGC5oT1nK/view?usp=drive_link) ([source](https://github.com/element-hq/element-x-android/tree/matthew/tachyon))  
* [Aurora Tachyon](https://aurora-tachyon.netlify.app) (barebones web-client running on matrix-rust-sdk; [source](https://github.com/element-hq/aurora/tree/matthew/tachyon))

**These are highly highly experimental, unstable, insecure, unmaintained and strictly for demo purposes only \- once again, do NOT use your real account with these.**

One other thing: while playing with Tachyon I realised I wanted a native matrix-rust-sdk desktop client for my own experimentation which can plug into Iroh and talk direct to the mobile clients.  Element Web is in the middle of the great transition to matrix-rust-sdk by all shifting its react components to a MVVM paradigm so the underlying SDK can be swapped; Aurora (the testjig running the MVVM modules against matrix-rust-sdk in WASM) is deliberately barebones; and both are web-based.

So I took the opportunity to experiment with the hotness of native-rust desktop apps and generated a [EGUI](https://github.com/emilk/egui)\-based desktop client codenamed [maser](https://github.com/element-hq/maser).  **Maser is not the future of Element Desktop;** it’s just a testbed for messing around with Tachyon and other next-generation experiments, somewhat filling the hole left by [Hydrogen](https://github.com/element-hq/hydrogen-web) \- although I’m hoping it will act as a way to set expectations in future (especially around performance\!).  Again, super experimental, but if you want to give it a go: [https\://github.com/element-hq/maser/releases](https://github.com/element-hq/maser/releases).

Anyway, here’s a video of Tachyon doing its thing in maser, aurora & Element Tachyon.

{{ youtube_player(video_id="_qAhC8pA0gg", noscript_text="Tachyon demo") }}

But wait, there’s more\!

The more I’ve been playing around with Tachyon and metadata protection in general, the more it makes me think of the early days of E2EE in Matrix, where we wanted to provide a compatibility shim for existing clients so that they could participate in E2EE rooms even if they had no idea what E2EE is.  The end result was [Pantalaimon](https://github.com/matrix-org/pantalaimon), a friendly daemon which would sit alongside your client and be your spirit guide to the encrypted realm.  It’s hard to measure how successful Pantalaimon really was in helping bridge the gap to E2EE \- but despite the main project now being archived, I know many folks still use it in production, and it’s been fun to see rust alternatives like [https\://github.com/troublemaker-dev/pantalaimon-rs](https://github.com/troublemaker-dev/pantalaimon-rs) and [https\://github.com/alphapapa/ement-e2ee](https://github.com/alphapapa/ement-e2ee) popup.  Meanwhile it was a common way to add E2EE to bridges and bots for many years.

So, as we spiral further into the metadata privacy rabbithole, I found myself wondering how the same pattern could work there too?  What if we could transfigure *any* Matrix client into a magical metadata-privacy-protecting peer-to-peer-wormholing chimera?  The answer is yes, and I’m calling it [Pantachyon](https://github.com/element-hq/pantachyon). (**Again, please don’t use this with real accounts.**)

<figure class="mxflow" data-variant="pantachyon"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

Pantachyon is completely generated code and almost entirely untested, but I thought I’d put it out there as food for thought.  It works with OIDC, and optionally can decrypt megolm too if you want to use it like pantalaimon.  Here’s a quick video of vanilla Element Web talking to Element Tachyon via Pantachyon.

{{ youtube_player(video_id="6In93VSJcYw", noscript_text="Pantachyon demo") }}

#### Unlinkability

A few weeks ago, our friends at BWI asked me for thoughts on how to do full unlinkability in Matrix: protecting metadata such that a snapshot of the database doesn’t reveal which users are in which rooms, or what devices they have, or even which sessions they have.   This is the point where we start to surpass Signal in terms of metadata privacy, given Signal can see the devices you’re talking to as well as who owns them (but not who’s sending them, with Sealed Sender).

In normal Matrix, this would be quite a pain as not only would you have to change how auth works, but most of the CS API would have to be changed to avoid unintentionally correlating data together.

However in Tachyon, the server already doesn’t know what rooms the user is in\!  So “all” you need is to anonymously authenticate the users (by [RFC 9576: Privacy Pass](https://www.rfc-editor.org/info/rfc9576) in this instance), and send the to-device messages over anonymous mailboxes rather than the normal to-device API.  If you want to support logging in when nobody else is online, you’d also need anonymous “lockers” to store your account\_data rather than the normal account\_data API.  Meanwhile Hadron already hides user devices from other users (and from the server\!) so I don’t think you need to bother with creating tonnes of per-room device keys.

So, Axion is the codename for the experiment in implementing this in matrix-rust-sdk-tachyon and Synapse.  Frankly, having built it, it’s quite terrifying: the server admin no longer has any way of knowing which user is doing what on their server, given the users authenticate anonymously. This obviously opens the door to DoSes as well as moderation challenges.  Both can be solved via privacy-preserving anti-abuse mechanisms (anonymous ratelimits, ZK proofs of reputation), much of which would benefit normal Matrix too.  But we're not going to unleash this until the anti-abuse work has happened.

#### How much further can we push this?

One might think that Axion might provide the holy grail of metadata protection: after all, your database just ends up being a bunch of anonymous mailboxes and lockers, where anonymous users dump and retrieve anonymous data.  However, in practice, an observer looking at the traffic patterns, IP addresses, various protocol stack fingerprints etc will have a pretty good idea of who’s who in practice and who’s talking to who. Axion would be great against an attacker who steals your database to figure out who’s talking to who, but not for a persistent attacker who’s reading your HTTP logs or wiresharking your traffic.

So, as we reach the bottom of the rabbithole \- how might we attain true 100% metadata privacy, including resistance to traffic analysis, while still operating over the Internet?  The most likely answer is [mixnets](https://en.wikipedia.org/wiki/Mix_network).  These are the holy grail for protection against metadata analysis. Each message is wrapped in layers of encryption inside a fixed-size packet and routed through a large network of mix servers; each server strips one layer, holds the packet for a random delay and sends it on mixed in with everyone else’s, so nobody watching can match what goes in to what comes out, and no single server knows both sender and recipient. Clients and servers also send a constant stream of cover (decoy) traffic, so an observer cannot even tell when someone is really talking, let alone to whom.

While I was reading up on mixnets I came across [Katzenpost](https://katzenpost.network/) \- which looked particularly interesting as a fully libre implementation, as well as having recently added a storage layer to the mixnet called [Pigeonhole](https://katzenpost.network/docs/pigeonhole_explained/) which looks admirably well suited to store-and-forward.

It’s at this point that I feel particularly smug that Tachyon’s architecture is encryption agnostic \- for while one might try to tunnel DMLS packets over Pigeonhole, one would rapidly hit the problem that mixnets are very deliberately *slow*, and the overhead of all the DMLS handshaking and traffic would make it entirely unusable, especially with PQ DMLS overhead.  Moreover, Katzenpost obviously provides its own end-to-end encryption layer in the mixnet already, and Pigeonhole adds the ability to form groups in terms of who is granted capability to read a given inbox.

So, in order to route Tachyon over Katzenpost, we simply [plug in Pigeonhole](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/64) at [the Photon layer](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/65) \- routing compressed but unencrypted Matrix DAG directly over the mixnet, using [pigeonhole as store and forward](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-pigeonhole.md):

<figure class="mxflow" data-variant="tachyon-katzenpost"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

And here’s a video of maser (with a Katzenpost transport in matrix-rust-sdk-tachyon) running over a local katzenpost mixnet running in docker (which you can watch with [katzenpost-viz](https://github.com/element-hq/katzenpost-viz)).  In order to keep the throughput and latency usable, this is running with 30 packets/s of cover traffic from the client, which works out at about 1.5Mbps up and 0.8Mbps down of traffic, as each packet is 3082 bytes \- similar bandwidth to running a video call).  In total the whole mixnet uses 29 Mbit/s across all nodes.  Full notes [here](https://github.com/element-hq/portable-matrix/tree/main/networks/pigeonhole).

{{ youtube_player(video_id="aPi1OHUS5cA", noscript_text="Maser over Katzenpost demo") }}

At those sort of speeds, you can see the latency is roughly 30 seconds to send a message.  Ironically this is mainly due to the CPU overhead of post-quantum encryption rather than there being insufficient covertraffic, which has to use CTIDH1024 (Commutative Supersingular Isogeny Diffie-Hellman) for non-interactive key exchange, which is distinctly CPU intensive.  Switching to X25519 speeds things up to 3-4 seconds to send a message, at the expense of quantum resilience.

And so we find ourselves lying dazed at the bottom of the metadata privacy rabbithole.

#### Portable Matrix

While we’ve been looking at Tachyon so far in the context of metadata privacy, we can also take it in an entirely different direction.

The same trick which lets us run Tachyon over Katzenpost or Iroh rather than normal Matrix to-device messages can also let us layer E2EE Matrix rooms over *any* protocol which supports store and forward semantics and somewhere to store your DMLS key packages. I’ve dubbed this [Portable Matrix](https://github.com/element-hq/portable-matrix).  It’s the sort of thing that we hoped that [MIMI](https://datatracker.ietf.org/group/mimi/about/) might have become \- a way to do interoperable E2EE messaging across different platforms without sacrificing decentralisation, while piggybacking on Matrix’s existing semantics, event formats and client base.

So, what shall we tunnel Matrix over?  The first things which came to mind were: [Email](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-email.md) (SMTP+IMAP, [PR \#68](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/68)), [XMPP](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-xmpp.md) (stanzas+pubsub, [PR \#61](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/61)), [atproto](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-atproto.md) ([now it has permissioned spaces\!](https://atproto.com/blog/the-spaces-public-beta-is-now-live), [PR \#62](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/62)), [ActivityPub](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-activitypub.md) ([PR \#67](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/67)) and maybe even [POSIX filesystems](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/transports/MSC-folder.md) ([PR \#60](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/60); Matrix-over-Dropbox anyone?).  Any rumours that I considered tunnelling Matrix over txn IDs of £0.01 SWIFT payments are totally untrue. Likewise smuggling Matrix around over decks of [playing cards](https://ashfn.com/blog/posts/3/).

Anyway, predictably enough, I generated a [quick spike](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/matthew/tachyon/docs/hadron/TRANSPORTS.md) to see what it would look like \- focusing mainly on ActivityPub and ATProto, given ATProto just sprouted permissioned spaces a few weeks ago, and meanwhile I’m a bit worried that the [ActivityPub E2EE task force](https://github.com/swicg/activitypub-e2ee) may be at risk of reinventing Matrix (alongside everyone else trying to add decentralised E2EE messaging to their protocol).  Also, the demo works better on apps which don’t already have an encrypted chat function (unlike XMPP clients, or, to some extent, Email\!)

The result was this, using a simple [portable-matrix bridge](https://github.com/element-hq/portable-matrix/tree/main/bridge) to convert the Matrix to-device server-server traffic to atproto and activitypub and vice versa (see [PR \#66](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/66) and [PR \#71](https://github.com/element-hq/matrix-rust-sdk-tachyon/pull/71) for the SDK side).

<figure class="mxflow" data-variant="portable-activitypub"><a href="https://matrix.org/blog/2026/12/24/metadata-private-matrix">View the animated diagram on matrix.org</a></figure>

And here’s a quick demo of [Bluesky Social](https://github.com/element-hq/social-app-portable-matrix) talking to [Mastodon](https://github.com/element-hq/mastodon-portable-matrix) talking to [Maser](https://github.com/element-hq/maser) over portable Matrix tunnelled over atproto, ActivityPub and Matrix powered by matrix-rust-sdk-tachyon \- verily, [cats and dogs living together](https://www.youtube.com/watch?v=-9NMt42il4Q).  Obviously this is using the web apps (and Maser), but imagine if it was the native apps; they could just be talking direct via Iroh\!

{{ youtube_player(video_id="hPZ64xQ9xB0", noscript_text="Portable Matrix demo") }}

### In conclusion

{{ figure(
    img="/blog/img/2026-12-24-periodic-table-full.avif"
    caption="The full periodic table of possible next-gen Matrix encryption"
    alt="Periodic table comparing which layers live on the client and which on the server, for Matrix today, Neutrino, the five Tachyon dialects (Photon, Fermion, Boson, Hadron, Axion) and Portable Matrix. In every Tachyon dialect the events, event DAG, state resolution and E2E encryption are on the client and the server only stores and forwards; Portable Matrix swaps the server for Katzenpost, SMTP and IMAP, XMPP, atproto, ActivityPub or POSIX folders"
) }}

This whole adventure is intended purely as a thought experiment in where the future of Matrix *could* lie.  In past times, it would have been a big think-piece blog post; please forgive me for also throwing in some throwaway implementations to help flesh out the idea and show how it could feel. Once again, these implementations are *not* secure, and you should not use them for anything other than experimentation.  Similarly, the proto-MSCs almost certainly have holes the size of oil tankers in them and many many LLM-generated idiocies \- they are intended to trigger discussion rather than actually get implemented.  Any and all mistakes here are mine and mine alone.  Rather than PRing contributions, you will almost certainly be better off forking the code.  If you'd like to come talk about it let's use [#tachyon:matrix.org](https://matrix.to/#/#tachyon:matrix.org).

Returning to the ghost of Christmas Present \- the actual day-to-day focus of Matrix today continues to be entirely on making the current protocol as excellent as possible: finishing Hydra; finalising dehydrated devices; keeping up with vulnerability research on the current implementations; getting MatrixRTC shipped; making sure the gazillions of public sector Matrix deployments are wildly stable and secure and successful.  The tachyon idea is very much me exploring the metadata rabbithole in my spare time, on my own.

That said, [the world is changing rapidly](https://www.schneier.com/blog/archives/2026/12/new-cryptanalytic-results-against-ecc.html). One thought experiment we did recently is what would happen to Matrix if public key encryption collapsed *entirely*. The impact on today’s Matrix would be… significant: server signing keys would break, letting everyone spoof each other’s events and breaking access control; olm and megolm itself would break; megolm backups would break; device verification would break; user verification would break; and so forth.

However, in a Tachyon world, it might not be so painful. Imagine if pre-shared secrets (like wifi passwords) were our main way of establishing confidentiality. Your server admin would securely hand you the password for your account out-of-band (e.g. in person). You’d use this to auth via [SCRAM](https://www.rfc-editor.org/info/rfc7804) and perhaps via [TLS1.3 with external PSK](https://www.rfc-editor.org/info/rfc9846/#name-resumption-and-pre-shared-k) using a pre-shared key derived from the password. Then you’d switch the Tachyon encryption layer to use symmetric encryption driven by a per-room PSK (again, shared out-of-band, perhaps by QR scan), and something like hash-based signatures to stop people spoofing your messages.  And that’s it (at the expense of forward secrecy and post-compromise secrecy, but hey, at least you get confidentiality and authentication).  I’m almost tempted to ask Claude to go off and build it.  Once again, this is why I think it’s very desirable for Matrix to be able to switch your crypto out entirely when needed.

It’s worth noting that many other projects have converged on approaches like Tachyon \- [Briar’s](https://briarproject.org/) [bramble](https://code.briarproject.org/briar/briar-spec/-/blob/master/README.md) [sync protocol](https://code.briarproject.org/briar/briar-spec/-/blob/master/protocols/BSP.md) was first; [Delta.chat](https://delta.chat/en/) tunnels over SMTP and Iroh as well as chatmail; I suspect that many of the Nostr “[everything evolves into queues](https://newsletter.squishy.computer/p/natures-many-attempts-to-evolve-a)” are of a similar ilk. So, thanks go to those who have already paved the way.  Also, I’d like to thank our friends at BWI for their support over the years, especially in funding matrix-rust-sdk and Element X, and for being the main impetus to sketch out Tachyon to demonstrate that Matrix doesn’t have to be hardcoded to MLS\!

Where next?  Back to business-as-usual for me for now.  If anyone wants to fund the Foundation to make this post a reality, please get in touch with [funding@matrix.org](mailto:funding@matrix.org); who knows \- you could be responsible for Matrix 3.0 ;)

Have a wonderful holiday break, and good luck for 2027\!

Thanks for flying Matrix

Matthew, Amandine and the whole team.
