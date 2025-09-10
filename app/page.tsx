import { Gallery6 } from "@/components/gallery6"

const demoData = {
  heading: "Featured Projects",
  demoUrl: "https://www.shadcnblocks.com",
  items: [
    {
      id: "item-1",
      title: "Build Modern UIs",
      summary:
        "Create stunning user interfaces with our comprehensive design system.",
      url: "#",
      image: "https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250909/FtQ2/200X200/default-0_png_ZW9M8c.png/webp",
      category: "banana",
      codeText: "npm install @shadcn/ui\nnpx shadcn-ui@latest init\nnpx shadcn-ui@latest add button",
    },
    {
      id: "item-2",
      title: "Design System Components",
      summary:
        "Explore our library of customizable components built with shadcn/ui and Tailwind CSS.",
      url: "#",
      image: "https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250909/QeED/200X200/default-2_png_t-c7Ji.png/webp",
      category: "banana",
      codeText: "import { Button } from '@/components/ui/button'\nimport { Card } from '@/components/ui/card'\nimport { Input } from '@/components/ui/input'",
    },
    {
      id: "item-3",
      title: "Responsive Layouts",
      summary:
        "Build websites that look great on any device with our responsive design patterns.",
      url: "#",
      image: "https://tc-new.z.wiki/autoupload/f/P9fMWrEzi18lXM6qMBFMfSfNcKcqEnRmcljopnyJoMs/20250909/2uuh/200X200/default-1_jfif_t2XYKp.png/webp",
      category: "banana",
      codeText: "<div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4\">\n  <div className=\"col-span-full md:col-span-1\">Content</div>\n</div>",
    },
    {
      id: "item-4",
      title: "Developer Experience",
      summary:
        "Streamline your workflow with our developer-friendly tools and documentation.",
      url: "#",
      image: "https://www.shadcnblocks.com/images/block/placeholder-dark-1.svg",
      category: "即梦",
      codeText: "// TypeScript 配置\ninterface ComponentProps {\n  title: string;\n  children: React.ReactNode;\n}",
    },
    {
      id: "item-5",
      title: "Performance First",
      summary:
        "Create fast, optimized websites using our performance-focused components.",
      url: "#",
      image: "https://www.shadcnblocks.com/images/block/placeholder-dark-1.svg",
      category: "即梦",
      codeText: "import { memo, useMemo } from 'react';\n\nconst OptimizedComponent = memo(({ data }) => {\n  const processedData = useMemo(() => data.map(item => item.value), [data]);\n  return <div>{processedData}</div>;\n});",
    },
  ],
};

function Gallery6Demo() {
  return <Gallery6 {...demoData} />;
}

export default Gallery6Demo;
