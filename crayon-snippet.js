// Crayon feature for camera2.html (saved for later, not loaded by any page).
// Paste each part into camera2.html at the place named above it.

// ===== PART 1 =====
// Where: inside cam.on("ready"), right after the paperColors line.

                        // one crayon: tap it to draw on photos, tap again to drag photos
                        const crayonColor = "#8E5BB5"
                        // wax grain texture: holes are where the paper shows through
                        function makeGrain(holes) {
                            const c = document.createElement("canvas")
                            c.width = c.height = 64
                            const g = c.getContext("2d")
                            g.fillStyle = crayonColor
                            for (let x = 0; x < 64; x += 2) for (let y = 0; y < 64; y++) {
                                if (Math.random() < holes) continue
                                g.globalAlpha = .75 + Math.random() * .25
                                g.fillRect(x, y, 2 + Math.round(Math.random()), 1)
                            }
                            return c
                        }
                        const grains = [[makeGrain(.7), 15], [makeGrain(.2), 9]] // rough wide edge, then solid core
                        let drawing = false
                        const pics = []
                        const crayon = new Rectangle(24, 90, crayonColor, "#333", 1, [12, 12, 3, 3]).pos(40, 20, LEFT, BOTTOM).tap(() => {
                            drawing = !drawing
                            crayon.mov(0, drawing ? -15 : 15) // lift the crayon while drawing
                            pics.forEach(p => drawing ? p.noDrag() : p.drag({all:true})) // can't draw and drag at once
                        })

// ===== PART 2 =====
// Where: inside the shutter tap(), right after the bitmap fade-in animate({...});

                            // crayon lines go in ink, which stays above photo and video
                            const ink = new Container().addTo(pic)
                            let strokes = []
                            pic.on("mousedown", e => {
                                if (!drawing) return
                                const p = pic.globalToLocal(e.stageX, e.stageY)
                                strokes = grains.map(([img, w]) => {
                                    const s = new Shape().addTo(ink)
                                    s.graphics.bs(img).ss(w, "round", "round").mt(p.x, p.y)
                                    return s
                                })
                            })
                            pic.on("pressmove", e => {
                                if (!drawing) return
                                const p = pic.globalToLocal(e.stageX, e.stageY)
                                strokes.forEach(s => s.graphics.lt(p.x, p.y))
                            })

// ===== PART 3 =====
// Where: in video.onloadeddata, right after clip.scaleX *= -1

                                    ink.top() // keep crayon lines above the video

// ===== PART 4 =====
// Where: in the slide-out animate call:()=>{...}
// Replace:   pic.setMask(null).drag({all:true})
// With:

                                        pic.setMask(null)
                                        pics.push(pic)
                                        if (!drawing) pic.drag({all:true}) // only drag when not drawing

// ===== PART 5 =====
// Where: right after polaroid.bot().ord(1)

                            crayon.top() // crayon stays above new photos
