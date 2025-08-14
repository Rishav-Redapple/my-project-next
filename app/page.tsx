"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { auth } from "@/lib/server";
import { slog } from "@/lib/utils";
import Image from "next/image";
import { useEffect } from "react";
import useSWR from "swr";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const { data, isLoading, error } = useSWR("categoryWiseGame", () =>
    auth.categorywiseGame().then((res) => res.data)
  );

  if (error) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="p-5 flex gap-4 flex-wrap">
        <Card skeleton count={10} />
      </div>
    );
  }

  return (
    <div className="p-5  space-y-5">
      <Card data={data} />
    </div>
  );
}

const Card = (props: { skeleton?: boolean; count?: number; data?: any[] }) => {
  if (props.skeleton) {
    return new Array(props.count ?? 10)
      .fill(null)
      .map((_, i) => <Skeleton key={i} className="w-3xs aspect-[5/3]" />);
  }
  return (
    props.data &&
    props.data.map((item, i) => (
      <div key={i}>
        <h1 className="text-xl capitalize mb-4">{item.category_name}</h1>

        <Carousel
          className="w-full max-w-[calc(100%-2rem)]"
          opts={{ align: "start", startIndex: 0 }}
        >
          <CarouselContent>
            {item.games.map((game, i) => (
              <CarouselItem key={i} className="basis-3xs">
                <div className=" aspect-[5/3] rounded-md overflow-clip">
                  <Image
                    src={game.cover_picture}
                    width={300}
                    height={250}
                    alt={game.title}
                    className="size-full"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    ))
  );
};
