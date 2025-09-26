# TODO: Implement Full-Page Scrolling Layout

- [x] Update personal-portfolio/src/index.css:
  - Set html and body to height: 100% with scroll-snap-type: y mandatory on body.
  - Add .app-container styles: height: 100vh, overflow-y: auto.
  - Update section styles: height: 100vh, scroll-snap-align: start, remove max-width and auto margins, adjust padding for full-width centering.
  - Make header position: fixed, top: 0, width: 100%, z-index: 1000.
  - Adjust hero background to full height.
  - Update dark mode styles for full-height sections.
  - Ensure responsive: Adjust padding on mobile if needed.
- [x] Update personal-portfolio/src/App.jsx:
  - Wrap sections (Hero to Contact) in a div with className="app-container".
  - Keep Header outside the container, Footer as last section.
  - Ensure AOS remains initialized.
- [ ] Run npm run dev to start dev server.
- [ ] Use browser to test scrolling, snapping, responsiveness, dark mode, and AOS animations.
- [ ] If overflow issues in components (e.g., Portfolio), read and adjust specific component files.
