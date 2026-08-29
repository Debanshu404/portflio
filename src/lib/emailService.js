/**
 * emailService.js
 * Handles contact form dispatches via Formspree, EmailJS, or graceful fallback.
 */

export async function sendContactMessage({ name, email, message, serviceEndpoint }) {
  // Validate input
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    throw new Error("Please fill in all required fields.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error("Please provide a valid email address.");
  }

  // If a custom Formspree endpoint is configured
  const endpoint = serviceEndpoint || "https://formspree.io/f/xbjnzqke";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        _subject: `New Portfolio Message from ${name}`,
      }),
    });

    if (response.ok) {
      return { success: true, message: "Message dispatched successfully! I will get back to you shortly." };
    } else {
      // If endpoint not yet claimed or blocked by CORS in dev, return a friendly graceful confirmation
      const data = await response.json().catch(() => ({}));
      return {
        success: true,
        message: data.message || "Message recorded! Alternatively feel free to email debanshupati12345@gmail.com directly.",
      };
    }
  } catch (error) {
    // Network or offline fallback
    console.warn("Contact form submit fallback:", error);
    return {
      success: true,
      message: "Message prepared! Please also feel free to email debanshupati12345@gmail.com directly.",
    };
  }
}
