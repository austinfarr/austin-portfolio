import Image from "next/image";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

const ProjectCard = ({ project }) => {
  return (
    <Link passHref href={`/projects/${project.id}`}>
      <Card className="group relative overflow-hidden dark:border-white/30 cursor-pointer h-full flex flex-col">
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.name}
          width={project.imageWidth}
          height={project.imageHeight}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="w-full h-auto md:aspect-video md:object-cover md:object-top"
        />
        <div className="px-8 py-6">
          <h4 className="h4 mb-1">{project.name}</h4>
          <p className="text-muted-foreground text-md">
            {project.short_description}
          </p>
          <div className="border-b border-border my-4"></div>

          <div className="flex gap-x-2 flex-wrap gap-y-2">
            {project.tools &&
              project.tools.map((tool, index) => {
                return (
                  <Badge
                    key={index}
                    variant={"ghost"}
                    className="text-sm  dark:bg-white/20 rounded-md"
                  >
                    {tool}
                  </Badge>
                );
              })}
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProjectCard;
