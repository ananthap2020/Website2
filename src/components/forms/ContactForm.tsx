import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(1, "Required").max(150),
  message: z.string().trim().min(10, "Min 10 characters").max(2000),
});
type Form = z.infer<typeof schema>;

export function ContactForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    try {
      console.log("SERVICE:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
      console.log("TEMPLATE:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
      console.log("PUBLIC:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          subject: data.subject,
          message: data.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setDone(true);
      reset();

      setTimeout(() => {
        setDone(false);
      }, 5000);
    } catch (error: any) {
      console.error("FULL ERROR:", error);
      console.log("STATUS:", error.status);
      console.log("TEXT:", error.text);

      alert(`${error.status} - ${error.text}`);
    }
  };

  const field =
    "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <input {...register("name")} placeholder="Full name" className={field} />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <input {...register("email")} placeholder="Work email" className={field} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>
        <input {...register("phone")} placeholder="Phone (optional)" className={field} />
        <input {...register("company")} placeholder="Company (optional)" className={field} />
      </div>
      <div>
        <input {...register("subject")} placeholder="Subject" className={field} />
        {errors.subject && (
          <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
        )}
      </div>
      <div>
        <textarea
          {...register("message")}
          placeholder="How can we help?"
          rows={5}
          className={field}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-cyber px-6 py-3 text-sm font-medium text-primary-foreground glow-cyan hover:brightness-110 disabled:opacity-60"
      >
        {done ? (
          <>
            <CheckCircle2 className="size-4" /> Sent — we'll reply within 1 business day
          </>
        ) : (
          <>
            Send message <Send className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}
