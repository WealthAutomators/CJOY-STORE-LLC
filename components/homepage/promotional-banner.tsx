"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  const [line1, line2] = promotionalBanner.title.split("\n");

  return (
    <section className="relative overflow-hidden py-0">
      <div className="relative min-h-[380px] w-full md:min-h-[440px]">
        <Image
          src={promotionalBanner.image}
          alt={promotionalBanner.title.replace("\n", " ")}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0F4C81]/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/90 via-[#0F4C81]/60 to-transparent" />

        <Container className="relative flex min-h-[380px] items-center md:min-h-[440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl py-16"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl lg:leading-[1.12]">
              {line1}
              {line2 && (
                <>
                  <br />
                  {line2}
                </>
              )}
            </h2>
            <Button
              asChild
              size="lg"
              className="mt-10 bg-white text-primary hover:bg-secondary hover:text-white"
            >
              <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
            </Button>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
