"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { featuredCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedCollections() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Featured Collections"
          subtitle="Three editorial edits spanning home, smart living, and everyday favorites."
          centered
        />
        <div className="relative mt-6 grid gap-6 md:grid-cols-3 md:gap-0">
          {featuredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className={index === 1 ? "md:z-10 md:-mx-3 md:scale-[1.03]" : "md:z-0"}
            >
              <Link
                href={collection.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-muted shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {collection.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-white/85 md:text-base">
                    {collection.subtitle}
                  </p>
                  <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-secondary transition-colors group-hover:text-accent">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
