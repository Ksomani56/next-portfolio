# CHANGES.md

Projects Section Redesign — Scroll Story Layout

The current projects section should be redesigned into a **scroll-based storytelling experience**.

Each project should feel like a **chapter in a narrative**, where the user discovers the projects progressively while scrolling.

The current card-style layout should be removed.

---

# 1. Section Structure

Each project becomes a **story chapter**.

Chapter structure:

Chapter number
Project title
Category
Large preview image
Description
Technology tags
Case study link

Projects should appear sequentially while scrolling.

---

# 2. Project Chapters

## Chapter 01

Project title
Obsidian

Category
Financial Analysis System

Description
A system designed to analyze historical stock market data, identify trends, and extract insights from price movement patterns.

Tags
Next.js
TypeScript
Data Analysis
Visualization

Call to action
View Case Study →

Preview image
Use the Obsidian dashboard preview.

---

## Chapter 02

Project title
Spendify

Category
Personal Finance Platform

Description
A full-stack personal finance platform designed to help users track expenses and visualize spending behavior using real-time data.

Tags
Next.js
Firebase
Finance
Data Visualization

Call to action
View Case Study →

Preview image
Use the Spendify dashboard preview.

---

## Chapter 03

Project title
Motion System

Category
Interactive Motion Design

Description
A motion design system developed for the portfolio to create cinematic interactions, scroll animations, and cursor-driven effects that enhance user engagement.

Tags
Framer Motion
Next.js
Interaction Design
UI Animation

Call to action
View Case Study →

Preview image
Use visuals from the motion system implementation or animation previews.

---

# 3. Chapter Layout

Each chapter should occupy a **large vertical section of the viewport**.

Layout order:

Chapter number
Project title
Category label
Large project image
Project description
Technology tags
Case study link

Spacing should feel cinematic and immersive.

---

# 4. Scroll Reveal Animation

Elements appear gradually as the user scrolls.

Recommended animation:

opacity: 0 → 1
translateY: 40px → 0

Animation order:

1. Chapter number
2. Project title
3. Category label
4. Preview image
5. Description
6. Tags
7. CTA button

Use subtle stagger delays between elements.

---

# 5. Large Background Chapter Numbers

Each chapter should include a large faint number.

Examples:

01
02
03

Styling:

very large font
very low opacity
positioned behind content

This creates visual hierarchy and reinforces the story structure.

---

# 6. Image Parallax

Project preview images should have subtle parallax motion.

Behavior:

Image scroll speed slightly slower than text.

This creates visual depth.

Movement must remain subtle.

---

# 7. Chapter Transitions

When transitioning between chapters:

• previous chapter fades slightly
• next chapter becomes dominant

Transitions should feel smooth and cinematic.

Avoid abrupt changes.

---

# 8. Hover Interaction

When hovering on a project preview image:

• image zooms slightly
• CTA becomes brighter
• title gains subtle emphasis

Recommended hover motion:

scale: 1 → 1.05

Animation duration:

~0.3 seconds

---

# 9. Design Goal

This redesign transforms the Projects section into a **narrative product showcase**.

The experience should feel:

• cinematic
• immersive
• interactive
• minimal

Projects should appear like **chapters in a story of systems built**, rather than static portfolio items.
