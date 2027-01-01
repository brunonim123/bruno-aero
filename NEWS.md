## 01 JAN 2027 · V1.1.61
- Added the Pinterest domain-verification meta tag to the homepage document head so Pinterest can verify ownership of the BRUNO AERO website.
- Updated the visible release version and last-updated timestamp.

## 31 DEC 2026 · V1.1.49
- Removed the per-cell procedural noise from the HSA-700 surface reveal shader, which could create unwanted square-like patches across the aircraft mesh.
- Kept the original CAD geometry, component separation, materials and reveal animation; the surface now reveals continuously without random cell cut-outs.
- Updated the visible release version and last-updated timestamp.

## 31 DEC 2026 · V1.1.48
- Reverted the HSA-700 interactive control-surface addition after it caused a JavaScript initialisation failure.
- Restored the aircraft model, scene wiring, page markup and styles to the V1.1.45 state while preserving the earlier website and scrolling updates.
- Removed the associated control-panel code and geometry; this rollback prioritises restoring the previously working site experience.

## 31 DEC 2026 · V1.1.47
- Fixed a page-initialisation error in the HSA-700 control-panel setup: the slider selector now returns the full set of controls instead of a single element.
- Restored execution of the remaining site initialisation, including countdown, navigation interactions and the 3D-scene startup path.
- Kept the control-panel behaviour and aircraft concept geometry unchanged.

## 31 DEC 2026 · V1.1.46
- Added illustrative movable aileron, elevator, rudder and flap surfaces to the HSA-700 website model, with visible hinge lines and a restrained metallic finish.
- Added an interactive control panel with independent left/right aileron and elevator sliders, rudder and flap controls, live position readouts and a neutral reset.
- Connected the controls to the 3D model; clearly labelled the surfaces and movement as a visual concept demonstration, not validated flight-control geometry or an operational aircraft system.

## 31 DEC 2026 · V1.1.45
- Removed the aircraft airflow and wing-vortex ribbon visuals from the scene so the HSA-700 is shown without wind streaks.
- Increased the opening cloud-deck movement to create a stronger sense of forward speed, while keeping the aircraft motion subtle and natural.
- Added restrained aircraft bob and bank variation for a more lifelike opening flight impression.

## 31 DEC 2026 · V1.1.44
- Prevented late page-load, font-load and 3D initialisation callbacks from repeatedly forcing the page back to its URL hash.
- Initial deep links now settle only once, and normal visitor navigation takes priority immediately.
- Kept standard native browser scrolling and normal back/forward hash navigation.

## 31 DEC 2026 · V1.1.43
- Restored standard browser desktop mouse-wheel scrolling by removing the custom wheel interception, ultra-low travel multiplier and extended inertial glide.
- Kept native touch scrolling, reduced-motion support, chapter navigation and the existing page content unchanged.

## 31 DEC 2026 · V1.1.42
- Made desktop wheel easing exceptionally gradual, using 0.25% of the remaining distance per animation frame for a much longer, softer glide (four times slower easing than the initial V1.1.42 change).
- Kept the very low 0.005× wheel-travel multiplier; native touch scrolling and reduced-motion behaviour remain unchanged.

- Extended the desktop wheel-scroll glide substantially by reducing the easing step from 8% to 1% of the remaining distance per animation frame, creating a much longer, softer deceleration.
- Preserved the ultra-low 0.005× wheel-travel multiplier, native touch scrolling and reduced-motion behaviour.

## 31 DEC 2026 · V1.1.41
- Moved the HSA-700 EDF-style fan explanatory callout slightly higher on screen for improved placement.
- Reduced desktop wheel travel by another factor of ten, from 0.05× to 0.005× the browser-reported wheel delta.
- Made the easing much more gradual, using 8% of the remaining distance per animation frame for a longer, softer glide.
- Preserved native touch scrolling and reduced-motion behaviour.

## 31 DEC 2026 · V1.1.40
- Reduced desktop wheel travel by a further factor of ten, from 0.5× to 0.05× the browser-reported wheel delta.
- Added a very short, subtle ease-out (18% of remaining distance per frame) for a gentle finish without restoring the long inertial glide.
- Kept touch scrolling, reduced-motion behaviour and long-distance chapter cuts unchanged.

## 31 DEC 2026 · V1.1.39
- Removed the custom desktop inertial wheel-glide loop completely; wheel input now moves directly with no interpolation or momentum.
- Reduced desktop wheel travel to 0.5× the browser-reported wheel delta for slower, controlled scrolling.
- Removed smooth anchor scrolling from nearby chapter jumps; touch scrolling and reduced-motion behaviour remain native.

## 31 DEC 2026 · V1.1.38
- Reduced the desktop inertial wheel-glide interpolation factor from 0.035 to 0.0035, making the glide approximately ten times more gradual.
- Preserved the existing doubled wheel-travel distance, native touch scrolling and reduced-motion behaviour.

# BRUNO AERO — News

## 31 DEC 2026 · V1.1.37
- Doubled the desktop mouse-wheel travel distance per wheel input so each gesture covers more page distance.
- Made the inertial glide substantially slower, with a gentler approach to the destination to reduce the feeling of abrupt or fast movement.
- Retained native touch scrolling and reduced-motion behaviour; no page content or 3D model geometry changed.

## 31 DEC 2026 · V1.1.36
- Deepened the desktop inertial wheel glide so movement eases more gradually and carries a longer, softer finish instead of settling quickly.
- Slowed section entrance motion and increased stagger spacing for a calmer, more deliberate page rhythm.
- Extended the easing on interactive transitions while preserving native touch scrolling and reduced-motion preferences.

## 31 DEC 2026 · V1.1.35
- Added inertial desktop wheel scrolling and smooth anchor-link navigation for a slower, softer, continuous glide; touch scrolling and reduced-motion preferences retain native behaviour.
- Reduced the 3D scene’s scroll-follow speed so aircraft and scene transitions ease into position more gently.
- Increased mouse drag sensitivity and camera parallax while smoothing pointer follow-through for a more responsive, controlled interactive feel.
- Preserved reduced-motion support, mobile reading mode and the existing cinematic chapter structure.


## 30 DEC 2026 · V1.1.34
- Adjusted the HSA-700 camera-facing yaw during the “Built around big questions” projects scene so the nose points slightly more towards the viewer.
- Kept the change limited to the projects-scene viewing angle; other aircraft scenes, model geometry and animations remain unchanged.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.33
- Increased the FAQ-to-footer wordmark separation to 1,000px on desktop and mobile.
- Corrected the mobile footer override so it no longer limits the gap to 260px.
- Left FAQ content, contact links, intro and animations unchanged; updated visible release metadata.


## 30 DEC 2026 · V1.1.32
- Increased the vertical separation between the FAQ and the BRUNO AERO footer wordmark from 260px to 600px on desktop and mobile.
- Left the FAQ, contact content, intro and animations unchanged.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.31
- Restored a large vertical gap between the FAQ and the BRUNO AERO footer wordmark by moving the footer down 260px; removed the previous negative footer offset that caused overlap.
- Applied the same separation on mobile and left the FAQ, contact content, intro and animations unchanged.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.30
- Pulled the BRUNO AERO footer wordmark and legal links substantially closer to the FAQ by removing footer top padding and applying a 112px upward offset.
- Kept FAQ item spacing and the intro, text animations and contact content unchanged.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.29
- Moved the complete FAQ and footer block substantially closer to the contact content by reducing the oversized gap above the FAQ from 160–240px to 48–72px.
- Kept the FAQ question spacing, footer spacing, intro, animations and all other page content unchanged.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.28
- Reverted the latest excessive upward-spacing change to the previous V1.1.26 contact-section spacing.
- Repaired a malformed desktop social-section CSS rule that was breaking stylesheet parsing and could prevent intro and page text animations from running correctly.
- Restored the prior desktop contact top padding and mobile social/contact spacing while keeping the previous 32px gap after the social links.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.27
- Moved the complete contact, FAQ and footer block further upward by removing the remaining bottom padding after the social section and the extra top padding before contact.
- Reduced mobile contact top padding from 76px to 32px while preserving spacing within the contact actions, FAQ and footer.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.26
- Moved the entire closing contact and FAQ block substantially higher by removing the oversized blank space after the social links.
- Reduced the space after the social section to 32px on desktop and mobile, moving the enquiry text, email, community links, FAQ and footer upward together without compressing their internal layout.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.25
- Expanded the vertical spacing between FAQ questions so each item has more breathing room and is no longer tightly packed.
- Increased the height and padding of each FAQ question row, with a clear gap between items on desktop and mobile.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.24
- Increased the gap between the contact/community links and the FAQ to a much larger responsive 160–240px range.
- Cut the gap above the footer wordmark to 24–48px on desktop and mobile, moving the closing brand and legal links substantially higher after the FAQ.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.23
- Increased the breathing room between the contact/community links and the FAQ, while reducing the oversized footer gap so the closing wordmark and legal links sit higher.
- Added a live SVG leader line and explanatory EDF-style fan callout to the HSA-700 visual, anchored to the illustrated rear fan and clearly labelled as a visual concept.
- Changed section entrance animations to replay on re-entry and reverse on exit, with refreshed trigger measurements for more consistent scrolling.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.22
- Restored the HSA-700 as a fully solid aircraft at the very start of the launch scene, instead of showing its dotted point-cloud form.
- Kept the later launch transition and subsequent project-scene animation intact.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.21
- Restored the HSA-700 visual in the very beginning of the launch scene; it remains visible as the opening point-cloud form while its later solid/line reveal keeps the delayed timing.
- Kept the feature drone's shortened final appearance and faster exit unchanged.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.20
- Delayed the opening HSA-700/UAV appearance substantially and pushed its visual build later.
- Made the feature drone leave earlier, with a shorter, faster final fade-out.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.19
- Delayed the opening HSA-700/UAV reveal further and lengthened its visual build-in.
- Shortened the feature drone's final appearance and accelerated its disappearance.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.18
- Delayed the HSA-700 visual appearance in the opening scene and extended its fade-in.
- Shortened the feature drone's final on-screen window and made its exit fade faster.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.17
- Changed the footer BRUNO AERO wordmark animation so it replays on every re-entry and reverses when scrolling away, rather than running only once.
- Made its ScrollTrigger respond to refreshed layout measurements.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.16
- Delayed the HSA-700 visual reveal in the opening sequence and changed it to a gradual, swept-in animation.
- Shortened the feature drone's final appearance and added a smooth scale-down as it exits.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.15
- Extended the Socials section with substantially more scroll space below the links and community feedback, including on mobile.
- Kept the animated feature-drone visual present further into the Socials and Contact chapters.
- Increased mouse-driven camera parallax responsiveness and drag-to-rotate sensitivity, with faster pointer easing.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.14
- Moved the contact section substantially higher by reducing its top padding again.
- Increased the space below the FAQ block before the footer wordmark on desktop and mobile.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.13
- Moved the contact section content higher by reducing its top spacing.
- Increased the breathing room between the FAQ block and the footer; tuned the footer gap for mobile screens.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.12
- Moved the three remaining FAQ questions closer to the contact content by reducing the FAQ top spacing.
- Removed the dark grey contact-section gradient so the 3D drone scene is no longer tinted behind the footer.
- Updated the visible release version and last-updated timestamp.


## 30 DEC 2026 · V1.1.11
- Removed the two launch-date and guarantee FAQ entries to reduce crowding near the footer.
- Updated the visible release version and last-updated timestamp.

## 30 DEC 2026 · V1.1.10
- Moved the complete forward EDF assembly a further 0.6 scene units aft, changing its total positive-X translation from 1.8 to 2.4. The rotor, backing disc, outer lip and housing remain grouped; rear EDF remains unchanged.
- Browser/WebGL visual verification is still required.

## 30 DEC 2026 · V1.1.9
- Reduced the complete forward EDF assembly's aft translation from 3.6 to 1.8 scene units after the previous position was too far. Rotor, backing disc, outer lip and housing remain grouped; rear EDF remains unchanged.
- Browser/WebGL visual verification is still required.

## 30 DEC 2026 · V1.1.8
- Moved the complete forward EDF illustration 3.6 scene units in positive X (aft, away from the nose), reversing the previous 1.2-unit noseward shift and leaving the rotor, backing disc, outer lip and fan housing together as one assembly.
- Rear EDF assembly remains unchanged. Browser/WebGL visual verification is still required.
## 30 DEC 2026 · V1.1.7
- Reverted the V1.1.6 rotor-only offset and restored the forward rotor to its centred +0.018 position.
- Shifted the entire forward EDF visual assembly 1.2 scene units in negative X (towards the aircraft nose); rotor, backing disc and outer lip move together.
- Rear fan and both fan housings retain their previous placements. Browser/WebGL visual verification is still required.

## 30 DEC 2026 · V1.1.6
- Moved the forward EDF-style visual rotor strongly in the opposite local-X direction, from -0.18 to +0.55.
- Kept the rear rotor at +0.018 and left both duct housings unchanged.
- This is a visual placement adjustment only; browser/WebGL appearance still requires visual verification.

## 30 DEC 2026 · V1.1.5
- Restored the rear EDF rotor to its original local X position of +0.018.
- Moved the forward EDF rotor substantially in the opposite local-X direction from V1.1.4, to -0.18. This deliberately separates the two rotor adjustments instead of shifting the rear unit.


## 30 DEC 2026 · V1.1.4
- Rebuilt the desktop intro-to-launch hand-off as a genuine full-overlay crossfade: the intro layer itself fades away while the launch 3D stage, headline and header appear underneath. Removed the opaque transition panel that could obscure the launch scene.
- Matched intro removal timing to the completed transition so the overlay is not removed early.
- Corrected the forward EDF-style visual rotor position aft (positive X, away from the nose) and deeper inside its duct; the prior negative-X offset moved it towards the nose.


## 30 DEC 2026 · V1.1.3
- Extended the desktop intro-to-launch hand-off into a slow, coordinated crossfade; the departing intro, 3D stage and launch headline now blend over several seconds, with the intro retained until the transition finishes.
- Made the launch-page audience statement fade away progressively over a longer scroll interval instead of disappearing abruptly.
- Inset the forward EDF-style rotor slightly farther into its visual duct.
- Removed the opaque/grey gradient panels behind the HSA-700 and Drone Guard AI project-file sections so both sit transparently over the page.
- Added a clear on-screen instruction identifying the Drone Guard AI decision scene as interactive and explaining that selecting an option changes the small drone-group response.


## 30 DEC 2026 · V1.1.2
- Rotated the rear EDF-style visual assembly 180 degrees so it faces the opposite direction to the forward unit.
- Replaced the hard-edged shutter exit with a soft dark crossfade, gentle scene fade and blurred launch-stage/hero reveal; automatic and skipped exits still share the same transition.
- Increased contrast and text-shadow on the F11 prompt for clearer visibility.
- Shortened the desktop introduction from 15 to 12 seconds, including scene and progress timing.


## 30 DEC 2026 · V1.1.1
- Added a second matching EDF-style fan illustration in the forward section of the HSA-700 concept, keeping the existing rear unit; both share the same visual scale, orientation and animation.
- Refined the intro-to-launch hand-off with a longer coordinated shutter, scene departure, 3D-stage reveal and hero/header entrance.
- Made the timed finish and SKIP INTRO use the same guarded transition sequence.


## 30 DEC 2026 · V1.1.0
- Replaced the aircraft-schematic opening scene with a large, direct full-screen prompt: “PRESS F11 TO ENTER FULL SCREEN”.
- Reworked the introduction around black, white and very light sunset-sky-blue tones, with a soft horizon glow and restrained cinematic contrast.
- Kept the BRUNO AERO identity and engineering focus scenes, with animated reveals, orbital logo details, moving light, staggered panels and a pale-blue transition into the launch page.
- Kept the 15-second desktop sequence, skip control, mobile bypass and reduced-motion bypass. F11 remains a browser/keyboard action and is not triggered automatically.

## 30 DEC 2026 · V1.0.9
- Rebuilt the desktop introduction with a deep-black and electric-blue palette, cyan highlights, illuminated aerospace linework and a more cinematic visual hierarchy.
- Added animated technical grids, scanning light, airframe reveal, orbiting identity details, staggered capability panels and smooth scene crossfades.
- Replaced the hard mechanical exit with a blue-lit shutter transition into the launch screen.
- Made the website header fully transparent at all scroll positions, removing its grey scroll-state panel and backdrop blur.
- Preserved the 15-second three-chapter structure, skip control, F11 hint, mobile bypass and reduced-motion bypass.

## 30 DEC 2026 · V1.0.8
- Rebuilt the desktop introduction as three equal five-second chapters, for a total runtime of 15 seconds.
- Replaced the space/planet sequence and generic slogans with technical aerospace, defence-technology, aerial-systems and engineering language.
- Reworked the visuals around orthographic linework, engineering data labels, structured capability panels and the official BRUNO AERO mark.
- Removed gradients, glow, grain, blur, shadows, translucent overlays and opacity fades from the intro. Scenes now use solid launch-palette colour blocks and direct mechanical cuts.
- Added a hard-edged shutter transition into the launch screen and a transform-only headline movement.
- Preserved the skip control, F11 hint, desktop-only behaviour, mobile bypass and reduced-motion bypass.

## 30 DEC 2026 · V1.0.7
- Extended the desktop opening sequence from 6 to 10 seconds, giving each visual phase more room to breathe.
- Reworked the intro palette to match the launch screen: deep charcoal, restrained blue-grey, silver and the site's existing typography tokens.
- Refined the atmospheric layers, orbital graphics, logo presentation and Earth sequence for a cleaner, sharper finish with less blur and visual noise.
- Added a deliberate hand-off into the launch screen: the intro eases away while the launch headline and supporting content rise into view.
- Kept the skip control, desktop-only behaviour, mobile bypass and reduced-motion bypass.

## 30 DEC 2026 · V1.0.6
- Repositioned the galaxy headline, BRUNO AERO identity and Earth sequence around the vertical centre of the desktop screen.
- Added a restrained full-screen viewing hint: “For the best experience, press F11 to enter full screen.” with a compact keycap treatment.

## 30 DEC 2026 · V1.0.5
- Refined the desktop opening sequence from 10 seconds to 6 seconds, with tighter scene timing and a faster, cleaner exit.
- Re-centred the galaxy, BRUNO AERO emblem and wordmark, and Earth composition around the middle of the screen.
- Improved depth, atmospheric lighting, subtle surface shading and restrained motion while retaining the official logo, skip control, mobile bypass and reduced-motion support.

## 30 DEC 2026 · V1.0.4
- Added a 10-second desktop-only cinematic opening sequence: deep-space visuals, the official BRUNO AERO emblem and wordmark, then a stylised rotating Earth scene. Includes a skip control; mobile devices and reduced-motion settings bypass the intro.

## 30 DEC 2026 · V1.0.3
- Added a dedicated mobile reading layout with normal document scrolling and fully visible project content; desktop keeps the existing cinematic pinned layout.
- Disabled the heavy WebGL scene on mobile-class devices so navigation and content do not depend on mobile GPU support; retained the site's interactive decision controls and responsive navigation.

## 30 DEC 2026 · V1.0.2
- Enlarged the EDF-style fan assembly by 1.85× so the rotor, backing disc and rim occupy almost the full visible tail opening, with a small perimeter clearance.
- Kept the fan as a visual-only concept illustration; no functional propulsion specification was added.

## 30 DEC 2026 · V1.0.1
- Replaced the HSA-700 rear flame/exhaust visual with a full-face EDF-style fan illustration.
- Added a circular rotor, nine visual blades, a central hub and an outer lip sized to fill the existing duct opening.
- Added continuous rotor animation driven by the scene clock; reduced-motion mode leaves the animation still.
- Kept the aircraft CAD asset and surrounding model geometry unchanged.

This is a visual concept animation only. It does not represent a validated propulsion design or performance specification.

## 01 JAN 2027 · V1.1.51
- Added Bruno's supplied sunset photograph as the personal portfolio hero image, cropped to remove the screenshot's black letterbox bars and optimised for web delivery.
- Reworked the portfolio colour palette around the photograph: warm amber and sunset gold accents, muted sandstone text and deep charcoal-brown surfaces.
- Preserved the simple Projects, Certifications, About and Socials structure, with responsive image treatment and readable contrast overlays.
- Corrected the release metadata to V1.1.51 and updated the visible timestamp.


## 01 JAN 2027 · V1.1.52
- Adjusted the hero photograph, overlay and content stacking order so the image is explicitly rendered between the hero background and readable text overlay.
- Added the second TikTok profile, @bybrunom, alongside @brunoaero.co in the Socials section.
- Updated the visible release version and timestamp.


## 01 JAN 2027 · V1.1.53
- Reduced the dark colour overlay substantially so the supplied hero photograph remains clearly visible across desktop and mobile layouts.
- Removed the opaque hero background fallback from above the image, explicitly retained image visibility, and prioritised loading the hero photograph.
- Updated release metadata and visible last-updated timestamp.


## 01 JAN 2027 · V1.1.54
- Replaced the malformed hero image asset with the original supplied sunset portrait, cropped to remove black letterbox bars and optimised as WebP.
- Embedded the verified image directly in the portfolio hero so the page no longer depends on the broken image file path.
- Preserved the existing warm sunset theme, simple portfolio layout, readable text overlay and responsive hero treatment.
- Updated the visible release version and last-updated timestamp.


## 01 JAN 2027 · V1.1.60
- Restored the BRUNO AERO aerospace and advanced-technology website from the last complete pre-portfolio release (V1.1.49), preserving its original page structure, aircraft presentation, project sections, motion system, legal pages and supporting assets.
- Kept the personal portfolio in the separate brunonim123/portfolio repository so both websites have distinct identities and codebases.
- Updated the BRUNO AERO release version and visible last-updated timestamp.
