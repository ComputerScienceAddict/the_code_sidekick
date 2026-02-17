'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { courses, getMinPrice } from '@/lib/courses';

export default function TopicCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courses.map((offering) => (
        <Link
          key={offering.id}
          href={`/courses/${offering.slug}`}
          className="group block rounded-xl border border-[#e5e5e7] bg-white overflow-hidden hover:border-[#d2d2d7] hover:shadow-md transition-all text-left"
        >
          <div className={`aspect-[4/3] w-full flex items-center justify-center overflow-hidden ${offering.image ? 'bg-[#1d1d1f]' : `bg-gradient-to-br ${offering.color}`}`}>
            {offering.image ? (
              <Image
                src={offering.image}
                alt={offering.title}
                width={268}
                height={201}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl font-semibold text-[#1d1d1f]/30 group-hover:text-[#1d1d1f]/50 transition-colors">
                {offering.title.split(' ')[0].slice(0, 2)}
              </span>
            )}
          </div>
          <div className="p-4">
            <h6 className="font-semibold text-[#1d1d1f] text-[15px] leading-tight mb-1">
              {offering.title}
            </h6>
            <p className="text-[13px] text-[#6e6e73] mb-0.5">{offering.ages}</p>
            <p className="text-[13px] text-[#6e6e73] mb-3">{offering.level}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[12px] text-[#6e6e73]">From</span>
              <span className="text-xl font-bold text-[#1d1d1f]">${getMinPrice(offering)}</span>
              <span className="text-[12px] text-[#6e6e73]">· choose lesson pack</span>
            </div>
          </div>
          <div className="px-4 py-2 border-t border-[#e5e5e7] flex items-center justify-between">
            <span className="text-[12px] text-[#6e6e73]">{offering.format}</span>
            <span className="text-[12px] font-medium text-[#171717]">View course →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
