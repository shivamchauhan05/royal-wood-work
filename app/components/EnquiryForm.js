"use client";

import { useState } from "react";
import { services } from "@/app/data/site";
import styles from "./site.module.css";

export default function EnquiryForm() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      service: data.get("service"),
      message: data.get("message"),
    };

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        throw new Error(
          result.error || "Something went wrong. Please try again."
        );
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  const sending = status === "sending";

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <label>
          <span>Your name</span>
          <input name="name" type="text" placeholder="Enter your name" required />
        </label>
        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" placeholder="Enter your number" required />
        </label>
      </div>

      <label>
        <span>What are you looking for?</span>
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </label>

      <label>
        <span>Tell us about your project</span>
        <textarea
          name="message"
          rows="5"
          placeholder="Room size, preferred wood, design ideas..."
          required
        />
      </label>

      <button
        type="submit"
        className={styles.buttonPrimary}
        disabled={sending}
      >
        {sending ? "Sending..." : "Send enquiry"}
      </button>

      {status === "sent" ? (
        <p className={styles.formNote} role="status">
          Thank you! Your enquiry has been sent. We will get back to you soon.
        </p>
      ) : null}

      {status === "error" ? (
        <p className={styles.formError} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
