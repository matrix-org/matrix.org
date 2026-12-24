const STYLE = "https://tiles.openfreemap.org/styles/positron";
const CLUSTER_MAX_ZOOM = 12;
const SCALE = 2;
const LOCATE_ZOOM = 10;
// Zooming close to the middle of a country would suggest a location we do not have.
const COUNTRY_ZOOM = 5.5;
const STATUSES = ["active", "pilot", "planned"];
const EUROPE = [[-11, 36], [30, 66]];
// Ring dash patterns, matching .status-mark in the stylesheet.
const DASHES = { pilot: [7, 4], planned: [2, 3] };

const root = document.querySelector(".deployments");
const form = root.querySelector("#deployment-filters");
const entries = [...root.querySelector("#deployment-data").content.querySelectorAll(".deployment")];
const stage = root.querySelector(".deployments-stage");
const panel = root.querySelector("#deployment-panel");
const menu = form.querySelector("details");
const menuButton = menu.querySelector("summary");
const list = panel.querySelector("ul");
const closeButton = panel.querySelector(".deployment-close");
const backButton = panel.querySelector(".deployment-back");
const count = form.querySelector("#deployment-count");
const empty = root.querySelector(".deployments-empty");
const colors = Object.fromEntries(
    STATUSES.map((status) => [status, getComputedStyle(root).getPropertyValue(`--status-${status}`)]),
);
let source;
let shown = new Set();
// Where the focus was before the panel opened.
let opener;
let map;
// Points at the entry picked from a list.
let pin;
// The list and the map view to return to from such an entry.
let previous;

const logoUrl = (entry) => entry.querySelector("img")?.getAttribute("src") ?? "";

const visibleFeatures = () => ({
    type: "FeatureCollection",
    features: entries.flatMap((entry, index) => {
        if (!shown.has(entry)) return [];
        const { lat, lon, status } = entry.dataset;
        return {
            type: "Feature",
            geometry: { type: "Point", coordinates: [Number(lon), Number(lat)] },
            properties: { index, status, logo: logoUrl(entry) },
        };
    }),
});

// Also undoes the zoom to an entry picked from a list.
const closePanel = () => {
    pin?.remove();
    if (previous) map.easeTo(previous.camera);
    previous = undefined;
    if (panel.hidden) return;
    const hadFocus = panel.contains(document.activeElement);
    panel.hidden = true;
    if (hadFocus) opener?.focus({ preventScroll: true });
};

const showPanel = (selected) => {
    pin?.remove();
    previous = undefined;
    backButton.hidden = true;
    const items = selected.map((entry) => {
        const item = entry.cloneNode(true);
        item.dataset.index = entries.indexOf(entry);
        if (selected.length === 1) {
            // Nothing to open: the button becomes a plain heading.
            const button = item.querySelector(".deployment-summary");
            const heading = Object.assign(document.createElement("div"), { className: button.className });
            heading.append(...button.childNodes);
            button.replaceWith(heading);
        }
        return item;
    });
    list.replaceChildren(...items);
    if (panel.hidden) opener = document.activeElement;
    panel.hidden = false;
    list.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
};

// From the centre of the map to the centre of the part the panel leaves free.
const uncoveredOffset = () => {
    const bottomSheet = panel.offsetWidth > stage.clientWidth / 2;
    return bottomSheet ? [0, -panel.offsetHeight / 2] : [panel.offsetWidth / 2, 0];
};

// The panel must not hide the marker it belongs to.
const keepVisible = ({ x, y }, position) => {
    const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = panel;
    if (x < left || x > left + width || y < top || y > top + height) return;
    map.easeTo({ center: position, offset: uncoveredOffset() });
};

// From a list to one of its entries: zoom to it and keep the way back.
const openEntry = (index) => {
    const from = {
        index,
        entries: [...list.children].map((item) => entries[item.dataset.index]),
        scroll: list.scrollTop,
        camera: { center: map.getCenter(), zoom: map.getZoom() },
    };
    showPanel([entries[index]]);
    previous = from;
    backButton.hidden = false;
    backButton.focus({ preventScroll: true });
    const { lat, lon, countryPosition } = entries[index].dataset;
    const position = [Number(lon), Number(lat)];
    pin = new maplibregl.Marker({ color: "#000", offset: [0, -20] }).setLngLat(position).addTo(map);
    const zoom = countryPosition === undefined ? LOCATE_ZOOM : COUNTRY_ZOOM;
    map.easeTo({ center: position, zoom: Math.max(map.getZoom(), zoom), offset: uncoveredOffset() });
};

const showList = () => {
    const { index, entries: selected, scroll, camera } = previous;
    showPanel(selected);
    map.easeTo(camera);
    list.scrollTop = scroll;
    list.querySelector(`[data-index="${index}"] button`)?.focus({ preventScroll: true });
};

const showFeatures = (features) => {
    const indexes = new Set(features.map((feature) => feature.properties.index));
    showPanel([...indexes].map((index) => entries[index]));
};

const entryName = (entry) => entry.querySelector("strong").textContent;

const applyFilters = () => {
    const data = new FormData(form);
    const categories = new Set(data.getAll("category"));
    const statuses = new Set(data.getAll("status"));
    shown = new Set(entries.filter(({ dataset }) => categories.has(dataset.category) && statuses.has(dataset.status)));
    menuButton.classList.toggle("enabled", menu.querySelector("input:not(:checked)") !== null);
    count.value = `${shown.size} deployments shown`;
    // Without any entry at all there is nothing the filters could bring back.
    empty.hidden = shown.size > 0 || entries.length === 0;
    closePanel();
    source?.setData(visibleFeatures());
};

menu.addEventListener("toggle", () => {
    menuButton.classList.toggle("expanded", menu.open);
    if (menu.open) closePanel();
});
// Close the menu when the pointer or the focus moves elsewhere.
document.addEventListener("pointerdown", ({ target }) => {
    if (!menu.contains(target)) menu.open = false;
});
menu.addEventListener("focusout", ({ relatedTarget }) => {
    if (relatedTarget && !menu.contains(relatedTarget)) menu.open = false;
});
closeButton.addEventListener("click", closePanel);
backButton.addEventListener("click", showList);
list.addEventListener("click", ({ target }) => {
    const button = target.closest("button.deployment-summary");
    if (button) openEntry(Number(button.closest(".deployment").dataset.index));
});
// The keyboard and screen reader way to the entries: map markers cannot be focused.
form.querySelector("#deployment-list").addEventListener("click", () => {
    showPanel([...shown].sort((a, b) => entryName(a).localeCompare(entryName(b))));
});
document.addEventListener("keydown", ({ key }) => {
    if (key !== "Escape") return;
    if (menu.open) {
        if (menu.contains(document.activeElement)) menuButton.focus();
        menu.open = false;
    } else {
        closePanel();
    }
});
empty.querySelector("button").addEventListener("click", () => {
    form.reset();
    applyFilters();
    // The button is gone now.
    form.querySelector("input").focus();
});
form.addEventListener("click", ({ target }) => {
    const { select } = target.dataset;
    if (!select) return;
    for (const input of target.closest("details").querySelectorAll("input")) {
        input.checked = select === "all";
    }
    applyFilters();
});
form.addEventListener("change", applyFilters);
// The browser may restore checkbox state when navigating back.
applyFilters();

const canvasContext = (size) => {
    const context = new OffscreenCanvas(size * SCALE, size * SCALE).getContext("2d");
    context.scale(SCALE, SCALE);
    return context;
};

const circle = (context, size, radius, from = 0, to = 2 * Math.PI) => {
    context.beginPath();
    context.arc(size / 2, size / 2, radius, from, to);
};

// A logo (or a plain dot) inside a ring showing the status.
const markerImage = (status, logo) => {
    const size = logo ? 40 : 20;
    const context = canvasContext(size);
    circle(context, size, size / 2 - 1);
    context.fillStyle = "#fff";
    context.fill();
    if (logo) {
        const fit = (size * 0.65) / Math.max(logo.naturalWidth, logo.naturalHeight);
        const [width, height] = [logo.naturalWidth * fit, logo.naturalHeight * fit];
        context.drawImage(logo, (size - width) / 2, (size - height) / 2, width, height);
    } else {
        circle(context, size, 4);
        context.fillStyle = colors[status];
        context.fill();
    }
    circle(context, size, size / 2 - 2.5);
    context.strokeStyle = colors[status];
    context.lineWidth = 4;
    context.setLineDash(DASHES[status] ?? []);
    context.stroke();
    return context;
};

// The number of entries inside a ring split by their statuses.
const clusterImage = (counts) => {
    const size = 44;
    const total = counts.reduce((sum, value) => sum + value);
    const context = canvasContext(size);
    circle(context, size, size / 2 - 1);
    context.fillStyle = "#fff";
    context.fill();
    context.lineWidth = 6;
    let angle = -Math.PI / 2;
    counts.forEach((value, i) => {
        if (!value) return;
        const next = angle + (value / total) * 2 * Math.PI;
        circle(context, size, size / 2 - 4, angle, next);
        context.strokeStyle = colors[STATUSES[i]];
        context.stroke();
        angle = next;
    });
    context.fillStyle = "#000";
    context.font = "bold 14px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(total, size / 2, size / 2 + 1);
    return context;
};

const loadLogos = async () => {
    const urls = new Set(entries.map(logoUrl).filter(Boolean));
    const logos = new Map();
    await Promise.all([...urls].map(async (url) => {
        const image = Object.assign(new Image(), { src: url });
        try {
            await image.decode();
            logos.set(url, image);
        } catch (error) {
            console.warn(`Could not load logo ${url}`, error);
        }
    }));
    return logos;
};

const addLayers = async (map) => {
    const logos = await loadLogos();
    // Marker images are drawn the first time the map asks for them.
    map.on("styleimagemissing", ({ id }) => {
        const [kind, ...parts] = id.split("|");
        if (kind !== "marker" && kind !== "cluster") return;
        const context = kind === "marker" ? markerImage(parts[0], logos.get(parts[1])) : clusterImage(parts.map(Number));
        const { width, height } = context.canvas;
        map.addImage(id, context.getImageData(0, 0, width, height), { pixelRatio: SCALE });
    });

    map.addSource("deployments", {
        type: "geojson",
        data: visibleFeatures(),
        cluster: true,
        clusterRadius: 44,
        clusterMaxZoom: CLUSTER_MAX_ZOOM,
        clusterProperties: Object.fromEntries(
            STATUSES.map((status) => [status, ["+", ["case", ["==", ["get", "status"], status], 1, 0]]]),
        ),
    });
    map.addLayer({
        id: "points",
        type: "symbol",
        source: "deployments",
        filter: ["!", ["has", "point_count"]],
        layout: {
            "icon-image": ["concat", "marker|", ["get", "status"], "|", ["get", "logo"]],
            "icon-allow-overlap": true,
        },
    });
    map.addLayer({
        id: "clusters",
        type: "symbol",
        source: "deployments",
        filter: ["has", "point_count"],
        layout: {
            "icon-image": ["concat", "cluster", ...STATUSES.flatMap((status) => ["|", ["get", status]])],
            "icon-allow-overlap": true,
        },
    });
    source = map.getSource("deployments");

    map.on("click", async (event) => {
        const [first, ...rest] = map.queryRenderedFeatures(event.point, { layers: ["points", "clusters"] });
        if (!first) return closePanel();
        const { cluster_id: id, point_count: size } = first.properties;
        if (id === undefined) {
            showFeatures([first, ...rest]);
            return keepVisible(event.point, first.geometry.coordinates);
        }
        const zoom = await source.getClusterExpansionZoom(id);
        // Entries sharing one country position never separate by zooming.
        if (zoom > CLUSTER_MAX_ZOOM) {
            showFeatures(await source.getClusterLeaves(id, size, 0));
            keepVisible(event.point, first.geometry.coordinates);
        } else {
            closePanel();
            map.easeTo({ center: first.geometry.coordinates, zoom });
        }
    });
    for (const layer of ["points", "clusters"]) {
        map.on("mouseenter", layer, () => { map.getCanvas().style.cursor = "pointer"; });
        map.on("mouseleave", layer, () => { map.getCanvas().style.cursor = ""; });
    }
};

const showFallback = (error) => {
    console.warn("Could not show the map", error);
    stage.hidden = true;
    root.querySelector(".deployments-fallback").hidden = false;
};

try {
    map = new maplibregl.Map({
        container: "deployments-map",
        style: STYLE,
        bounds: EUROPE,
        // The top leaves room for the filters.
        fitBoundsOptions: { padding: { top: 60, bottom: 20, left: 20, right: 20 } },
        // On touch screens one finger has to keep scrolling the page.
        cooperativeGestures: matchMedia("(pointer: coarse)").matches,
        locale: { "Map.Title": "Map of Matrix deployments" },
    });
    map.addControl(new maplibregl.NavigationControl());
    map.addControl(new maplibregl.FullscreenControl({ container: stage }));
    map.once("load", () => addLayers(map));
    // Without a style there are no markers. Later tile errors are harmless.
    map.on("error", ({ error }) => {
        if (!map.getStyle()) showFallback(error);
    });
} catch (error) {
    // No WebGL or no MapLibre.
    showFallback(error);
}
