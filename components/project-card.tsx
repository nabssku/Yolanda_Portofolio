'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type ProjectProps = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  demoLink?: string | null;
};

export default function ProjectCard({
  title,
  description,
  tags,
  imageUrl,
  demoLink,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['0 1', '1.33 1'],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="group"
    >
      <div className="bg-gradient-to-br from-card to-card/50 border border-border/40 rounded-2xl overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500 group-hover:-translate-y-1">
        {/* Project Image Container */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            quality={95}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Action Overlay (Desktop) */}
          {demoLink && (
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <Button className="rounded-full shadow-lg" asChild>
                <a href={demoLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            </div>
          )}
        </div>

        {/* Project Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            <div className="flex gap-2">
              {tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-3 py-1 text-[0.7rem] uppercase">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          
          <p className="text-muted-foreground leading-relaxed mb-6 flex-1 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
            {description}
          </p>

          <div className="flex items-center gap-4 mt-auto">
            {demoLink && (
              <Button variant="outline" size="sm" className="w-full md:w-auto border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors" asChild>
                <a href={demoLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {!demoLink && (
              <p className="text-xs text-muted-foreground italic">Detail project ini segera hadir</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
