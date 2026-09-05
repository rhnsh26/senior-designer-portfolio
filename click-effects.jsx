// Click Effects — Originkit
// Originkit — defaults rewritten to match preview. TS stripped for in-browser use.
const { useEffect, useRef, useState } = React

let audioCtx = null
function playClickTick() {
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)()
        if (audioCtx.state === "suspended") audioCtx.resume()
        const t0 = audioCtx.currentTime
        const osc = audioCtx.createOscillator()
        const gain = audioCtx.createGain()
        osc.type = "sine"
        osc.frequency.setValueAtTime(950, t0)
        osc.frequency.exponentialRampToValueAtTime(340, t0 + 0.09)
        gain.gain.setValueAtTime(0.14, t0)
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.1)
        osc.connect(gain)
        gain.connect(audioCtx.destination)
        osc.start(t0)
        osc.stop(t0 + 0.11)
    } catch (e) {
        /* audio unavailable — visual effect still runs */
    }
}

function MouseEffects(props) {
    const {
        color = "#171717",
        duration = 0.3,
        strokeWidth = 2,
        effectSize = 50,
        rotation = 0,
        sound = true,
    } = props

    const containerRef = useRef(null)
    const [snipers, setSnipers] = useState([])

    useEffect(() => {
        const handleClick = (e) => {
            const x = e.clientX
            const y = e.clientY
            const id = `${e.timeStamp}-${Math.round(x)}-${Math.round(y)}`
            setSnipers((prev) => [...prev, { id, x, y }])
            if (sound) playClickTick()
        }
        document.addEventListener("click", handleClick)
        return () => document.removeEventListener("click", handleClick)
    }, [sound])

    const svgStyle = (x, y) => ({
        position: "fixed",
        left: x - effectSize / 2,
        top: y - effectSize / 2,
        width: effectSize,
        height: effectSize,
        pointerEvents: "none",
        overflow: "visible",
        transform: `rotate(${rotation}deg)`,
        transformOrigin: "center",
    })

    return React.createElement(
        "div",
        { ref: containerRef, style: { position: "fixed", inset: 0, width: 0, height: 0, overflow: "visible", zIndex: 2147483000, pointerEvents: "none" } },
        snipers.map((sniper) =>
            React.createElement(
                "div",
                { key: sniper.id },
                React.createElement(
                    "svg",
                    {
                        style: svgStyle(sniper.x, sniper.y),
                        ref: (el) => {
                            if (!el || !window.gsap) return
                            const gsap = window.gsap
                            const lines = el.querySelectorAll("line")
                            lines.forEach((line, index) => {
                                const angle = [0, 90, 180, 270][index] * (Math.PI / 180)
                                const centerX = effectSize / 2
                                const centerY = effectSize / 2
                                const lineLength = effectSize * 0.2
                                const startX = centerX + 5 * Math.cos(angle)
                                const startY = centerY - 5 * Math.sin(angle)
                                const endX = centerX + (5 + lineLength) * Math.cos(angle)
                                const endY = centerY - (5 + lineLength) * Math.sin(angle)
                                gsap.set(line, { attr: { x1: startX, y1: startY, x2: endX, y2: endY }, strokeWidth })
                                gsap.timeline()
                                    .to(line, {
                                        attr: { x1: endX, y1: endY, x2: endX, y2: endY },
                                        translateX: (5 + lineLength) * Math.cos(angle),
                                        translateY: -(5 + lineLength) * Math.sin(angle),
                                        duration,
                                        ease: "power2.out",
                                    })
                                    .to(line, { strokeWidth: 0, duration: duration * 0.4, ease: "linear" }, duration * 0.6)
                            })
                        },
                    },
                    [0, 90, 180, 270].map((_, index) =>
                        React.createElement("line", {
                            key: index,
                            x1: effectSize / 2,
                            y1: effectSize / 2,
                            x2: effectSize / 2,
                            y2: effectSize / 2,
                            stroke: color,
                            strokeWidth: strokeWidth,
                            strokeLinecap: "square",
                        })
                    )
                ),
                [Math.PI / 3, (2 * Math.PI) / 3, (4 * Math.PI) / 3, (5 * Math.PI) / 3, Math.PI / 6, (5 * Math.PI) / 6, (7 * Math.PI) / 6, (11 * Math.PI) / 6].map(
                    (angle, index) =>
                        React.createElement("div", {
                            key: index,
                            style: {
                                position: "fixed",
                                left: sniper.x - strokeWidth / 2,
                                top: sniper.y - strokeWidth / 2,
                                width: strokeWidth,
                                height: strokeWidth,
                                backgroundColor: color,
                                pointerEvents: "none",
                                transformOrigin: "center",
                            },
                            ref: (el) => {
                                if (!el || el.dataset.animated || !window.gsap) return
                                el.dataset.animated = "true"
                                const gsap = window.gsap
                                gsap.set(el, { x: 0, y: 0, width: strokeWidth, height: strokeWidth })
                                gsap.timeline()
                                    .to(el, {
                                        x: Math.cos(angle) * (effectSize * 0.4),
                                        y: Math.sin(angle) * (effectSize * 0.4),
                                        duration,
                                        ease: "power2.out",
                                        onComplete: () => setSnipers((prev) => prev.filter((s) => s.id !== sniper.id)),
                                    })
                                    .to(el, { width: 0, height: 0, duration: duration * 0.4, ease: "linear" }, duration * 0.6)
                            },
                        })
                )
            )
        )
    )
}

module.exports = { MouseEffects }
