# Changelog

## [2.5.0] - 2026-12-31

### 🚀 Features

- Take a primary color, and give a logo its height in Sidebar and Header (#8)
## [2.4.0] - 2026-12-30

### 🚀 Features

- Add CodeInput, with a box for each character of a code (#7)
## [2.3.0] - 2026-12-30

### 🚀 Features

- Center a page, and put a picture beside a title or a row (#6)
## [2.2.0] - 2026-12-29

### 🚀 Features

- Mark the current page in a Menu, and open it there
- Let a Sidebar be the whole frame of an app

### 🐛 Bug fixes

- Keep long words inside Chart, Section, SegmentedControl and DescriptionList
- Make what leaves quicker, and an Indicator grow from half its size
- Keep a button in a Table inside the highlight of its row
- Let a Box that grows give way in a Stack that does not wrap
## [2.1.2] - 2026-12-29

### 🐛 Bug fixes

- Keep FileUpload quiet when the picker closes without a choice
- Show a ColorPicker swatch in capitals as picked
## [2.1.1] - 2026-12-25

### 🐛 Bug fixes

- Keep the sidebar as a sheet until the page beside it has room
## [2.1.0] - 2026-12-25

### 🚀 Features

- Add collapsible groups to Sidebar and keywords to CommandPalette
## [2.0.0] - 2026-12-25

### 💥 Breaking changes

- [**breaking**] Define three surfaces, three shades and one padding for each
## [1.3.0] - 2026-12-24

### 🚀 Features

- Add Chart, CheckList and Cover
- Add three sizes, a shared hover fill and more space between things
## [1.2.2] - 2026-12-24

### 🐛 Bug fixes

- Centre the mark of Indicator on the edge of its element
## [1.2.1] - 2026-12-24

### 🐛 Bug fixes

- Fade out the last view of a Header that a router moves
## [1.2.0] - 2026-12-24

### 🚀 Features

- Follow the sections and morph between views in Header

### 🐛 Bug fixes

- Keep the page still when a link of the header gets the focus
## [1.1.2] - 2026-12-24

### 🐛 Bug fixes

- Stay on a slide of a Carousel that takes the focus
## [1.1.1] - 2026-12-24

### 🐛 Bug fixes

- Keep a Carousel in place when its Lightbox closes
- Leave a Carousel where the visitor moved it
## [1.1.0] - 2026-12-24

### 🚀 Features

- Ship the styles of each component on their own
- Let a Carousel loop
- Name the bar of a Header for view transitions
- Add a large size to Prose, and reset more native elements

### ⚡ Performance

- Load motion only for toasts, tags and uploads
## [1.0.0] - 2026-12-23

### 💥 Breaking changes

- [**breaking**] Rename the eds prefix to λ
- [**breaking**] Run one action at a time
- [**breaking**] Make one Button of ActionButton, SubmitButton, IconButton and RetryButton
- [**breaking**] Give Switch, Checkbox and Select an action, in place of ActionSwitch
- [**breaking**] Compose DataTable from parts of Table
- [**breaking**] Let Slider and DatePicker hold a range
- [**breaking**] Make Drawer a Dialog with a side
- [**breaking**] Add layout components, and merge Card, SidebarLayout and the navigation links
- [**breaking**] Retry with a plain Button prop, not a command

### 🚀 Features

- Add the design system and its documentation site
- Blur behind dialogs, morph held controls and support older browsers
- Fade between content, error and retry in ErrorBoundary
- Slide tab panels in from the side of their tab
- Move both tab panels in the direction of the change
- Refine the motion and even out the components
- Show a spinner in a tab whose panel is late
- Fade the side of a tab bar that has more
- Add Tile, for something on display
- Refine the look of Table
- Move one highlight between the rows of Table
- Show loading at once, and color errors, warnings and irreversible actions
- Add pickers, sliders, tags, inline edit, uploads, Drawer and DataTable
- Show a Popover on the hover of a Link
- Add Indicator, a mark with an optional count on the corner of an element
- Add Avatar, AvatarGroup, Item, Timeline, DescriptionList, Trend, Image and Kbd
- Add Alert, Progress, Stepper and Step
- Put the arrow of Trend after the text
- Color the status of Avatar
- Give Image a preview, formats, priority and fit
- Let Indicator hold an icon
- Add the props that a landing page needs
- Add Animate, AnimatedNumber, Carousel, CodeBlock, Marquee and Prose
- Let Reveal wait until it is scrolled into view
- Put the header at the bottom and slide its highlight
- Add a table of contents that follows the reader
- Add a lightbox that opens pictures from their place
- Let a grid item take several rows, and a grid have no gap
- Overlap the slides of a carousel and let it move on by itself
- Ship types that every resolution finds, a readme and a license

### 🐛 Bug fixes

- Center the thumb of the switch
- Make a held button feel pressed
- Leave the inner shadow out of a held button
- Keep the line below a table row straight after hover
- Keep the highlight of Table inside its row
- Quicken the highlight of Table
- Let React Compiler optimize DataTable, FileUpload and Slider
- Open and close the command palette faster
- Keep the gallery free while it loads on scroll
- Show the first components of the gallery with the page
- Fill the track of Slider from its edge
- Let Carousel go on after a press of the mouse
- Keep glass and long badges right in any theme and width
