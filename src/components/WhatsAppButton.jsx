import { motion } from "framer-motion";

export function WhatsAppButton() {
  const MotionA = motion.a;
  return (
    <MotionA
      whileHover={{ y: -2 }}
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noreferrer"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-20 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-premium"
    >
      WA
    </MotionA>
  );
}
