import React from 'react';
import { blogPosts } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export default function BlogSection({ onSelectPost }) {
  return (
    <section className="py-24 bg-white relative border-t border-palette-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with See All button matching reference */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Engineering Notes
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-palette-navy tracking-tight">
              From my <br className="hidden sm:inline" />
              <span className="text-palette-teal">blog post</span>
            </h2>
          </div>

          <a
            href="https://github.com/thanukavishal"
            target="_blank"
            rel="noreferrer"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-md transition-all"
          >
            <span>See All</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-palette-teal" />
          </a>
        </div>

        {/* 3 Blog Cards matching reference layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-palette-canvas rounded-3xl p-5 border border-palette-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Media Image Thumbnail */}
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-md">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-mono font-bold text-palette-navy shadow-sm">
                    {post.category}
                  </div>
                </div>

                {/* Author and Date */}
                <div className="text-[11px] font-mono text-palette-text-muted flex items-center gap-2">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-extrabold text-palette-navy group-hover:text-palette-teal transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Snippet */}
                <p className="text-xs text-palette-text-body leading-relaxed line-clamp-2">
                  {post.snippet}
                </p>
              </div>

              {/* Bottom Arrow Button matching reference */}
              <div className="pt-4 border-t border-palette-border/80 flex items-center justify-between mt-4">
                <span className="text-xs font-semibold text-palette-teal">
                  {post.readTime}
                </span>

                <a
                  href="https://github.com/thanukavishal"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-palette-navy text-white flex items-center justify-center group-hover:bg-palette-teal transition-colors shadow-sm"
                  aria-label={`Read ${post.title}`}
                >
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
