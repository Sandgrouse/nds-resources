# Nigerian Design System (NDS) — Component Reference

> Auto-generated from `@nigerian-design-system/component-spec` (38 components). Run `pnpm skills:build` to regenerate.

## `accordion`

A list of headers that each open and close a panel of related content.

- **HTML template:** `accordion.html`

### Props & Attributes

- `title` (`string`, required): Says what is inside, as a question or a short phrase.
- `open` (`boolean`, optional, default: `false`): Whether the panel starts open.
- `content` (`string`, required): Keep it short and link out for long content.
- `headingLevel` (`number`, optional, default: `3`): Heading level from 2 to 6. Follow the page outline.

**Variants / examples:** `closed`, `open`

## `alert`

Shows a message about the page or form people are on.

- **HTML template:** `alert.html`

### Props & Attributes

- `status` (`enum`, required, default: `"info"`) — allowed: `info`, `success`, `warning`, `error`: What the message means. Sets strip, background and border colours.
- `layout` (`enum`, optional, default: `"default"`) — allowed: `default`, `compact`: Compact has 8px padding for one-line messages.
- `title` (`string`, optional): Optional summary; with a list, say how many problems.
- `message` (`string`, optional): One or two sentences. Say what to do next.
- `reference` (`string`, optional): Optional reference number shown large.
- `role` (`enum`, required) *(ARIA)* — allowed: `status`, `alert`: alert for error and warning; status for info and success

### Accessibility Notes

- `role`: alert for error and warning; status for info and success

**Variants / examples:** `info`, `success`, `warning`, `error`, `error-problems`

## `badge`

A compact label for status, category, or count. Dismissible badges remove a filter.

- **HTML template:** `badge.html`

### Props & Attributes

- `label` (`string`, required): One or two words, sentence case.
- `type` (`enum`, optional, default: `"standard"`) — allowed: `standard`, `dismissible`, `numeric`: Dismissible adds a remove button.
- `variant` (`enum`, optional, default: `"neutral"`) — allowed: `neutral`, `info`, `success`, `warning`, `error`: Same variant for the same status everywhere.
- `icon` (`boolean`, optional, default: `false`): Leading icon on standard badges only, not numeric.
- `removeLabel` (`string`, optional): Dismissible only. Accessible name for remove, e.g. Remove Lagos filter.
- `countLabel` (`string`, optional): Numeric only. Visually hidden text for what the number counts.

**Variants / examples:** `standard-success`, `dismissible-neutral`, `numeric-info`, `numeric-error`, `standard-warning-icon`

## `banner`

A full-width bar at the top of the page for site-wide announcements or to mark an official government site.

- **HTML template:** `banner.html`

### Props & Attributes

- `message` (`string`, required): Required. What and when. 90 characters at most on mobile.
- `type` (`string`, optional, default: `"site-wide"`): site-wide for announcements; official to mark a government site.
- `linkText` (`string`, optional): Optional. Names a destination link. Pass linkHref with it.
- `linkHref` (`string`, optional): Where the site-wide link goes.
- `knowText` (`string`, optional): Official banner only. Link label. Defaults to “How you know”.
- `knowHref` (`string`, optional): Official banner only. Where the “How you know” link goes.
- `showContact` (`boolean`, optional, default: `false`): Official banner only. Adds phone and email on desktop.

**Variants / examples:** `site-wide-with-link`, `site-wide-no-link`, `site-wide-short`, `official`, `official-contact`

## `breadcrumb`

Shows where a page sits in the site, so people can go back up a level.

- **HTML template:** `breadcrumb.html`

### Props & Attributes

- `items` (`array`, required): One link per level (text + href), from Home to the parent page, in order.
- `current` (`string`, required): The page you are on. Shown last, as text, not a link.
- `collapse` (`enum`, optional, default: `"auto"`) — allowed: `auto`, `never`: auto collapses to Home › … › Current when the trail has more than 4 steps or would wrap.
- `mobile` (`enum`, optional, default: `"parent"`) — allowed: `trail`, `parent`: parent shows one ‹ Parent link on small screens; trail keeps the full trail.

**Variants / examples:** `default`, `collapsed`, `mobile-parent`

## `button`

Button for actions; anchor variant for navigation.

- **HTML template:** `button.html`

### Props & Attributes

- `variant` (`enum`, required, default: `"primary"`) — allowed: `primary`, `secondary`, `tertiary`, `outline`, `special`: Visual style
- `size` (`enum`, required, default: `"md"`) — allowed: `sm`, `md`: Padding and font size
- `label` (`string`, required): Visible button text
- `fullWidth` (`boolean`, optional, default: `false`): Adds nds-button--full-width when true
- `disabled` (`boolean`, optional, default: `false`): Native disabled or aria-disabled on links
- `href` (`string`, optional): Link variant only
- `ariaLabel` (`string`, optional) *(ARIA)*: Required for icon-only buttons; must not be set when a visible label is shown

### Accessibility Notes

- `ariaLabel`: Required for icon-only buttons; must not be set when a visible label is shown

**Variants / examples:** `action`, `action-icon`, `icon-only`, `link`, `link-icon`, `link-disabled`, `submit`, `disabled`

## `card`

Presents one self-contained item, such as a news story, a service or a report, with a short summary.

- **HTML template:** `card.html`

### Props & Attributes

- `href` (`string`, optional): Clickable cards. The whole card goes here. Leave it out for static cards.
- `title` (`string`, optional): Says what the item is. Required on clickable cards, where it is the link text. Can be left out for image-led static cards.
- `body` (`string`, required): One or two sentences.
- `caption` (`string`, optional): One line, such as the date.
- `image` (`object`, optional) *(ARIA)*: src, alt and ratio. ratio is 1:1, 3:4, 4:3, 4:5, 5:4, 9:16 or 16:9 and defaults to 4:3. alt is empty when the image is decorative.
- `direction` (`enum`, optional, default: `"vertical"`) — allowed: `vertical`, `horizontal`: horizontal puts the image at the side, for featured items in wide columns.
- `size` (`enum`, optional, default: `"small"`) — allowed: `small`, `large`: large has more padding and a larger title and body.
- `padding` (`enum`, optional, default: `"padded"`) — allowed: `padded`, `full-bleed`: full-bleed has no fill, border or side padding, so cards line up in a grid.
- `actions` (`array`, optional): Static cards only: one link, or one or two buttons. Never a link and buttons together.

### Accessibility Notes

- `image`: src, alt and ratio. ratio is 1:1, 3:4, 4:3, 4:5, 5:4, 9:16 or 16:9 and defaults to 4:3. alt is empty when the image is decorative.

**Variants / examples:** `clickable`, `static`, `full-bleed`

## `checkbox`

Lets people pick one or more answers from a list, or confirm something in a single box.

- **HTML template:** `checkbox.html`

### Props & Attributes

- `label` (`string`, required): The option, in a few words. The whole label is clickable.
- `name` (`string`, optional): Form name. Options in one group share a name.
- `value` (`string`, optional): Value sent when the box is ticked.
- `checked` (`boolean`, optional, default: `false`): Whether the box is ticked.
- `disabled` (`boolean`, optional, default: `false`): Avoid where you can; explain why an option is unavailable instead.

**Variants / examples:** `default`, `checked`, `disabled`, `error`, `group`

## `combo-box`

Text field with a filterable list for long catalogues such as LGAs, countries or ministries.

- **HTML template:** `combo-box.html`

### Props & Attributes

- `state` (`enum`, optional, default: `"default"`) — allowed: `default`, `filled`, `focus`, `open`, `disabled`: Open shows the list. It scrolls after 6 options, with a visible scrollbar.
- `error` (`boolean`, optional, default: `false`): Shows the error message and a red border.
- `options` (`array`, required): The full list. Only these values are accepted. Each item is { value, label }.

**Variants / examples:** `default`, `open`, `open-no-results`, `error`

## `contact-block`

The organisation’s email, phone, address and opening hours in one accessible block for a contact page or footer.

- **HTML template:** `contact-block.html`

### Props & Attributes

- `heading` (`string`, optional, default: `"Contact us"`): Optional section heading. Use the right heading level for the page.
- `type` (`string`, optional, default: `"full"`): full shows row labels and Lg links; compact hides labels visually and uses Md links.

**Variants / examples:** `full`, `compact`, `multi-phone`

## `cookie-banner`

Asks people to accept or reject non-essential cookies before anything is stored.

- **HTML template:** `cookie-banner.html`

### Props & Attributes

- `title` (`string`, optional): Optional. One line. Defaults to “We use cookies to improve this website”.
- `messageLead` (`string`, optional): Body text before the Privacy Policy link.
- `privacyHref` (`string`, required): Required. Where the Privacy Policy link goes.
- `privacyLinkText` (`string`, optional): Link label. Defaults to “Privacy Policy”.
- `messageTail` (`string`, optional): Text after the link, usually a full stop.
- `acceptLabel` (`string`, optional): Accept button label. Defaults to “Accept”.
- `rejectLabel` (`string`, optional): Reject button label. Defaults to “Reject”.
- `placement` (`enum`, optional, default: `"bottom-right"`) — allowed: `bottom-right`, `bottom-left`: Page corner. Default bottom-right (fixed). Use class nds-cookie--bottom-left for bottom-left. Docs demos centre the banner for viewing only.

**Variants / examples:** `default`

## `data-table`

Rows and columns of data that people read and compare, like published figures, fees or office details.

- **HTML template:** `data-table.html`

### Props & Attributes

- `caption` (`string`, required): Required. Says what the table shows, and when. It names the table.
- `variant` (`string`, optional, default: `"default"`) — allowed: `default`, `sortable`: Sortable column headers are buttons. Below the tablet breakpoint the table scrolls sideways automatically.
- `sortBy` (`string`, optional): Sortable only. Start sorted on a useful column.
- `download` (`string`, optional): Link to the full data. Offer it for tables over about 50 rows.

**Variants / examples:** `default`, `sortable`

## `date-input`

Lets people enter a date by typing day, month and year, or with a text box and optional calendar.

- **HTML template:** `date-input.html`

### Props & Attributes

- `legend` (`string`, required): The question, shown as the fieldset legend or label
- `type` (`enum`, optional, default: `"typed"`) — allowed: `typed`, `picker`: Typed boxes, or a text box with a calendar
- `hint` (`string`, required): An example date in the format you expect
- `required` (`boolean`, optional, default: `false`): Shows the required marker
- `disabled` (`boolean`, optional, default: `false`): Cannot be used

**Variants / examples:** `typed-default`, `typed-active`, `typed-error`, `typed-disabled`, `picker-default`, `picker-active`, `picker-error`, `picker-disabled`, `calendar-days`, `calendar-months`, `calendar-years`

## `error-summary`

Lists every error on the page after a submit fails, with a link to each field.

- **HTML template:** `error-summary.html`

### Props & Attributes

- `title` (`string`, optional, default: `"There is a problem"`): Optional. Defaults to “There is a problem”. Keep it.
- `errors` (`array`, required): One link per error, going to its field, in the same order as the fields. Each item has text and href.

**Variants / examples:** `default`, `single`

## `faq`

A section of common questions and short answers, optionally grouped by topic tabs.

- **HTML template:** `faq.html`

### Props & Attributes

- `title` (`string`, optional, default: `"Frequently asked questions"`): The section heading.
- `body` (`string`, optional): A short intro under the heading.
- `showTabs` (`boolean`, optional, default: `true`): Topic tabs. Turn off for a short list on one topic.
- `items` (`array`, required): Each question becomes an accordion item. Items may include a topic when tabs are on.

**Variants / examples:** `with-tabs`, `without-tabs`

## `file-upload`

Lets people attach a file from their device. Supports one file or several with remove actions.

- **HTML template:** `file-upload.html`

### Props & Attributes

- `label` (`string`, required): Required. Says what to upload.
- `inputId` (`string`, required): Stable id linking label and control
- `name` (`string`, required): Form name attribute
- `accept` (`string`, optional, default: `".pdf,.jpg,.jpeg,.png"`): File types people can choose. Say them in the hint too.
- `hint` (`string`, optional): Types and size limit shown below the upload area
- `multiple` (`boolean`, optional, default: `false`): Shows a list of files. Set the limit with maxFiles in your service.
- `required` (`boolean`, optional, default: `false`): Shows the required marker on the label
- `disabled` (`boolean`, optional, default: `false`): Cannot be used

**Variants / examples:** `default`, `selected`, `error`, `disabled`, `reject-extra`

## `footer`

The last thing on every page. It says who runs the site and gives people a reliable place to find contact details, policies and the main sections.

- **HTML template:** `footer.html`

### Props & Attributes

- `layout` (`enum`, optional, default: `"columns"`) — allowed: `columns`, `split`, `compact`, `two-tone`: Optional. Defaults to "columns". Only one layout per site.
- `organisation` (`object`, required): name, logo and href for the identity lockup. Optional prefix for ministries. Optional parent link for agencies (Split).
- `groups` (`array`, optional): Optional on Compact. Up to 4 groups of up to 6 links, each with a heading.
- `contact` (`object`, optional): Optional. General enquiries email, phone and address — not a person.
- `social` (`array`, optional): Optional. Official accounts only: name and href.
- `legal` (`array`, required): Required. Privacy policy, Cookie settings, Accessibility statement, Terms of use, Freedom of information. Cookie settings is a button.
- `copyright` (`string`, required): Required. One line such as "© 2026 Organisation name". No "All rights reserved".
- `size` (`enum`, optional) — allowed: `lg`, `xl`, `2xl`, `3xl`: Optional. Constrains the inner container width: "lg" (1024px), "xl" (1280px), "2xl" (1536px) or "3xl" (1792px). Omit for full width.

**Variants / examples:** `columns`, `split`, `compact`, `two-tone`

## `header`

Site masthead with organisation lockup, optional search, primary navigation, optional ReportGov control, and the Naija Green brand rule.

- **HTML template:** `header.html`

### Props & Attributes

- `device` (`enum`, optional, default: `"desktop"`) — allowed: `desktop`, `mobile`: Desktop shows inline navigation. Mobile uses a menu trigger and full-width rows.
- `organisation` (`object`, required): Required. Composed lockup markup (see Lockup) linking to the site home page.
- `search` (`boolean`, optional, default: `true`): Optional. Desktop: search field in the identity row. Mobile: 44px search button in the nav row.
- `showReportGov` (`boolean`, optional, default: `true`): Optional. When true, shows the red ReportGov special button at the end of the nav row.
- `navigation` (`array`, required): Required. Top-level sections. Each item has a label, href and optional subMenu.
- `subMenu` (`enum`, optional) — allowed: `list`, `rich`: Per navigation item. List is a simple link list. Rich adds a short heading above the links.
- `mobileMenu` (`enum`, optional, default: `"drill-down"`) — allowed: `drill-down`, `dropdown`: Mobile only. Drill-down pushes a full-screen panel per section. Dropdown opens sections in place.
- `state` (`enum`, optional, default: `"default"`) — allowed: `default`, `loading`: Loading shows skeleton placeholders and aria-busy on the banner.

**Variants / examples:** `desktop-with-search`, `desktop-without-search`, `mobile`, `loading`

## `input-group`

Related text fields under one question in a fieldset, such as First, Middle and Last name.

- **HTML template:** `input-group.html`

### Props & Attributes

- `legend` (`string`, required): The question. No asterisk: each field marks itself.
- `direction` (`enum`, optional, default: `"stacked"`) — allowed: `stacked`, `row`: Stacked on every screen size for names.
- `error` (`boolean`, optional, default: `false`): Shows the error on the field that needs fixing.
- `fields` (`array`, required): The parts, each with its own label. Each item is { name, label, autocomplete }.

**Variants / examples:** `stacked`, `row`, `error`

## `key-figures`

A row of numbers with short labels that shows results at a glance.

- **HTML template:** `key-figures.html`

### Props & Attributes

- `align` (`enum`, optional, default: `"center"`) — allowed: `center`, `left`: Center by default. Left for cards or left-aligned sections.
- `divider` (`boolean`, optional, default: `true`): Lines between the figures. Off inside cards.
- `source` (`string`, optional): Where the figures come from, and the date.
- `countUp` (`boolean`, optional, default: `true`): Off shows the final values at once. Always off with reduced motion.

**Variants / examples:** `default`, `mobile-four`

## `language-switcher`

Lets people move to another language version of the site. The trigger shows the current language; the menu lists every locale the site offers.

- **HTML template:** `language-switcher.html`

### Props & Attributes

- `current` (`string`, required): BCP 47 language code for the page in view (for example en). The trigger shows its display name.
- `languages` (`array`, required): Each entry has name, lang, and href. English first, then the rest in alphabetical order of their own names.
- `navLabel` (`string`, optional, default: `"Language"`): Accessible name on the nav landmark.
- `menuHeader` (`string`, optional): Optional visible header above the list. The menu has no header by default.

**Variants / examples:** `default`, `open`

## `link`

Text link for navigation within or between pages.

- **HTML template:** `link.html`

### Props & Attributes

- `size` (`enum`, required, default: `"md"`) — allowed: `sm`, `md`, `lg`: Text size: 12/16, 14/20 or 16/20
- `label` (`string`, required): Visible link text
- `href` (`string`, required): Destination URL or path

**Variants / examples:** `default`

## `lockup`

The coat of arms, or the organisation’s own logo, with the organisation’s name. It sits at the left of the header’s organisation bar, and at the top of the footer, and links to the home page.

- **HTML template:** `lockup.html`

### Props & Attributes

- `type` (`enum`, required) — allowed: `ministry`, `agency`, `logo-with-name`, `seal-name`, `government-service`: Required. Comes from the WordPress setup answers, not picked per page.
- `name` (`string`, required): Required. The full official name, without “Federal Ministry of” for ministries.
- `logo` (`object`, optional): Logo with name, Seal + name and Government service only. The organisation’s official file (src and alt).
- `size` (`enum`, optional, default: `"desktop"`) — allowed: `desktop`, `mobile`: Set by the screen width. Mobile is 249px wide and the name wraps.
- `href` (`string`, optional, default: `"/"`): Optional. Defaults to "/", the site’s home page.

**Variants / examples:** `ministry`, `agency`, `logo-with-name`, `seal-name`, `government-service`

## `map-embed`

A map frame and a directions link. The written address stays on the page. The provider draws the map.

- **HTML template:** `map-embed.html`

### Props & Attributes

- `variant` (`string`, optional, default: `"interactive"`) — allowed: `interactive`, `static`, `loading`, `unavailable`: Interactive embeds the provider’s map. Static shows an image that links to the directions. Loading and unavailable are set by the page.
- `title` (`string`, required): Required. Names the place for the map frame, like “Map showing the Ministry, Abuja”.
- `location` (`string`, required): Required. The address or coordinates. One marker only, centred on it.
- `directionsHref` (`string`, required): Required. The “Get directions in Google Maps” link.
- `mapSrc` (`string`, optional): Provider map URL for the interactive iframe.
- `imageSrc` (`string`, optional): Map image for the static variant. The whole image links to the directions.

**Variants / examples:** `interactive`, `static`, `loading`, `unavailable`

## `meet-the-leadership`

Introduce leaders: a short preview on the home page or the full searchable list in About.

- **HTML template:** `meet-the-leadership.html`

### Props & Attributes

- `title` (`string`, required): Section heading (h2), e.g. Meet the leadership or a committee name.
- `view` (`enum`, optional, default: `"preview"`) — allowed: `preview`, `all`: preview shows up to four people and a view-all link; all lists everyone with search.
- `lead` (`string`, optional): Optional intro sentence, about 80 characters.
- `people` (`array`, required): Leaders in protocol order. Each item has name, role, photo, and href. Do not sort alphabetically.

**Variants / examples:** `preview`, `view-all`, `searching`, `no-results`

## `modal`

A panel over a dimmed page for one focused task: a decision people must make, or a notice they must see.

- **HTML template:** `modal.html`

### Props & Attributes

- `type` (`enum`, required, default: `"dialog"`) — allowed: `dialog`, `alert`: Dialog asks for a decision and has footer buttons. Alert gives a notice.
- `title` (`string`, optional): Names the modal. Shown in the header.
- `showTitle` (`boolean`, optional, default: `true`): Off when the content speaks for itself. Then give the modal an aria-label.
- `showCancel` (`boolean`, optional, default: `true`): Dialog only. Shows Cancel next to the main action.
- `confirmLabel` (`string`, optional, default: `"Agree"`): The main action, for example Submit. Never OK.
- `cancelLabel` (`string`, optional, default: `"Disagree"`): Dialog only. The secondary action.
- `ariaLabel` (`string`, optional) *(ARIA)*: Names the modal when showTitle is false.

### Accessibility Notes

- `ariaLabel`: Names the modal when showTitle is false.

**Variants / examples:** `dialog-default`, `dialog-mobile`, `alert-default`, `alert-no-title`

## `pagination`

Lets people move through a long list that is split into pages, such as search results, news or publications.

- **HTML template:** `pagination.html`

### Props & Attributes

- `currentPage` (`number`, required): The page shown, from 1 to totalPages. Filled and marked aria-current="page".
- `totalPages` (`number`, required): 1 or more. Hide pagination when there is only one page.
- `type` (`enum`, optional, default: `"numbered"`) — allowed: `numbered`, `prev-next`, `table`: numbered shows page numbers; prev-next shows “Page 7 of 20” between the links; table adds a count and rows per page under a data table.
- `hrefTemplate` (`string`, required, default: `"?page={n}"`): Keeps the page in the URL, so links and the back button work. {n} is the page number.
- `rowsPerPage` (`enum`, optional, default: `"10"`) — allowed: `10`, `25`, `50`, `100`: Table only. Changing it goes back to page 1 and keeps the sort.
- `totalItems` (`number`, optional): Table only. Rows in the whole list, for the count (“61–70 of 200”). totalPages is worked out from it and rowsPerPage.

**Variants / examples:** `numbered`, `numbered-first`, `prev-next`, `table`

## `person-card`

A linked card for one person: photo, optional group badge, name and role. Used inside Meet the leadership and similar lists.

- **HTML template:** `person-card.html`

### Props & Attributes

- `name` (`string`, required): Full name with title, up to two lines. Becomes the link accessible name.
- `role` (`string`, required): Job title in plain words, up to three lines.
- `href` (`string`, required): URL of the person profile.
- `photoSrc` (`string`, optional): Square head-and-shoulders image (1:1). Use alt="" when the name is visible beside or below the photo.
- `badgeLabel` (`string`, optional): Optional nds-badge label for agency, board or group.

**Variants / examples:** `default`, `no-badge`

## `radio`

Lets people choose exactly one answer from a short list of options.

- **HTML template:** `radio.html`

### Props & Attributes

- `label` (`string`, required): The option, in a few words. The whole label is clickable.
- `name` (`string`, optional): Form name. Radios in one group share a name.
- `value` (`string`, optional): Value sent when this option is chosen.
- `checked` (`boolean`, optional, default: `false`): Whether this option is chosen. Only one in a group.
- `disabled` (`boolean`, optional, default: `false`): Avoid where you can; explain why an option is unavailable instead.

**Variants / examples:** `default`, `checked`, `disabled`, `error`, `group`

## `search-field`

Site or list search with a submit button. Sits in the header or at the top of a results page.

- **HTML template:** `search-field.html`

### Props & Attributes

- `state` (`enum`, optional, default: `"default"`) — allowed: `default`, `active`, `disabled`: Active is focus, from the browser. There’s no error state: an empty search shows a message, not an error.
- `showLabel` (`boolean`, optional, default: `false`): Off in the header, where the label is visually hidden. On for a search results page.
- `placeholder` (`string`, optional, default: `"Search website"`): Says what it searches, like “Search services”. Search is the only field that uses a placeholder.

**Variants / examples:** `default`, `active`, `disabled`, `with-label`

## `select`

Single-choice dropdown for lists such as state, LGA, or service category.

- **HTML template:** `select.html`

### Props & Attributes

- `label` (`string`, required): Visible field label; associated with the select via for/id
- `labelId` (`string`, required): Stable id on the label for aria-labelledby when needed
- `selectId` (`string`, required): Stable id linking label and control
- `name` (`string`, required): Form name attribute
- `optionsHtml` (`string`, required): HTML for option elements inside the select
- `hint` (`string`, optional, default: `""`): Supporting hint below the field
- `optionalText` (`string`, optional, default: `""`): Optional marker beside the label, e.g. (optional)
- `errorMessage` (`string`, optional, default: `""`): Error text when validation fails

**Variants / examples:** `default`, `optional`, `with-value`, `with-hint`, `error`, `disabled`

## `stepper`

Shows how many steps a task has, where someone is, and what is left.

- **HTML template:** `stepper.html`

### Props & Attributes

- `layout` (`enum`, required) — allowed: `inline`, `stacked`, `vertical`, `compact`: How the steps are laid out. Use compact for progress on mobile.
- `label` (`string`, required): Names the list for screen readers, like “Progress” or “How it works”.
- `currentStep` (`number`, optional): The step people are on. Earlier steps show as done. Leave empty for an explainer.
- `steps` (`array`, required): Three to five steps. Each has a label and, for stacked and vertical, an optional description.

**Variants / examples:** `inline-progress`, `inline-explainer`, `stacked-explainer`, `vertical-progress`, `vertical-explainer`, `compact`, `inline-error`

## `tabs`

Splits related content on one page into panels that people switch between, without leaving the page.

- **HTML template:** `tabs.html`

### Props & Attributes

- `tabs` (`array`, required): 2 to 5 tabs, in order, each with a label and content. Each panel starts with a heading that repeats its label.
- `selected` (`number`, optional, default: `0`): The open tab, from 0 to (tabs − 1). Defaults to 0, the first tab.
- `label` (`string`, required) *(ARIA)*: The aria-label for the tab list. Says what the tabs are about.
- `activation` (`enum`, optional, default: `"automatic"`) — allowed: `automatic`, `manual`: automatic opens a tab as the arrow keys reach it; manual moves focus only, and Enter or Space opens it. Use manual if panels are slow to load.

### Accessibility Notes

- `label`: The aria-label for the tab list. Says what the tabs are about.

**Variants / examples:** `default`, `more`, `stacked`

## `text-input`

Single-line text field with label, optional hint, phone prefix, search affordance, and error message.

- **HTML template:** `text-input.html`

### Props & Attributes

- `fieldType` (`enum`, optional, default: `"text"`) — allowed: `text`, `phone`, `search`: Text for most answers. Phone shows a fixed +234 prefix. Search has no visible label.
- `label` (`string`, required): Visible field label; associated with the input via for/id
- `inputId` (`string`, required): Stable id linking label and control
- `name` (`string`, required): Form name attribute
- `value` (`string`, optional, default: `""`): Current value
- `placeholder` (`string`, optional, default: `""`): Placeholder text when empty
- `hint` (`string`, optional, default: `""`): Supporting hint below the control
- `errorMessage` (`string`, optional, default: `""`): When set, field is in error state with aria-invalid
- `disabled` (`boolean`, optional, default: `false`): Native disabled state
- `required` (`boolean`, optional, default: `false`): Required field; shows asterisk in label row
- `optional` (`boolean`, optional, default: `false`): Optional field; shows (optional) in label row
- `autocomplete` (`string`, optional, default: `""`): Autocomplete token when needed
- `type` (`enum`, optional, default: `"text"`) — allowed: `text`, `email`, `tel`, `password`, `number`, `search`, `url`: Native input type (text fields only; phone and search use dedicated examples)

**Variants / examples:** `default`, `required`, `optional`, `with-hint`, `with-placeholder`, `with-value`, `phone`, `search`, `error`, `disabled`

## `textarea`

Multi-line text field for messages, complaints, and descriptions with optional character limit.

- **HTML template:** `textarea.html`

### Props & Attributes

- `label` (`string`, required): Visible field label; associated with the textarea via for/id
- `textareaId` (`string`, required): Stable id linking label and control
- `name` (`string`, required): Form name attribute
- `value` (`string`, optional, default: `""`): Current value
- `hint` (`string`, optional, default: `""`): Supporting hint or character countdown below the control
- `errorMessage` (`string`, optional, default: `""`): When set, field is in error state with aria-invalid
- `rows` (`number`, optional, default: `5`): Starting height in lines (default 5, 136px)
- `maxLength` (`number`, optional, default: `0`): Optional character limit
- `disabled` (`boolean`, optional, default: `false`): Native disabled state
- `required` (`boolean`, optional, default: `false`): Required field; shows asterisk in label row
- `optional` (`boolean`, optional, default: `false`): Optional field; shows (optional) in label row

**Variants / examples:** `default`, `optional`, `with-hint`, `character-count`, `error`, `disabled`

## `toast`

A short, temporary message that confirms an action or reports a change.

- **HTML template:** `toast.html`

### Props & Attributes

- `state` (`enum`, required, default: `"info"`) — allowed: `info`, `success`, `warning`, `error`: What the message means. Sets the icon and its colour. Error uses a status/error disc and icon/exclamation (not the Fill error icon).
- `title` (`string`, optional): Optional. A few words. Leave it out for a one-line message.
- `message` (`string`, required): One or two sentences. For problems, say what to do next.
- `role` (`enum`, required) *(ARIA)* — allowed: `status`, `alert`: alert for error and warning; status for info and success

### Accessibility Notes

- `role`: alert for error and warning; status for info and success

**Variants / examples:** `success`, `success-message-only`, `info`, `warning`, `error`

## `toggle`

Changes a setting immediately, like turning on email updates in account settings.

- **HTML template:** `toggle.html`

### Props & Attributes

- `label` (`string`, required): The setting’s name. It is the switch’s accessible name.
- `on` (`boolean`, optional, default: `false`): Whether the setting is on.
- `disabled` (`boolean`, optional, default: `false`): Avoid where you can: explain why an option isn’t available instead.
- `hint` (`string`, optional): Optional text describing what happens when the setting is on.

**Variants / examples:** `default`, `on`, `disabled`

## `video-embed`

A 16:9 video with a title and optional one-line description. The browser player supplies controls and captions.

- **HTML template:** `video-embed.html`

### Props & Attributes

- `title` (`string`, required): Names the video and is the player’s accessible title.
- `description` (`string`, optional): Optional. One line on what the video shows.
- `device` (`string`, optional, default: `"desktop"`) — allowed: `desktop`, `mobile`: Desktop or mobile width behaviour.
- `posterUrl` (`string`, optional): Poster image shown before play. Only the poster loads with the page.
- `videoSrc` (`string`, optional): MP4 source URL. Load when people press play when hosted off-page.
- `captionsSrc` (`string`, optional): WebVTT captions file for speech.
- `transcriptHref` (`string`, optional): Link to a transcript when the video has speech.

**Variants / examples:** `desktop-with-description`, `desktop-no-description`, `mobile-with-description`, `mobile-no-description`
