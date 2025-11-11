import Image from 'next/image';
import { projects } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../ui/dialog';
import { AiSuggestion } from '../ai-suggestion';


export function ProjectsSection() {
  return (
    <section id="projects" className="space-y-8">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          My Projects
        </h2>
        <p className="mt-2 text-lg text-foreground/80">
          A selection of my featured work.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1">
        {projects.map((project) => {
          const image = PlaceHolderImages.find(
            (img) => img.id === project.imageId
          );
          return (
            <Card key={project.id} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
              <div className="md:flex">
                <div className="md:w-1/3 md:shrink-0">
                  {image && (
                    <div className="relative h-48 w-full md:h-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        data-ai-hint={image.imageHint}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-6 md:w-2/3">
                  <CardHeader className="p-0">
                    <CardTitle className="font-headline text-2xl">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-0 pt-4">
                    <CardDescription className="flex items-start gap-2">
                      <span className="flex-grow">{project.description}</span>
                       <Dialog>
                        <DialogTrigger asChild>
                           <Button variant="ghost" size="icon" className="shrink-0 text-primary hover:text-primary">
                            <Sparkles className="h-4 w-4" />
                            <span className="sr-only">Enhance description</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>AI Content Suggestion</DialogTitle>
                            <DialogDescription>
                              Let AI help you refine your project description.
                            </DialogDescription>
                          </DialogHeader>
                          <AiSuggestion initialText={project.description} />
                        </DialogContent>
                      </Dialog>
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="flex-wrap gap-2 p-0 pt-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </CardFooter>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
