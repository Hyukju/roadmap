/* roadmap.js */
function initRoadmap(curriculum) {
    const semesters = ["1-1", "1-2", "2-1", "2-2", "3-1", "3-2", "4-1", "4-2"];
    const root = document.getElementById('roadmap-root');
    const svg = document.getElementById('connector-canvas');

    function getSafeId(id) { return `node-${id.toString().replace(/\s+/g, '')}`; }

    // 1. 헤더 생성
    semesters.forEach((sem, idx) => {
        const header = document.createElement('div');
        header.className = 'semester-header';
        header.style.gridColumn = idx + 1;
        header.innerText = sem;
        root.appendChild(header);
    });

    // 2. 카드 배치
    curriculum.forEach(course => {
        const card = document.createElement('div');
        card.id = getSafeId(course.id);
        card.className = `course-card ${course.type || ''}`;
        card.innerText = course.name;

        if (Array.isArray(course.sem)) {
            const startIdx = semesters.indexOf(course.sem[0]) + 1;
            card.style.gridColumn = `${startIdx} / span ${course.sem.length}`;
        } else {
            card.style.gridColumn = semesters.indexOf(course.sem) + 1;
        }

        if (course.row) card.style.gridRow = course.row + 1; // 헤더 때문에 +1

        card.addEventListener('mouseenter', () => highlightPath(course.id, curriculum));
        card.addEventListener('mouseleave', resetHighlight);
        root.appendChild(card);
    });

    function drawLines() {
        svg.querySelectorAll('path:not(#arrow-head)').forEach(p => p.remove());
        curriculum.forEach(course => {
            if (!course.parents) return;
            course.parents.forEach(pId => {
                const pEl = document.getElementById(getSafeId(pId));
                const cEl = document.getElementById(getSafeId(course.id));
                if (pEl && cEl) {
                    const sRect = svg.getBoundingClientRect();
                    const pRect = pEl.getBoundingClientRect();
                    const cRect = cEl.getBoundingClientRect();
                    const x1 = pRect.right - sRect.left;
                    const y1 = pRect.top + pRect.height / 2 - sRect.top;
                    const x2 = cRect.left - sRect.left;
                    const y2 = cRect.top + cRect.height / 2 - sRect.top;

                    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                    const d = `M ${x1} ${y1} C ${x1 + 40} ${y1}, ${x2 - 40} ${y2}, ${x2} ${y2}`;
                    path.setAttribute("d", d);
                    path.setAttribute("stroke", "var(--line-color)");
                    path.setAttribute("fill", "none");
                    path.setAttribute("marker-end", "url(#arrow)");
                    path.dataset.from = pId;
                    path.dataset.to = course.id;
                    svg.appendChild(path);
                }
            });
        });
    }

    function highlightPath(targetId, data) {
        const activeIds = new Set([targetId]);
        const activeLines = [];
        function traceUp(id) {
            const c = data.find(x => x.id === id);
            if (c && c.parents) c.parents.forEach(pId => {
                activeIds.add(pId);
                activeLines.push(`${pId}|${id}`);
                traceUp(pId);
            });
        }
        function traceDown(id) {
            data.filter(c => c.parents && c.parents.includes(id)).forEach(c => {
                activeIds.add(c.id);
                activeLines.push(`${id}|${c.id}`);
                traceDown(c.id);
            });
        }
        traceUp(targetId); traceDown(targetId);
        activeIds.forEach(id => document.getElementById(getSafeId(id))?.classList.add('active'));
        document.querySelectorAll('path').forEach(p => {
            const key = `${p.dataset.from}|${p.dataset.to}`;
            if (activeLines.includes(key)) {
                p.classList.add('active');
                p.setAttribute("marker-end", "url(#arrow-active)");
            } else { p.style.opacity = "0.1"; }
        });
    }

    function resetHighlight() {
        document.querySelectorAll('.course-card').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('path').forEach(p => {
            p.classList.remove('active');
            p.style.opacity = "1";
            p.setAttribute("marker-end", "url(#arrow)");
        });
    }

    setTimeout(drawLines, 100);
    window.addEventListener('resize', drawLines);
}