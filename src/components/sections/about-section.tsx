import Image from 'next/image';
import { skills } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';
import { Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { AiSuggestion } from '../ai-suggestion';

const aboutText = "With over 5 years of experience in full-stack development, I have a proven track record of designing, developing, and deploying high-quality web and mobile applications. My expertise lies in the MERN stack, but I'm a lifelong learner always eager to explore new technologies. I thrive in collaborative environments and am passionate about building products that are not only functional but also provide a great user experience. When I'm not coding, I enjoy contributing to open-source projects and mentoring junior developers.";

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-me');

  return (
    <section id="about" className="space-y-12">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          About Me
        </h2>
      </div>

      <Card className="overflow-hidden shadow-lg">
        <div className="md:flex">
          <div className="p-8 md:w-2/3">
            <h3 className="font-headline text-2xl font-semibold">
              A Passionate Developer
            </h3>
            <p className="mt-4 flex items-start gap-2 text-foreground/80">
              <span className="flex-grow">{aboutText}</span>
              <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0 text-primary hover:text-primary">
                    <Sparkles className="h-4 w-4" />
                    <span className="sr-only">Enhance bio</span>
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                    <DialogTitle>AI Content Suggestion</DialogTitle>
                    <DialogDescription>
                        Let AI help you refine your bio.
                    </DialogDescription>
                    </DialogHeader>
                    <AiSuggestion initialText={aboutText} />
                </DialogContent>
              </Dialog>
            </p>
          </div>
          <div className="relative h-64 w-full md:h-auto md:w-1/3">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>
      </Card>

      <div className="space-y-8">
        <h3 className="text-center font-headline text-2xl font-semibold">
          My Skills
        </h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="flex flex-col items-center justify-center p-4 text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <skill.icon className="h-8 w-8 text-primary" />
              <p className="mt-2 text-sm font-medium">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
