function thumbnail(project) {
    const vertical = project.aspect === "vertical" || project.category === "SHORT-FORM" || project.films?.[0]?.vertical;
    const [width, height] = project.thumbSize ?? (vertical ? [9, 16] : [16, 9]);
    return { project, width, height, ratio: width / height };
}

// One print shares its top and bottom edges with a pair, including the gutter between them.
function stackedRow(items, side, width, gap) {
    const [upper, lower, full] = side === "left" ? items : [items[1], items[2], items[0]];
    const pairRatio = 1 / (1 / upper.ratio + 1 / lower.ratio);
    const height = (width - gap + pairRatio * gap) / (pairRatio + full.ratio);
    const pairWidth = (height - gap) * pairRatio;
    const fullWidth = height * full.ratio;
    return { items, stack: side, columns: side === "left" ? [pairWidth, fullWidth] : [fullWidth, pairWidth] };
}

export function layoutGallery(projects, width, gap) {
    const items = projects.map(thumbnail);
    const compact = width < 560;
    const targetHeight = compact ? Math.max(140, width * .4) : Math.max(185, Math.min(345, width * .265));
    const maxPerRow = compact ? 3 : 5;
    const rows = [];
    let first = 0;

    if ((compact || width >= 900) && items[0]?.ratio > 1 && items[1]?.ratio > 1 && items[2]?.ratio < 1) {
        const opening = items.slice(0, 3);
        rows.push(compact ? stackedRow(opening, "left", width, gap) : { items: opening, columns: opening.map(item => item.ratio) });
        first = 3;
    }
    const wideTrio = items.slice(first, first + 3);
    if (width >= 900 && wideTrio.length === 3 && wideTrio.every(item => item.ratio > 1)) {
        rows.push(stackedRow(wideTrio, "right", width, gap));
        first += 3;
    }

    // Choose all remaining breaks together to avoid a single oversized thumbnail in the last row.
    const cost = new Array(items.length + 1).fill(Infinity);
    const next = [];
    cost[items.length] = 0;
    for (let start = items.length - 1; start >= first; start--) {
        let totalRatio = 0;
        let narrowest = Infinity;
        const ideal = targetHeight * [1.12, .88, 1][start % 3];
        for (let end = start; end < Math.min(items.length, start + maxPerRow); end++) {
            totalRatio += items[end].ratio;
            narrowest = Math.min(narrowest, items[end].ratio);
            const height = (width - gap * (end - start)) / totalRatio;
            const widthPenalty = Math.max(0, 1 - narrowest * height / (compact ? 130 : 145));
            const score = Math.log(height / ideal) ** 2 + 4 * widthPenalty ** 2 + cost[end + 1];
            if (score < cost[start]) {
                cost[start] = score;
                next[start] = end + 1;
            }
        }
    }
    for (let start = first; start < items.length; start = next[start]) {
        const row = items.slice(start, next[start]);
        rows.push({ items: row, columns: row.map(item => item.ratio) });
    }
    return rows;
}
