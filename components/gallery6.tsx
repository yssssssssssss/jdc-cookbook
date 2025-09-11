"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface GalleryItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  image: string;
  category: string;
  codeText?: string;
  jumpUrl?: string;
}

interface Gallery6Props {
  heading?: string;
  demoUrl?: string;
  items?: GalleryItem[];
}

const Gallery6 = ({
  heading = "Gallery",
  demoUrl = "https://www.shadcnblocks.com",
  items = [],
}: Gallery6Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("banana");

  // 根据activeTab过滤items
  const filteredItems = items.filter(item => item.category === activeTab);

  // 鼠标滚轮横滑功能
  const handleWheel = (e: React.WheelEvent) => {
    if (!carouselApi) return;
    
    // 阻止默认的垂直滚动
    e.preventDefault();
    
    // 检测滚轮方向，支持垂直滚轮转换为横向滚动
    // deltaY > 0 向下滚动，触发向右滑动
    // deltaY < 0 向上滚动，触发向左滑动
    // deltaX 直接支持横向滚轮和触控板横向手势
    const deltaX = e.deltaX;
    const deltaY = e.deltaY;
    
    // 优先使用deltaX（横向滚动），如果没有则使用deltaY转换
    const scrollDelta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
    
    if (scrollDelta > 0) {
      carouselApi.scrollNext();
    } else if (scrollDelta < 0) {
      carouselApi.scrollPrev();
    }
  };

  const handleCopyCode = async (codeText: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedId(itemId);
      setTimeout(() => setCopiedId(null), 3000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);
  return (
    <section className="py-32">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <h2 className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 ml-[50px]">
              {heading}
            </h2>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2">
            {/* 导航栏 - 与按钮同样高度 */}
            <div className="flex items-center gap-1 mr-4">
              <button
                onClick={() => setActiveTab("banana")}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 h-10 px-4 py-2 ${
                  activeTab === "banana"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                banana
              </button>
              <button
                onClick={() => setActiveTab("身边的神")}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 h-10 px-4 py-2 ${
                  activeTab === "身边的神"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                身边的神
              </button>
            </div>
            
            {/* 原有的导航按钮 */}
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full mt-[150px]">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative left-[-1rem]"
          onWheel={handleWheel}
        >
          <CarouselContent className="-mr-4 ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))]">
            {filteredItems.map((item) => (
              <CarouselItem key={item.id} className="pl-4 md:max-w-[500px]">
                <div className="group flex flex-col justify-between">
                  <div>
                    {/* ID小标题 */}
                    <div className="mb-2 text-xs text-muted-foreground font-mono">
                      {item.id}
                    </div>
                    <div className="flex aspect-[2/1] overflow-clip rounded-xl">
                      <div className="flex-1">
                        <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-2 line-clamp-3 break-words pt-4 text-lg font-medium md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl">
                    {item.title}
                  </div>
                  <div className="mb-8 text-sm text-muted-foreground md:mb-12 md:text-base lg:mb-9">
                    {item.summary}
                  </div>
                  {item.codeText && (
                    <div className="mb-6 rounded-lg bg-muted/50 border p-4">
                      <pre className="text-sm font-mono text-foreground whitespace-pre-wrap break-words">
                        {item.codeText}
                      </pre>
                    </div>
                  )}
                  <div className="flex items-center gap-8">
                    <button
                      onClick={() => item.codeText && handleCopyCode(item.codeText, item.id)}
                      className="flex items-center text-sm transition-colors hover:text-blue-500 group"
                      disabled={!item.codeText}
                    >
                      {copiedId === item.id ? (
                        <>
                          Copied!{" "}
                          <Check className="ml-2 size-5 text-green-500" />
                        </>
                      ) : (
                        <>
                          Copy Prompt{" "}
                          <Copy className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                    {item.jumpUrl && (
                      <a
                        href={item.jumpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm transition-colors hover:text-blue-600 group"
                      >
                        Visit Web{" "}
                        <ArrowUpRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                      </a>
                    )}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { Gallery6 };
