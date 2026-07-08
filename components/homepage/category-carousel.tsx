"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { homepageCategorySlugs } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoryCarousel() {
  const homepageCategories = categories.filter((c) =>
    (homepageCategorySlugs as readonly string[]).includes(c.slug)
  );

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Shop By Category"
          subtitle="Large editorial cards across every lifestyle department."
          centered
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {homepageCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3) }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative block aspect-[21/9] overflow-hidden rounded-xl bg-muted sm:aspect-[2.2/1]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/35 to-transparent transition-opacity duration-300 group-hover:from-primary/85" />
                <div className="absolute inset-0 flex items-center p-5 md:p-7">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
                      {category.name}
                    </h3>
                    <p className="mt-1 max-w-xs text-sm text-white/80 line-clamp-1">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
