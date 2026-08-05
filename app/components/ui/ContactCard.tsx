import emailjs from "@emailjs/browser";
import { useCallback, useRef, useState } from "react";
import { Button } from "./Button";
import { FormInput } from "./FormInput";
import { FormTextarea } from "./FormTextarea";

export function ContactCard() {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = useCallback(
    (event: React.SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!form.current) return;

      setSending(true);

      emailjs
        .sendForm("service_2f3eq1n", "template_g6hvhbm", form.current, {
          publicKey: "R7Mzzv6L-5tlrxzp4",
        })
        .then(() => {
          console.log('SUCCESS!');
        })
        .catch((error) => {
          console.log("FAILED...", error.text);
        })
        .finally(() => {
          setSending(false);
        });
    },
    [form],
  );

  return (
    <div className="p-7 max-w-xl w-full rounded-4xl bg-surface-container-highest border border-white/30 backdrop-blur-md">
      <form
        ref={form}
        onSubmit={handleSubmit}
        className="w-full flex gap-6 flex-col"
      >
        <div className="flex gap-3">
          <FormInput
            formLabel="Name"
            placeholder="John Doe"
            name="user_name"
            required
          />
          <FormInput
            formLabel="Email"
            placeholder="john@example.com"
            name="user_email"
            required
          />
        </div>
        <FormInput
          formLabel="Subject"
          placeholder="New Project Inquiry"
          name="subject"
          required
        />
        <FormTextarea
          formLabel="Message"
          placeholder="Tell me about your vision"
          name="message"
          required
        />
        <Button type="submit">
          {sending ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
