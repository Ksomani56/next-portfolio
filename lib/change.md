# Additional About Page Adjustments

These adjustments refine the **name layout and portrait reveal behavior** in the About hero section.

---

# 8. Name Layout Adjustment

The name **Krishna Somani** must appear on a **single line**.

### Requirements

• Reduce the font size if necessary so the full name fits on one line
• Maintain the same font family used for the hero heading
• Maintain white color styling
• Preserve the hover interaction (same effect as "Make it beautiful")

Correct layout:

Krishna Somani

Incorrect layout:

Krishna
Somani

---

# 9. Portrait Initial Visibility

The portrait image should **NOT be visible in the first frame** when the page loads.

When the About section first appears:

• The right side of the hero should remain empty
• No part of the portrait should be visible yet

This ensures the text remains the focus when the section first loads.

---

# 10. Scroll-Based Portrait Reveal

The portrait should **gradually appear as the user scrolls down**.

### Reveal Behavior

The portrait enters the screen **from the bottom-right area** of the layout.

Initial state:

opacity: 0
translateY: large positive offset (image positioned below viewport)

As the user scrolls:

• The image slowly moves upward
• Opacity increases gradually
• Only a portion of the image becomes visible mid-scroll

At mid-scroll (as shown in the reference screenshot):

• Only the **upper torso section of the image should be visible**

At full scroll:

• The portrait becomes fully visible in its designated area.

---

# 11. Scroll Animation Style

The animation must be **scroll-linked**, not time-based.

Meaning:

The portrait movement should depend on **how much the user scrolls**, not on a fixed animation duration.

Recommended implementation approach:

• Scroll progress tracking
• Transform translateY linked to scroll position
• Opacity tied to scroll progress

This ensures the portrait reveals smoothly and naturally as the user moves down the page.

---

# 12. Final Interaction Goal

The final behavior should feel like:

• The text introduces the person
• As the user continues reading, the **person visually appears beside the text**

This creates a narrative interaction where the portrait emerges as the user engages with the content.
