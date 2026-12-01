# Portfolio redesign review

From the repository root, run `python -m http.server 4178 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:4178/). The homepage is `index.html`. There is no build step. The site uses relative asset URLs, local fonts, and static HTML for every project.

| View | Introduction | Selected work |
| --- | --- | --- |
| Desktop, 1440 × 960 | [Desktop screenshot](desktop.png) | [Project previews](desktop-work.png) |
| Phone, 390 × 844 | [Phone screenshot](phone.png) | [Project previews](phone-work.png) |

[Watch the pen-nib entrance, interactive displays, and project drawer](interactions.webp). This short recording comes from the running desktop site.

## Source and design

The audit started with `master` at `bc2c148`, the homepage, its linked pages, the template CSS and JavaScript, and the files in `assets/img`. The original site switched between hidden sections, opened projects in lightboxes, and rotated the job title. The redesign gives technical writing a permanent place in the headline and makes every sample accessible through an ordinary link.

The opening scene places a brass pen nib engraved with Sagar’s initials inside a dotted passage. Pointer movement shifts the viewpoint, and native scrolling moves the camera through the illuminated frames. The three instrument keys lead to examples from the HR guide, image-captioning whitepaper, and DWIT News case study. Their display changes from initials to diagrams on hover or keyboard focus. A larger display draws each example as the visitor scrolls. The compact dock opens a project browser with previews from the original documents. These interactions adapt the tunnel, display hardware, and expandable navigation in Sagar’s selected references. [Bonanza Studios](https://www.bonanza-studios.com/)

The reading room contains four projects and eleven selectable excerpts. The About section includes an interactive halftone made from Sagar’s original photograph. Reduced motion uses a stationary entrance and full-height document flow. The JavaScript-free layout includes an entrance poster, native project links, and the original downloads.

| Source material | Portfolio treatment |
| --- | --- |
| Whitepaper, HR user guide, DWIT News case study, and co-authored brand guide | Four featured projects with descriptions, real previews, and links to the original PDFs. The case study labels the 21.5 MB file before opening it. |
| Image Caption Generator using CNN and RNN | Project archive entry with both authors credited, the original report, and the university project record. |
| DWIT College, Deerwalk Learning Center, DriveLink, Resource Manager UI, Radhey Movie, Auto Services web and mobile, Logispark | Eight archive entries with the supplied project images and original links where available. |
| Downloadable portfolio | The original 15-page PDF remains available from Selected work, including its portfolio design process and contact page. |
| Bio, work, education, skills, services, and contact | About uses Sagar’s presentation photograph. Expandable sections group five roles, three education entries, writing and design tools, and services. The footer contains email, phone, and the four original social destinations. |
| Other source assets | The original artwork, PSD, and documents remain in the repository. The old template examples and stock portraits are excluded from the portfolio. The unlinked `sagar.pdf` is a professional magazine excerpt. `ams.jpg` shows an attendance interface with no accompanying project description or credit. The source mentions tutorial video production but contains no video files or playback links. |

## Source items for Sagar

- **Seneca employment dates.** The original Technical Writer listing reads “Nov 2024 - Apr 2024.” The role and responsibilities appear without a date range pending correction.
- **DWIT College.** The original detail page repeated the Auto Services description, tools, image, and URL. Its replacement uses the college image linked from the original homepage. A project role, date, and live URL would allow a fuller description.
- **Domain and contact.** The configured domain `shresthasagar.com` failed DNS resolution during review. Its existing CNAME is preserved. Several links inside the original downloadable portfolio use this domain. The website uses the email address listed on the original homepage. The downloadable PDF lists a different address, `run2sagar@gmail.com`. The original PHP form had a placeholder recipient and a missing library, so the redesign uses a direct email link.
- **Social destinations.** The X profile identified Sagar. Instagram and Facebook returned platform pages without independent confirmation of the profile identity. LinkedIn rejected the automated request with HTTP 999. All four source URLs are preserved.
- **Additional materials.** An original tutorial video or public sample URL, and attribution and project context for the attendance interface, would make those samples eligible for inclusion.

## Verification

Ran the homepage and all 13 project pages in Microsoft Edge at 1440, 768, 390, and 320 CSS pixels. Also checked homepage layouts between 320 and 1920 pixels and the reading room at 200% text size. The checks covered native wheel scrolling, chapter jumps, shared chapter URLs, pointer and touch portrait reveals, keyboard navigation, excerpt switching, PDFs, original images, contact links, and archive previews. Navigation, project links, and profile disclosures also worked with JavaScript disabled.

The four samples expose eleven selectable excerpts. All loaded successfully. Automated WCAG A/AA checks covered the desktop and phone readers, the user guide page, and the case study page. Those checks reported no violations. The tested pages produced no horizontal overflow, missing-asset responses, or browser console errors. Full PDFs load on demand. The latest checks also exercised the camera, all three practice anchors, keyboard and touch selection in the project drawer, Escape-to-close, project-to-project navigation, and the static entrance fallback.
