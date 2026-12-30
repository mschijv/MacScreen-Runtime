# MacScreen

MacScreen is a macOS desktop widget platform built on a modified Übersicht runtime.

It provides a local desktop environment for configurable widgets, calendar and schedule views, project management, media information, and multi-display layout control.

## Product principles

- MacScreen is the only user-facing product identity.
- Widgets run locally on the Mac.
- The application does not direct users to the upstream project's website, documentation, widget gallery, downloads, or community.
- Existing widget behavior and approved widget packages are preserved unless a change is explicitly documented.
- Calendar Day and Calendar Week are separate widget options.

## Runtime and licensing

MacScreen contains modified software derived from Übersicht and is distributed under the GNU General Public License, version 3 or (at your option) any later version. The upstream copyright and license notices are retained where required. MacScreen is an independent project and is not affiliated with or endorsed by the upstream project.

See [LICENSE](LICENSE) for the applicable license. Changes specific to MacScreen are documented in the repository history and project documentation.

## Building

The application is an Xcode/macOS project. Build requirements and reproducible build instructions will be documented here after the baseline build has been verified on supported macOS and Xcode versions.

Do not treat a successful source checkout as a tested application build. No release binary is provided until the build and runtime have been tested.

## Privacy and local data

Widgets may request access to macOS services such as Calendar, Reminders, media, location, or other system capabilities. macOS displays permission prompts where applicable. Widget commands execute locally under the user's account.

## Project status

MacScreen is under active development. Runtime integration, branding, dependency licensing, widget packaging, multi-display behavior, and installer validation are being completed in stages.
