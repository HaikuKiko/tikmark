# Tikmark

**Tikmark reads student writing, from typed text or photos of handwritten pages, and returns corrections and feedback in a layout teachers can copy straight onto the paper or share.**

**Try it live: [tikmark.app](https://tikmark.app)** (opens writing practice, where anyone can get feedback on a piece of writing).

![A student's handwritten writing, marked line by line with each correction shown in place](docs/media/marked-writing.png)

## What it does

A teacher uploads a class's handwritten writing as a scanned PDF or a set of phone photos, one page per student. Tikmark reads each page, works out the student's name, task and grammar focus from the printed worksheet, marks the writing, and files the result under that student. For each piece of writing the teacher gets:

- **Every mistake, in order, through the whole text** (up to 30), each with the correction, a one-line explanation, and a type: grammar, vocabulary, spelling, punctuation, word order or style.
- **The student's text with each mistake underlined**, so the corrections can be copied onto the paper.
- **A level estimate** (CEFR for General English, or IELTS bands for Task 2), with a score for each area (Content, Organisation, Grammar and Vocabulary for General English; the four IELTS criteria for Task 2) and a short explanation.
- **Strengths, a summary and advice on paragraphing**, written for the student.
- **A report to share**: plain text that pastes cleanly into Teams, Outlook, WhatsApp or email, or an A4 PDF that looks like the screen.

Students can also use it on their own: type or photograph a piece of writing and get a shorter, student-facing version of the same feedback.

## Who it's for

English teachers who mark a lot of handwritten writing, especially in language schools and IELTS classes, and who want consistent, detailed corrections without retyping every essay.

## Features

- **Batch pages.** One upload holds up to 40 pages (one student each), from a PDF scan or photos. Pages are read and marked two at a time. An essay that continues onto a second page is joined to the first.
- **Handwriting reading that admits doubt.** The app returns the text for the teacher to check, lists words it had to guess, and never "corrects" a guessed word. A copied-out title or question at the top of the page is left out of the essay.
- **Three kinds of writing:**
  - **General English**, levelled on the CEFR (A1 to C2), with the grammar focus of the week taken into account.
  - **IELTS Writing Task 2**, marked against the four IELTS criteria with band scores, against a set question or one the app works out from the essay.
  - **Cambridge B2 First** is set up in the database but not switched on yet (see Roadmap).
- **Copy-ready teacher output.** "Corrections to copy onto the paper" lists each mistake in the order it appears, so the teacher can work down the page.
- **Classes and students.** Teachers sign in, keep classes, and each marked page is saved under the student, ready for progress charts.
- **Calibration check.** A script compares the app's IELTS bands with a teacher's own marks on a set of essays and prints how closely they agree (`supabase/calibration/`).
- **Saved results and a fresh re-mark.** The same page uploaded again within 7 days returns the saved result at no cost. "Read and mark again" asks for a fresh reading and marking.
- **Privacy by default.** The writing is sent only to the AI model for marking. Usage records hold word counts and levels, never the writing. Sessions and names are deleted after 30 days by a nightly job.

## Screenshots

All students, essays and classes in these screenshots are invented.

| | |
|---|---|
| ![Uploading a class set of four handwritten pages](docs/media/class-set-upload.png) | ![The class set after marking: a score and level for each student](docs/media/class-set-overview.png) |
| **Upload a class set** from a PDF or photos. | **Every student marked**, with a score and a level. |
| ![The handwritten page next to the text the app read, with a guessed word highlighted](docs/media/handwriting-reading.png) | ![A student's score, level and the four areas](docs/media/feedback-general.png) |
| **Check the reading** against the paper; guessed words are highlighted. | **Score and level** for each of the four areas. |
| ![Corrections listed by line, ready to copy onto the paper](docs/media/corrections-to-copy.png) | ![IELTS Task 2 band scores for the four criteria with the essay marked](docs/media/ielts-bands.png) |
| **Corrections by line**, to copy onto the paper. | **IELTS Task 2** band scores and corrections. |
| ![Sharing the report as a PDF, print or plain text](docs/media/share-report.png) | ![A student getting feedback on their own phone](docs/media/phone-student.png) |
| **Share the report** as a PDF, print or plain text. | **Students can use it too**, on their phones. |

## How it works

```
Phone / browser (Expo, React Native Web)
   │  photos or PDF pages, typed text
   ▼
Supabase Edge Function "assess-writing" (Deno, TypeScript)
   │  1. read the page (vision)     2. mark it against a rubric
   ▼
Claude (Anthropic API), structured output checked with Zod
   │
   ▼
Supabase Postgres (row-level security) ── results, classes, students
```

The Anthropic API key lives only in the edge function's secrets. The app itself holds only the Supabase URL and publishable key, which are public by design; the database's row-level security rules decide who can read what.

## Stack

- **App:** Expo 58 (React Native 0.88, React 19), TypeScript, Expo Router. Runs on the web today, and can be built for Android and iOS.
- **Backend:** Supabase (Postgres with row-level security, Auth, Storage, Edge Functions on Deno).
- **AI:** Anthropic Claude through the official TypeScript SDK, with structured output validated by Zod schemas.
- **Reports:** HTML report rendered to A4 PDF in the browser (jsPDF, html2canvas).
- **Hosting:** Cloudflare Workers (static assets), rebuilt on every push to `main`.

## The code in this repository

This is a **showcase of the Tikmark app's own code**: its pages, the marking and IELTS logic, class sets, calibration, the edge functions that call Claude, and the database schema. It is meant to be read, not run.

Tikmark is built on a **private shared toolkit** that I also use in my other apps. It provides the interface components and theme, accounts and the Supabase connection, photo handling, the marked-text and feedback views, and the report and PDF export. That toolkit isn't published here, so files that import from it (for example `@/components/button` or `@/lib/report-html`) refer to code that isn't in this repository, and the project won't build on its own.

The sample essays in `docs/samples/` are invented texts with typical learner mistakes, used for the demo and screenshots.

Tests (scoring and calibration maths, needs [Deno](https://deno.com)):

```bash
deno test --config supabase/functions/assess-writing/deno.json supabase/
```

To see Tikmark working, visit https://tikmark.app or get in touch for a demo.

## In real use

Tikmark is in use at a top UK English language school, by **several teachers and more than 30 students**. Teachers photograph or scan a class's handwritten writing, upload it as one class set, and get each student's work read, marked and filed under their name. They copy the corrections onto the paper in class, share the reports with students, and keep a record of each student's levels across the term.

Why it exists: marking handwritten writing carefully takes a teacher many hours a week, and the feedback is hard to keep consistent between teachers who share a class. Tikmark does the first, slow pass: reading the handwriting, finding every mistake, and estimating a level against the same criteria every time. The teacher then checks it, adjusts it and hands it back. The teacher stays in charge of the marking, and the feedback comes back faster and more consistently.

**Built and live:** General English marking (CEFR levels and four areas), IELTS Writing Task 2 marking (band scores for the four criteria), class-set uploads from PDFs or photos, handwriting reading with flagged guesses, every mistake listed in order for copying onto paper, shareable text and PDF reports, teacher accounts and classes, and a calibration check against teachers' own marks.

**Next:**

- Progress charts for each student across class sets (the data is already saved).
- Cambridge B2 First marking on the Cambridge English Scale.
- Share all reports in a class set at once.
- Better handling of two students with the same name in one class.
- Checking the scoring against more teacher-marked essays.

## About

Tikmark is designed and built by **Gregory Ball**, an English language teacher and developer. It grew out of his own marking: he built it for the classes he teaches and the teachers he shares them with, so each feature answers a real need in the classroom. He is responsible for the whole product: the design, the interface, the database and access rules, and the AI marking instructions and how they are checked against teachers' marks.

It's one of a small set of classroom apps he has built on his own private toolkit, alongside a live speaking-practice app.

Questions, a demo, or interested in working together? Email [gjballvn@gmail.com](mailto:gjballvn@gmail.com).

## Licence

All rights reserved. The code is public to read as a portfolio piece, but it isn't open source: please ask before using any of it. See [LICENSE](LICENSE).
