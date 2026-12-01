# Portfolio redesign review

From the repository root, run `python -m http.server 4178 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:4178/). The homepage is `index.html`. There is no build step. The site uses relative asset URLs, local fonts, and static HTML for every project.

| View | Introduction | Selected work |
| --- | --- | --- |
| Desktop, 1440 × 960 | [Desktop screenshot](desktop.png) | [Project previews](desktop-work.png) |
| Phone, 390 × 844 | [Phone screenshot](phone.png) | [Project previews](phone-work.png) |

## Source and design

The audit started with `master` at `bc2c148`, the homepage, its linked pages, the template CSS and JavaScript, and the files in `assets/img`. The original site switched between hidden sections, opened projects in lightboxes, and rotated the job title. The redesign gives technical writing a permanent place in the headline and makes every sample accessible through an ordinary link.

The desktop and mobile reference review covered the introduction, native scrolling through the product demonstration, and the PIMA case-study preview. The portfolio adapts the progression from a prominent statement to tangible work. A hand-operated document preview and small pointer movements give visitors time to read at their own pace. [Bonanza Studios](https://www.bonanza-studios.com/)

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

Ran the homepage and all 13 linked project pages in Chromium-based Microsoft Edge at 1440, 768, 390, and 320 CSS pixels. Checked additional homepage widths through 1920 pixels. The checks covered internal navigation, document headers and downloads, original-image responses, contact URI targets, social and project URLs, visible keyboard focus, the skip link, sample paging, touch taps, pointer movement, native disclosures, reduced motion, and core navigation with JavaScript disabled.

The automated WCAG A/AA checks found no violations on the homepage, the user guide page, or the case study page. The checked pages produced no missing-asset responses or browser console errors. On a fresh desktop load the browser requested about 398 KB, including fonts and nearby lazy-loaded project images. PDFs load on demand.
